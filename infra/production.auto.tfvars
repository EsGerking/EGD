# Non-secret settings for the production stack, used by the pipeline and locally.
# project_id and billing_account come from GitHub Actions variables
# (TF_VAR_project_id, TF_VAR_billing_account) and are not stored in this public repo.
site_id        = "egerking"
custom_domains = ["egerking.com", "www.egerking.com"]
