locals {
  is_provisioned = var.billing_mode == "PROVISIONED"

  # orderId, entityType y createdAt deben existir en el esquema, pero se
  # declaran una sola vez para tolerar configuraciones que reutilicen un atributo.
  key_attribute_names = distinct([
    var.hash_key,
    var.gsi_hash_key,
    var.gsi_range_key
  ])

  module_tags = {
    ManagedBy = "Terraform"
    Module    = "orders-table"
    DataStore = "orders"
  }
}

resource "aws_dynamodb_table" "orders" {
  name         = var.table_name
  billing_mode = var.billing_mode
  hash_key     = var.hash_key

  read_capacity  = local.is_provisioned ? var.read_capacity : null
  write_capacity = local.is_provisioned ? var.write_capacity : null

  deletion_protection_enabled = var.deletion_protection_enabled

  dynamic "attribute" {
    for_each = toset(local.key_attribute_names)

    content {
      name = attribute.value
      type = "S"
    }
  }

  global_secondary_index {
    name            = var.gsi_name
    hash_key        = var.gsi_hash_key
    range_key       = var.gsi_range_key
    projection_type = var.gsi_projection_type

    non_key_attributes = var.gsi_projection_type == "INCLUDE" ? var.gsi_non_key_attributes : null
    read_capacity      = local.is_provisioned ? var.read_capacity : null
    write_capacity     = local.is_provisioned ? var.write_capacity : null
  }

  point_in_time_recovery {
    enabled = var.point_in_time_recovery_enabled
  }

  server_side_encryption {
    enabled = var.server_side_encryption_enabled
  }

  tags = merge(local.module_tags, var.tags)

  lifecycle {
    precondition {
      condition     = !local.is_provisioned || (var.read_capacity > 0 && var.write_capacity > 0)
      error_message = "La modalidad PROVISIONED requiere capacidades de lectura y escritura positivas."
    }

    precondition {
      condition     = var.gsi_projection_type != "INCLUDE" || length(var.gsi_non_key_attributes) > 0
      error_message = "La proyeccion INCLUDE requiere al menos un atributo no clave en gsi_non_key_attributes."
    }
  }
}