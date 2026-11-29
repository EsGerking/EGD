locals {
  apis = [
    "firebase.googleapis.com",
    "firebasehosting.googleapis.com",
    "iam.googleapis.com",
    "iamcredentials.googleapis.com",
    "sts.googleapis.com",
    "serviceusage.googleapis.com",
    "cloudresourcemanager.googleapis.com",
    "billingbudgets.googleapis.com",
    # Needed by the pipeline identities to read and set IAM on the billing account.
    "cloudbilling.googleapis.com",
  ]
}

resource "google_project_service" "apis" {
  for_each           = toset(local.apis)
  project            = var.project_id
  service            = each.value
  disable_on_destroy = false
}

# Turn the GCP project into a Firebase project (no-op if it already is one).
resource "google_firebase_project" "this" {
  provider   = google-beta
  project    = var.project_id
  depends_on = [google_project_service.apis]
}

resource "google_firebase_hosting_site" "site" {
  provider = google-beta
  project  = google_firebase_project.this.project
  site_id  = var.site_id
}

# The apex domain redirects (301) to www, the canonical host of the old Wix
# site and of all page canonicals, so search rankings carry over.
resource "google_firebase_hosting_custom_domain" "domains" {
  provider              = google-beta
  for_each              = toset(var.custom_domains)
  project               = var.project_id
  site_id               = google_firebase_hosting_site.site.site_id
  custom_domain         = each.value
  wait_dns_verification = false
  redirect_target       = contains(var.custom_domains, "www.${each.value}") ? "www.${each.value}" : null
}

# --- Keyless deploys from GitHub Actions (Workload Identity Federation) ---

resource "google_service_account" "deployer" {
  project      = var.project_id
  account_id   = "github-hosting-deployer"
  display_name = "GitHub Actions: Firebase Hosting deploy"
}

resource "google_project_iam_member" "deployer_hosting" {
  project = var.project_id
  role    = "roles/firebasehosting.admin"
  member  = "serviceAccount:${google_service_account.deployer.email}"
}

resource "google_project_iam_member" "deployer_viewer" {
  project = var.project_id
  role    = "roles/firebase.viewer"
  member  = "serviceAccount:${google_service_account.deployer.email}"
}

resource "google_iam_workload_identity_pool" "github" {
  project                   = var.project_id
  workload_identity_pool_id = "github"
  display_name              = "GitHub Actions"
  depends_on                = [google_project_service.apis]
}

resource "google_iam_workload_identity_pool_provider" "github" {
  # checkov:skip=CKV_GCP_125:False positive. The check does not recognise repository_id; the condition pins repository and owner IDs, environment, ref and event (see docs/risiken.md R-04).
  project                            = var.project_id
  workload_identity_pool_id          = google_iam_workload_identity_pool.github.workload_identity_pool_id
  workload_identity_pool_provider_id = "github-oidc"
  display_name                       = "GitHub OIDC"
  # attribute.workflow names the workflow on main that asks for credentials, so
  # the deploy job and the infra job can each impersonate only their own account.
  # The infra job counts only in "production" (required reviewer, ADR 0003); the
  # website deploy runs in "website" without a click, the owner's go before the
  # merge is its approval (ADR 0004). "production" stays allowed for deploy.yml
  # so the deploy that is still waiting there keeps working during the switch.
  attribute_mapping = {
    "google.subject"          = "assertion.sub"
    "attribute.repository"    = "assertion.repository"
    "attribute.repository_id" = "assertion.repository_id"
    "attribute.ref"           = "assertion.ref"
    "attribute.event_name"    = "assertion.event_name"
    "attribute.environment"   = "assertion.environment"
    "attribute.workflow"      = "(assertion.workflow_ref.endsWith('/.github/workflows/deploy.yml@refs/heads/main') && assertion.environment in ['website', 'production']) ? 'deploy' : ((assertion.workflow_ref.endsWith('/.github/workflows/infra.yml@refs/heads/main') && assertion.environment == 'production') ? 'infra' : 'other')"
  }
  # Only push jobs on main of this repository that run in the GitHub environment
  # "website" or "production" may obtain credentials;
  # pull request jobs (even from the same repository) are rejected. Trust is
  # pinned to the immutable repository and owner IDs instead of the sub string,
  # which depends on name casing and on the repository's OIDC sub template.
  attribute_condition = "assertion.repository_id == '${var.github_repository_id}' && assertion.repository_owner_id == '${var.github_repository_owner_id}' && assertion.environment in ['website', 'production'] && assertion.ref == 'refs/heads/main' && assertion.event_name == 'push'"
  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }
}

resource "google_service_account_iam_member" "github_impersonation" {
  service_account_id = google_service_account.deployer.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/${google_iam_workload_identity_pool.github.name}/attribute.workflow/deploy"
}

data "google_project" "this" {
  project_id = var.project_id
}

# Monthly budget with e-mail alerts to the billing account admins (risk R-09).
# Created only when billing_account is set in terraform.tfvars.
resource "google_billing_budget" "monthly" {
  provider        = google-beta
  count           = var.billing_account == "" ? 0 : 1
  billing_account = var.billing_account
  display_name    = "egerking-web monthly"

  budget_filter {
    projects = ["projects/${data.google_project.this.number}"]
  }

  amount {
    specified_amount {
      currency_code = "EUR"
      units         = tostring(var.monthly_budget_eur)
    }
  }

  threshold_rules {
    threshold_percent = 0.5
  }
  threshold_rules {
    threshold_percent = 0.9
  }
  threshold_rules {
    threshold_percent = 1.0
  }

  depends_on = [google_project_service.apis]
}
