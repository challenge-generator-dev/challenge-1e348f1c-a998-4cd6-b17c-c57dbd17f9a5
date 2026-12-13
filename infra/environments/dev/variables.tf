variable "aws_region" {
  description = "Region de AWS donde se despliegan la tabla de ordenes y su indice."
  type        = string
  default     = "us-east-1"
  nullable    = false

  validation {
    condition     = length(trimspace(var.aws_region)) >= 4
    error_message = "aws_region debe ser un identificador de region valido, por ejemplo us-east-1."
  }
}

variable "environment" {
  description = "Nombre corto del entorno. Forma parte de las etiquetas y del nombre generado para la tabla."
  type        = string
  default     = "dev"
  nullable    = false

  validation {
    condition     = contains(["dev", "test", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, test, staging o prod."
  }
}

variable "project_name" {
  description = "Nombre del proyecto usado para construir el nombre de la tabla y las etiquetas comunes."
  type        = string
  default     = "orders-platform"
  nullable    = false

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$", var.project_name))
    error_message = "project_name debe usar minusculas, numeros o guiones, comenzar y terminar con un caracter alfanumerico y tener entre 3 y 32 caracteres."
  }
}

variable "table_name" {
  description = "Nombre explicito de la tabla. Si es null, se genera como project_name-orders-environment."
  type        = string
  default     = null
  nullable    = true

  validation {
    condition     = var.table_name == null ? true : can(regex("^[A-Za-z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe ser null o un nombre DynamoDB valido de entre 3 y 255 caracteres."
  }
}

variable "billing_mode" {
  description = "Modalidad de capacidad de la tabla de ordenes en el entorno dev."
  type        = string
  default     = "PAY_PER_REQUEST"
  nullable    = false

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Capacidad de lectura usada unicamente cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
  nullable    = false

  validation {
    condition     = var.read_capacity >= 1 && floor(var.read_capacity) == var.read_capacity
    error_message = "read_capacity debe ser un numero entero mayor o igual que 1."
  }
}

variable "write_capacity" {
  description = "Capacidad de escritura usada unicamente cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
  nullable    = false

  validation {
    condition     = var.write_capacity >= 1 && floor(var.write_capacity) == var.write_capacity
    error_message = "write_capacity debe ser un numero entero mayor o igual que 1."
  }
}

variable "gsi_name" {
  description = "Nombre del indice por entityType y createdAt que consumira la API para listar ordenes."
  type        = string
  default     = "entityType-createdAt-index"
  nullable    = false

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,255}$", var.gsi_name))
    error_message = "gsi_name debe ser un nombre de indice DynamoDB valido."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Activa recuperacion a un punto en el tiempo para proteger las ordenes de cambios accidentales."
  type        = bool
  default     = true
  nullable    = false
}

variable "server_side_encryption_enabled" {
  description = "Activa el cifrado en reposo de la tabla y de sus indices."
  type        = bool
  default     = true
  nullable    = false
}

variable "deletion_protection_enabled" {
  description = "Protege la tabla contra eliminaciones accidentales. En dev puede permanecer desactivado para facilitar su recreacion."
  type        = bool
  default     = false
  nullable    = false
}

variable "tags" {
  description = "Etiquetas adicionales del entorno que se combinan con Project, Environment, Component y ManagedBy."
  type        = map(string)
  default     = {}
  nullable    = false
}