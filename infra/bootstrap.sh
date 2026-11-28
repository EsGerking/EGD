#!/usr/bin/env bash
# One-time setup, run locally by someone signed in with `gcloud auth application-default login`.
# Usage: ./bootstrap.sh <gcp-project-id>
set -euo pipefail
PROJECT_ID="${1:?usage: ./bootstrap.sh <gcp-project-id>}"
BUCKET="${PROJECT_ID}-tofu-state"
cd "$(dirname "$0")"

gcloud services enable storage.googleapis.com cloudresourcemanager.googleapis.com serviceusage.googleapis.com --project "$PROJECT_ID"
if ! gcloud storage buckets describe "gs://${BUCKET}" --project "$PROJECT_ID" >/dev/null 2>&1; then
  gcloud storage buckets create "gs://${BUCKET}" --project "$PROJECT_ID" --location europe-west3 --uniform-bucket-level-access
  gcloud storage buckets update "gs://${BUCKET}" --versioning
fi

[ -f terraform.tfvars ] || sed "s/YOUR-GCP-PROJECT-ID/${PROJECT_ID}/" terraform.tfvars.example > terraform.tfvars
tofu init -backend-config="bucket=${BUCKET}"
tofu apply
