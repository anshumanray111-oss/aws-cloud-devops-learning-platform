# OPTIONAL LIVE AWS DESIGN: review identity, Region, costs and teardown before using.
terraform {
  required_version = ">= 1.4"
  required_providers {
    aws = {
      source = "hashicorp/aws"
      version = ">= 5.0, < 7.0"
    }
  }
}
variable "region" {
  type = string
  default = "ap-south-1"
}
variable "lab_name" {
  type = string
  default = "devops-course-vpc"
}
provider "aws" {
  region = var.region
}
resource "aws_vpc" "lab" {
  cidr_block = "10.44.0.0/16"
  tags = {
    Name = var.lab_name
    CourseLab = "true"
  }
}
resource "aws_subnet" "lab" {
  vpc_id = aws_vpc.lab.id
  cidr_block = "10.44.1.0/24"
  map_public_ip_on_launch = false
  tags = {
    Name = var.lab_name
    CourseLab = "true"
  }
}
output "subnet_id" {
  value = aws_subnet.lab.id
}
