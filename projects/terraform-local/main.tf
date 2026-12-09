terraform {
  required_version = ">= 1.4"
}
module "service" {
  source = "./modules/service"
  name   = var.service_name
  port   = var.port
}
output "service" {
  value = module.service.config
}
