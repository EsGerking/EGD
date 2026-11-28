variable "project_id" {
  description = "Existing Google Cloud project ID that hosts the website."
  type        = string
}

variable "region" {
  description = "Default region."
  type        = string
  default     = "europe-west3"
}

variable "site_id" {
  description = "Firebase Hosting site ID (becomes <site_id>.web.app)."
  type        = string
  default     = "egerking"
}

variable "github_repository" {
  description = "GitHub repository allowed to deploy (owner/name)."
  type        = string
  default     = "EsGerking/EGD"
}

variable "custom_domains" {
  description = "Custom domains to connect to Firebase Hosting. Leave empty until DNS at Strato is ready to switch."
  type        = list(string)
  default     = []
}

variable "billing_account" {
  description = "Billing account ID (XXXXXX-XXXXXX-XXXXXX) for the cost budget. Empty disables the budget."
  type        = string
  default     = ""
}

variable "monthly_budget_eur" {
  description = "Monthly budget in EUR; alerts at 50, 90 and 100 percent."
  type        = number
  default     = 10
}
