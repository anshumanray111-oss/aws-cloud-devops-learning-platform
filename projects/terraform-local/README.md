# Project 3 - local Terraform module

Requires Terraform >= 1.4. This configuration uses only the built-in terraform_data resource, with no external provider and no cloud account. It models a service name and port as local Terraform state.

```bash
terraform init
terraform validate
terraform plan -out=local.plan
terraform show local.plan
terraform apply local.plan
terraform output
terraform state list
terraform plan -destroy
terraform destroy
```

Review before apply and destroy. Expected: module.service.terraform_data.config, output shows demo and 8080, and destroy removes the local resource. Try plan -var='port=8081' and invalid port=70000. Never commit state or plan files. This project validates local IaC concepts; terraform-aws-design is an optional AWS infrastructure stack studied separately.

Evidence: record actual tool version, validation, reviewed plan, output, state address and teardown. Note if Terraform was unavailable. A review of HCL is different from execution.
