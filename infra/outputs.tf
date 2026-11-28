output "hosting_url" {
  value = "https://${google_firebase_hosting_site.site.site_id}.web.app"
}

output "site_id" {
  value = google_firebase_hosting_site.site.site_id
}

output "workload_identity_provider" {
  description = "Set as GitHub Actions variable GCP_WIF_PROVIDER."
  value       = google_iam_workload_identity_pool_provider.github.name
}

output "deployer_service_account" {
  description = "Set as GitHub Actions variable GCP_DEPLOY_SA."
  value       = google_service_account.deployer.email
}

output "dns_records" {
  description = "DNS records to create at Strato for each custom domain."
  value       = { for d, r in google_firebase_hosting_custom_domain.domains : d => r.required_dns_updates }
}
