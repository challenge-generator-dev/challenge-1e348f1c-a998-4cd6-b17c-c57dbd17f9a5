output "orders_table_name" {
  description = "Nombre de la tabla de ordenes desplegada en el entorno dev."
  value       = module.orders_table.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de ordenes para las politicas IAM de la API."
  value       = module.orders_table.table_arn
}

output "orders_table_gsi_name" {
  description = "Nombre del indice utilizado por las consultas de ordenes sin Scan."
  value       = module.orders_table.gsi_name
}

output "orders_table_gsi_arn" {
  description = "ARN del indice de ordenes para autorizar operaciones Query."
  value       = module.orders_table.gsi_arn
}

output "aws_region" {
  description = "Region efectiva en la que Terraform despliega los recursos de ordenes."
  value       = data.aws_region.current.name
}

output "aws_account_id" {
  description = "Cuenta de AWS asociada a las credenciales usadas durante el despliegue."
  value       = data.aws_caller_identity.current.account_id
}

output "dynamodb_environment_variables" {
  description = "Valores que deben inyectarse en la API para que el repositorio de ordenes resuelva la tabla, el indice y la region."
  value = {
    AWS_REGION                     = data.aws_region.current.name
    ORDERS_TABLE_NAME              = module.orders_table.table_name
    ORDERS_TABLE_GSI_NAME          = module.orders_table.gsi_name
    ORDERS_TABLE_PARTITION_KEY     = module.orders_table.partition_key
    ORDERS_TABLE_GSI_PARTITION_KEY = module.orders_table.gsi_partition_key
    ORDERS_TABLE_GSI_SORT_KEY      = module.orders_table.gsi_sort_key
  }
}