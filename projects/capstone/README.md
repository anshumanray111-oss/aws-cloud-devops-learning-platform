# Integrated AWS Cloud and DevOps capstone

Use the included projects rather than duplicating code. Required local route uses the Python standard library; Docker, Terraform and GitHub execution extend it if tooling is available. A real AWS environment is optional and requires cost, authorization and cleanup review.

## Architecture

Development: local Git -> unit tests -> Docker build (when installed) -> smoke test -> reviewed release candidate.
Runtime: browser / health checker -> loopback HTTP -> Python app -> JSON.
Infrastructure design: Terraform local module describes name and port; the separate optional AWS design models VPC/subnet.
Operations: health check -> incident evidence -> restart / rollback -> recovery verification.

## Steps

1. Read ../container-app/README.md. Run Python unit tests, start app.py and request / and /health. Stop it after the tests.
2. Use ../terraform-local only for local init, validation, plan, apply and destroy if installed. Label a design review if unavailable.
3. Study ../container-app/.github/workflows/ci.yml. Optional published CI runs without AWS credentials and never deploys by default.
4. In a second terminal run python3 check_health.py http://127.0.0.1:8080/health while service is running. Stop the service and confirm checker fails; restart and confirm success. Stop it again.
5. Run ../inventory/inventory.py with the supplied sample JSON and confirm it reports candidates only.
6. Fill EVIDENCE_TEMPLATE.md, draw request path and change path, document least privilege, test and rollback. Review file list and remove secrets/temporary state before optional publication.

## Optional cloud design
Use private S3/CDN or approved compute design only when account, price, permissions and teardown are understood. State which components were actually deployed. Avoid NAT, RDS, ELB and paid resources for required work. Budget thresholds are alerts. Verify cleanup and billing after usage reports update.

## Acceptance
Successful local unit tests, valid health and missing endpoint response, observed health failure/recovery, inventory test, clear architecture diagram, Terraform/CI evidence or labeled reviewed configuration, accurate README and cleanup confirmation.
