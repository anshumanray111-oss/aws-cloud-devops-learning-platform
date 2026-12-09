# Optional AWS extension - VPC and subnet

This is a separate real AWS provider configuration, never part of the required free route.

## Design
VPC 10.44.0.0/16 contains subnet 10.44.1.0/24 with automatic public address assignment disabled. No NAT gateway, endpoints, instance, hosted zone or public address is declared. Review current pricing/account eligibility and organization policy; do not assume zero cost. Verify approved temporary identity and Region; never add keys to HCL. Use a separate working directory and preserve .terraform.lock.hcl if you initialize it.

## Optional execution
1. Configure an approved temporary AWS profile through your own console/CLI. Confirm account and Region.
2. Run terraform init and terraform validate.
3. Run terraform plan -out=review.plan. Inspect exactly VPC/subnet and defaults; do not proceed if unexpected changes.
4. Only after your explicit choice, terraform apply review.plan; inspect tagged resources in the VPC console.
5. Run terraform plan -destroy and review; terraform destroy only in this dedicated stack, confirm its scoped targets and verify removal in the service console. Check billing after reports update. If a dependency blocks removal, investigate before touching other resources.

The local project is sufficient for the course; live stack has not been run by this application. No credentials or state are distributed.
