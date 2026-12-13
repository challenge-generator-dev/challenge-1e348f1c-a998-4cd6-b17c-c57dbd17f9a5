# Entorno `dev` — persistencia de órdenes

Este directorio despliega la infraestructura de desarrollo de la tabla DynamoDB utilizada por el sistema de órdenes. La configuración consume el módulo reutilizable `../../modules/orders-table` y separa los valores propios del entorno de la definición del recurso.

La tabla almacena cada orden con `orderId` como clave de partición. El índice secundario global permite consultar las órdenes por `entityType` y ordenarlas por `createdAt`; los elementos que representan órdenes deben persistir `entityType = "ORDER"`. De esta forma, las consultas de listado pueden utilizar `Query` y evitar operaciones `Scan`.

## Recursos y decisiones del entorno

- Región AWS: `us-east-1`.
- Tabla: `orders-platform-dev-orders`.
- Capacidad: `PAY_PER_REQUEST`, adecuada para una carga de desarrollo variable.
- Índice: `entityType-createdAt-index`.
- Recuperación point-in-time: habilitada.
- Cifrado del lado del servidor: habilitado.
- Protección contra eliminación: deshabilitada para permitir destruir el laboratorio de forma controlada.
- Etiquetas comunes para identificación, propiedad y seguimiento de costos.

Aunque `terraform.tfvars` define `read_capacity` y `write_capacity`, DynamoDB no utiliza esos valores mientras la modalidad sea `PAY_PER_REQUEST`. Si se cambia a `PROVISIONED`, ambos valores se aplican a la tabla y al índice.

## Requisitos

1. Terraform `>= 1.9.0` y `< 2.0.0`, compatible con la configuración del proyecto basada en Terraform 1.10.
2. Credenciales AWS disponibles mediante el mecanismo habitual del AWS CLI, un perfil o variables de entorno. No se deben escribir claves en archivos `.tf` o `.tfvars`.
3. Permisos para consultar la identidad de la cuenta y administrar la tabla DynamoDB, su índice, recuperación point-in-time, cifrado y etiquetas.
4. Conectividad con los endpoints públicos de AWS.

El estado y los planes generados son información local del despliegue. Los archivos `*.tfstate`, `*.tfstate.backup`, el directorio `.terraform/` y los planes binarios no deben versionarse. Para trabajo compartido se recomienda configurar posteriormente un backend remoto con bloqueo de estado y cifrado.

## Despliegue

Ejecutar los comandos desde este directorio:

```bash
cd environments/dev

terraform fmt -check -recursive
terraform init
terraform validate
terraform plan \
  -var-file="terraform.tfvars" \
  -out="tfplan"

terraform apply "tfplan"
```

`terraform plan` debe revisarse antes de aplicar. En una primera ejecución se espera la creación de la tabla; en ejecuciones posteriores, cualquier cambio de nombre, claves o configuración incompatible debe analizarse porque puede reemplazar el recurso o afectar los datos existentes.

Para consultar las salidas después del despliegue:

```bash
terraform output orders_table_name
terraform output orders_table_arn
terraform output orders_table_gsi_name
terraform output dynamodb_environment_variables
```

## Variables de entrada

Los valores efectivos de este entorno se encuentran en `terraform.tfvars`.

| Variable | Valor en `dev` | Propósito |
|---|---|---|
| `aws_region` | `us-east-1` | Región donde se despliega la tabla. |
| `environment` | `dev` | Identificador lógico del entorno. |
| `project_name` | `orders-platform` | Prefijo funcional del proyecto. |
| `table_name` | `orders-platform-dev-orders` | Nombre físico de la tabla. Si se omite, el entorno calcula uno a partir del proyecto y el ambiente. |
| `billing_mode` | `PAY_PER_REQUEST` | Modalidad de capacidad; también admite `PROVISIONED`. |
| `read_capacity` | `5` | Lecturas aprovisionadas cuando se usa capacidad provisionada. |
| `write_capacity` | `5` | Escrituras aprovisionadas cuando se usa capacidad provisionada. |
| `gsi_name` | `entityType-createdAt-index` | Nombre del índice para consultas de órdenes. |
| `point_in_time_recovery_enabled` | `true` | Habilita restauración continua ante cambios accidentales. |
| `server_side_encryption_enabled` | `true` | Habilita cifrado de datos almacenados e índices. |
| `deletion_protection_enabled` | `false` | Permite eliminar la tabla durante la limpieza del entorno. |
| `tags` | mapa de etiquetas | Metadatos comunes de gobierno y costos. |

## Salidas e integración con la aplicación

| Salida | Uso |
|---|---|
| `orders_table_name` | Nombre que el backend debe recibir como `ORDERS_TABLE_NAME`. |
| `orders_table_arn` | ARN para construir políticas IAM de mínimo privilegio sobre la tabla. |
| `orders_table_gsi_name` | Nombre del índice que el backend utiliza para las consultas de órdenes. |
| `orders_table_gsi_arn` | ARN del índice para autorizar exclusivamente las operaciones `Query` necesarias. |
| `aws_region` | Región efectiva que debe acompañar la configuración del cliente DynamoDB. |
| `aws_account_id` | Cuenta AWS donde se desplegó el recurso, útil para auditoría. |
| `dynamodb_environment_variables` | Mapa con las variables de entorno de tabla, índice y región para la API. |

La interfaz React no debe conectarse directamente a DynamoDB ni contener credenciales AWS. Las operaciones de crear, consultar, actualizar y eliminar órdenes deben pasar por el backend, y este debe utilizar las salidas anteriores. Las políticas del rol de ejecución deben limitarse a las acciones requeridas sobre `orders_table_arn` y `orders_table_gsi_arn`.

## Limpieza del entorno

Antes de destruir, confirmar que no existan órdenes que deban conservarse. Como la protección contra eliminación está desactivada en `dev`, el siguiente comando elimina la tabla y sus datos:

```bash
terraform destroy -var-file="terraform.tfvars"
```

En entornos compartidos o productivos se debe activar `deletion_protection_enabled`, revisar la política de recuperación y proteger el estado remoto antes de ejecutar cualquier operación destructiva.