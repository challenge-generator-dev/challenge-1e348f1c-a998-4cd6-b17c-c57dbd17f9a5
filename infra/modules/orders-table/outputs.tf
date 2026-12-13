output "table_name" {
  description = "Nombre de la tabla de ordenes que la aplicacion debe recibir en la variable de entorno ORDERS_TABLE_NAME."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de ordenes para construir politicas IAM de acceso minimo."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador de la tabla administrada por Terraform."
  value       = aws_dynamodb_table.orders.id
}

output "partition_key" {
  description = "Nombre de la clave de particion de la tabla, cuyo valor identifica una orden."
  value       = aws_dynamodb_table.orders.hash_key
}

output "gsi_name" {
  description = "Nombre del indice que permite consultar ordenes sin ejecutar operaciones Scan."
  value       = var.gsi_name
}

output "gsi_arn" {
  description = "ARN del indice de ordenes para autorizar consultas Query desde el rol de ejecucion de la API."
  value       = "${aws_dynamodb_table.orders.arn}/index/${var.gsi_name}"
}

output "gsi_partition_key" {
  description = "Atributo que agrupa las ordenes dentro del indice; los elementos deben persistir el valor ORDER."
  value       = var.gsi_hash_key
}

output "gsi_sort_key" {
  description = "Atributo de ordenacion del indice, basado en la fecha ISO 8601 de creacion de la orden."
  value       = var.gsi_range_key
}

output "billing_mode" {
  description = "Modalidad de capacidad efectiva de la tabla desplegada."
  value       = aws_dynamodb_table.orders.billing_mode
}