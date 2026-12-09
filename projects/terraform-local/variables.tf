variable "service_name" {
  type = string
  default = "demo"
  validation {
    condition = length(trimspace(var.service_name)) > 0
    error_message = "Service name cannot be blank."
  }
}
variable "port" {
  type = number
  default = 8080
  validation {
    condition = var.port >= 1 && var.port <= 65535 && floor(var.port) == var.port
    error_message = "Port must be an integer from 1 to 65535."
  }
}
