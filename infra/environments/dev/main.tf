locals {
  normalized_environment = lower(var.environment)

  resolved_table_name = var.table_name != null ? var.table_name : "${var.project_name}-orders-${local.normalized_environment}"

  common_tags = merge(
    {
      Project     = var.project_name
      Environment = local.normalized_environment
      Component   = "orders"
      ManagedBy   = "Terraform"
    },
    var.tags
  )
}

provider "aws" {
  alias  = "orders_dev"
  region = var.aws_region

  default_tags {
    tags = local.common_tags
  }
}

data "aws_caller_identity" "current" {
  provider = aws.orders_dev
}

data "aws_region" "current" {
  provider = aws.orders_dev
}

module "orders_table" {
  source = "../../modules/orders-table"

  providers = {
    aws = aws.orders_dev
  }

  table_name  = local.resolved_table_name
  billing_mode = var.billing_mode

  read_capacity  = var.read_capacity
  write_capacity = var.write_capacity

  hash_key      = "orderId"
  gsi_name      = var.gsi_name
  gsi_hash_key  = "entityType"
  gsi_range_key = "createdAt"

  gsi_projection_type = "ALL"

  point_in_time_recovery_enabled = var.point_in_time_recovery_enabled
  server_side_encryption_enabled = var.server_side_encryption_enabled
  deletion_protection_enabled    = var.deletion_protection_enabled

  tags = local.common_tags
}