# --- OpenTofu in GitHub Actions (see .github/workflows/infra.yml, guideline §9.4) ---
#
# Two identities, both keyless via Workload Identity Federation:
# - github-infra-plan: read-only, used by `tofu plan` in pull requests.
# - github-infra:      read/write, used by `tofu apply` only in push jobs on main
#                      that run in the protected "production" environment (human approval).

resource "google_service_account" "infra_plan" {
  project      = var.project_id
  account_id   = "github-infra-plan"
  display_name = "GitHub Actions: OpenTofu plan (read-only)"
}

resource "google_service_account" "infra_apply" {
  project      = var.project_id
  account_id   = "github-infra"
  display_name = "GitHub Actions: OpenTofu apply"
}

locals {
  state_bucket = "${var.project_id}-tofu-state"

  infra_plan_roles = [
    # Read-only roles instead of the basic role roles/viewer (CKV_GCP_117).
    "roles/browser",
    "roles/firebase.viewer",
    "roles/serviceusage.serviceUsageViewer",
    "roles/iam.securityReviewer",
    "roles/iam.serviceAccountViewer",
    "roles/iam.workloadIdentityPoolViewer",
  ]

  # Exactly what the resources in this directory need to be created and changed.
  infra_apply_roles = [
    "roles/firebase.admin",
    "roles/serviceusage.serviceUsageAdmin",
    "roles/iam.serviceAccountAdmin",
    "roles/iam.workloadIdentityPoolAdmin",
    "roles/resourcemanager.projectIamAdmin",
  ]
}

resource "google_project_iam_member" "infra_plan" {
  for_each = toset(local.infra_plan_roles)
  project  = var.project_id
  role     = each.value
  member   = "serviceAccount:${google_service_account.infra_plan.email}"
}

resource "google_project_iam_member" "infra_apply" {
  # checkov:skip=CKV_GCP_49:The apply identity must manage the deployer service account and its IAM bindings; it is only usable by approved jobs on main (see docs/risiken.md R-13).
  for_each = toset(local.infra_apply_roles)
  project  = var.project_id
  role     = each.value
  member   = "serviceAccount:${google_service_account.infra_apply.email}"
}

# State bucket: plan reads (runs with -lock=false), apply reads and writes.
resource "google_storage_bucket_iam_member" "state_plan" {
  bucket = local.state_bucket
  role   = "roles/storage.objectViewer"
  member = "serviceAccount:${google_service_account.infra_plan.email}"
}

resource "google_storage_bucket_iam_member" "state_apply" {
  bucket = local.state_bucket
  role   = "roles/storage.objectAdmin"
  member = "serviceAccount:${google_service_account.infra_apply.email}"
}

# Budget lives on the billing account, so both identities need access there.
resource "google_billing_account_iam_member" "budget_plan" {
  count              = var.billing_account == "" ? 0 : 1
  billing_account_id = var.billing_account
  role               = "roles/billing.viewer"
  member             = "serviceAccount:${google_service_account.infra_plan.email}"
}

resource "google_billing_account_iam_member" "budget_apply" {
  count              = var.billing_account == "" ? 0 : 1
  billing_account_id = var.billing_account
  role               = "roles/billing.costsManager"
  member             = "serviceAccount:${google_service_account.infra_apply.email}"
}

# Pull request jobs authenticate through their own provider. It accepts this
# repository only (immutable IDs) and grants nothing but the read-only identity.
resource "google_iam_workload_identity_pool_provider" "github_plan" {
  # checkov:skip=CKV_GCP_125:False positive. The condition pins repository and owner IDs (see docs/risiken.md R-04).
  project                            = var.project_id
  workload_identity_pool_id          = google_iam_workload_identity_pool.github.workload_identity_pool_id
  workload_identity_pool_provider_id = "github-oidc-plan"
  display_name                       = "GitHub OIDC (plan)"
  attribute_mapping = {
    "google.subject"          = "assertion.sub"
    "attribute.repository_id" = "assertion.repository_id"
    "attribute.job"           = "'plan'"
  }
  attribute_condition = "assertion.repository_id == '${var.github_repository_id}' && assertion.repository_owner_id == '${var.github_repository_owner_id}' && assertion.event_name == 'pull_request' && assertion.base_ref == 'main'"
  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }
}

resource "google_service_account_iam_member" "infra_plan_wif" {
  service_account_id = google_service_account.infra_plan.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/${google_iam_workload_identity_pool.github.name}/attribute.job/plan"
}

# The apply identity is reachable only through the main provider (push on main in
# the "production" environment) and only from the infra.yml workflow.
resource "google_service_account_iam_member" "infra_apply_wif" {
  service_account_id = google_service_account.infra_apply.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/${google_iam_workload_identity_pool.github.name}/attribute.workflow/infra"
}
