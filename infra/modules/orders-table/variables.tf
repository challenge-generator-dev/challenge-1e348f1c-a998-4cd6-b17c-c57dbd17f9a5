variable "table_name" {
  description = "Nombre de la tabla DynamoDB donde se almacenan las ordenes de compra."
  type        = string
  nullable    = false

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,255}$", var.table_name))
    error_message = "El nombre de la tabla debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, guiones, puntos o guiones bajos."
  }
}

variable "billing_mode" {
  description = "Modalidad de capacidad de DynamoDB. PAY_PER_REQUEST evita aprovisionar capacidad en desarrollo; PROVISIONED usa las capacidades declaradas."
  type        = string
  default     = "PAY_PER_REQUEST"
  nullable    = false

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Unidades de lectura aprovisionadas para la tabla y el indice cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
  nullable    = false

  validation {
    condition     = var.read_capacity >= 1 && floor(var.read_capacity) == var.read_capacity
    error_message = "read_capacity debe ser un numero entero mayor o igual que 1."
  }
}

variable "write_capacity" {
  description = "Unidades de escritura aprovisionadas para la tabla y el indice cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5
  nullable    = false

  validation {
    condition     = var.write_capacity >= 1 && floor(var.write_capacity) == var.write_capacity
    error_message = "write_capacity debe ser un numero entero mayor o igual que 1."
  }
}

variable "hash_key" {
  description = "Clave de particion de la tabla. Para el dominio de ordenes debe ser orderId."
  type        = string
  default     = "orderId"
  nullable    = false

  validation {
    condition     = length(trimspace(var.hash_key)) > 0
    error_message = "La clave de particion no puede estar vacia."
  }
}

variable "gsi_name" {
  description = "Nombre del indice secundario global utilizado para consultar ordenes por entidad y fecha de creacion."
  type        = string
  default     = "entityType-createdAt-index"
  nullable    = false

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]{3,255}$", var.gsi_name))
    error_message = "El nombre del indice debe tener entre 3 y 255 caracteres y solo puede contener letras, numeros, guiones, puntos o guiones bajos."
  }
}

variable "gsi_hash_key" {
  description = "Clave de particion del indice. El valor ORDER identifica los elementos consultables como ordenes."
  type        = string
  default     = "entityType"
  nullable    = false

  validation {
    condition     = length(trimspace(var.gsi_hash_key)) > 0
    error_message = "La clave de particion del indice no puede estar vacia."
  }
}

variable "gsi_range_key" {
  description = "Clave de ordenacion del indice. createdAt permite ordenar y paginar ordenes por fecha de creacion."
  type        = string
  default     = "createdAt"
  nullable    = false

  validation {
    condition     = length(trimspace(var.gsi_range_key)) > 0
    error_message = "La clave de ordenacion del indice no puede estar vacia."
  }
}

variable "gsi_projection_type" {
  description = "Atributos proyectados en el indice: ALL, KEYS_ONLY o INCLUDE."
  type        = string
  default     = "ALL"
  nullable    = false

  validation {
    condition     = contains(["ALL", "KEYS_ONLY", "INCLUDE"], var.gsi_projection_type)
    error_message = "gsi_projection_type debe ser ALL, KEYS_ONLY o INCLUDE."
  }
}

variable "gsi_non_key_attributes" {
  description = "Atributos adicionales proyectados cuando gsi_projection_type es INCLUDE."
  type        = list(string)
  default     = []
  nullable    = false

  validation {
    condition = alltrue([
      for attribute_name in var.gsi_non_key_attributes : length(trimspace(attribute_name)) > 0
    ])
    error_message = "Los nombres de atributos proyectados no pueden estar vacios."
  }

  validation {
    condition     = length(var.gsi_non_key_attributes) == length(distinct(var.gsi_non_key_attributes))
    error_message = "La lista de atributos proyectados no puede contener elementos duplicados."
  }
}

variable "point_in_time_recovery_enabled" {
  description = "Habilita la recuperacion continua de la tabla para restaurar ordenes ante escrituras o eliminaciones accidentales."
  type        = bool
  default     = true
  nullable    = false
}

variable "server_side_encryption_enabled" {
  description = "Habilita el cifrado del lado del servidor para los datos persistidos y sus indices."
  type        = bool
  default     = true
  nullable    = false
}

variable "deletion_protection_enabled" {
  description = "Impide eliminar la tabla desde la API de DynamoDB hasta desactivar explicitamente esta proteccion."
  type        = bool
  default     = false
  nullable    = false
}

variable "tags" {
  description = "Etiquetas comunes que se combinan con las etiquetas propias del modulo para identificar propietario, entorno y componente."
  type        = map(string)
  default     = {}
  nullable    = false
}