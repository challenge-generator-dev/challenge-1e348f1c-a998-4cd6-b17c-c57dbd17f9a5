# Configuración del entorno de desarrollo para la plataforma de órdenes.
# Este archivo contiene valores no sensibles y puede versionarse junto con el código.

aws_region   = "us-east-1"
environment  = "dev"
project_name = "orders-platform"

# Nombre físico de la tabla. Cumple la convención de DynamoDB y permite
# distinguir claramente los recursos de desarrollo de otros entornos.
table_name = "orders-platform-dev-orders"

# En desarrollo se utiliza capacidad bajo demanda para evitar aprovisionamiento
# innecesario. read_capacity y write_capacity solo se aplican si billing_mode
# cambia a PROVISIONED.
billing_mode   = "PAY_PER_REQUEST"
read_capacity  = 5
write_capacity = 5

# Índice utilizado por la aplicación para consultar órdenes por tipo de entidad
# y fecha de creación sin ejecutar operaciones Scan.
gsi_name = "entityType-createdAt-index"

# La recuperación point-in-time y el cifrado permanecen activos incluso en dev.
# La protección contra eliminación se desactiva únicamente para facilitar la
# limpieza controlada del entorno durante las prácticas.
point_in_time_recovery_enabled = true
server_side_encryption_enabled = true
deletion_protection_enabled    = false

# Etiquetas comunes combinadas por el módulo con sus etiquetas propias.
# Todos los valores son cadenas para mantener un inventario de costos consistente.
tags = {
  Environment = "dev"
  Project     = "orders-platform"
  Component   = "orders-persistence"
  ManagedBy   = "Terraform"
  Owner       = "orders-team"
  CostCenter  = "engineering"
}