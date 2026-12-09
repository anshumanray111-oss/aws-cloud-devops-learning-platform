variable "name" {
  type = string
}
variable "port" {
  type = number
}
resource "terraform_data" "config" {
  input = {
    name = var.name
    port = var.port
  }
}
output "config" {
  value = terraform_data.config.output
}
