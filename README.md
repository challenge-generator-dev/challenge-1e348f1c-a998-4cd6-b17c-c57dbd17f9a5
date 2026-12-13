# Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz

El sistema de gestión de órdenes requiere la implementación de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) de órdenes en DynamoDB desde la interfaz de usuario construida con React. La infraestructura debe ser versionada utilizando Terraform. El dominio es el de una plataforma de comercio electrónico donde los usuarios pueden realizar, consultar, modificar y eliminar órdenes de compra.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 20 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de órdenes

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación de nuevas órdenes en DynamoDB.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Configura el entorno de desarrollo con las tecnologías declaradas.
- Implementa la funcionalidad para crear nuevas órdenes en DynamoDB desde la interfaz de usuario.
- Verifica que la creación de órdenes se realiza correctamente y que los datos se almacenan en DynamoDB.

**Entregable:** Entorno de desarrollo configurado y funcionalidad de creación de órdenes implementada y verificada.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Terraform para versionar la infraestructura.
- Asegúrate de que la interfaz de usuario en React interactúe correctamente con la API del servidor.

</details>

### Fase 2: Lectura y actualización de órdenes

**Objetivo:** Implementar la funcionalidad para leer y actualizar órdenes existentes en DynamoDB.

**Tiempo estimado:** 7 horas

**Instrucciones:**

- Implementa la funcionalidad para leer órdenes existentes en DynamoDB desde la interfaz de usuario.
- Implementa la funcionalidad para actualizar órdenes existentes en DynamoDB desde la interfaz de usuario.
- Verifica que la lectura y actualización de órdenes se realicen correctamente y que los datos se reflejen en DynamoDB.

**Entregable:** Funcionalidad de lectura y actualización de órdenes implementada y verificada.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos adecuados de DynamoDB para leer y actualizar datos.
- Asegúrate de que la interfaz de usuario refleje los cambios en los datos de DynamoDB.

</details>

### Fase 3: Eliminación de órdenes y versionado de infraestructura

**Objetivo:** Implementar la funcionalidad para eliminar órdenes en DynamoDB y versionar la infraestructura con Terraform.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Implementa la funcionalidad para eliminar órdenes en DynamoDB desde la interfaz de usuario.
- Versiona la infraestructura utilizando Terraform.
- Verifica que la eliminación de órdenes se realice correctamente y que la infraestructura esté correctamente versionada.

**Entregable:** Funcionalidad de eliminación de órdenes implementada y verificada, infraestructura versionada con Terraform.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos adecuados de DynamoDB para eliminar datos.
- Asegúrate de que la infraestructura esté correctamente versionada con Terraform.

</details>

### Fase 4: Optimización y pruebas

**Objetivo:** Optimizar las operaciones CRUD y realizar pruebas exhaustivas.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Materializa la optimización en p11 y p12 mediante páginas de tamaño acotado, cursores y consultas Query con proyección mínima; p13 debe consumir esa ruta sin cargar toda la colección.
- No alteres las responsabilidades exclusivas de las piezas CRUD anteriores para simular una refactorización.
- Ejecuta los casos de aceptación de p11, p12 y p13 junto con los de f1, f2 y f3 como suite de regresión; documenta sus resultados sin convertir la documentación o las pruebas en piezas.

**Entregable:** Ruta de lectura paginada para órdenes y evidencia de una regresión ejecutable sobre creación, lectura, actualización, eliminación y errores de persistencia.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza técnicas de optimización adecuadas para DynamoDB y React.
- Asegúrate de cubrir todos los casos de prueba posibles.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se implementan en DynamoDB desde una interfaz de usuario construida con React?
- **paraQueSirve**: ¿Para qué sirve versionar la infraestructura con Terraform en el contexto de este reto?
- **comoSeUsa**: ¿Cómo se utiliza Terraform para versionar la infraestructura en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD en DynamoDB desde una interfaz de usuario y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la optimización de las operaciones CRUD y la realización de pruebas exhaustivas en este reto?

## Criterios de Evaluacion

- Configuración inicial y creación de órdenes implementadas y verificadas.
- Lectura y actualización de órdenes implementadas y verificadas.
- Eliminación de órdenes implementada y verificada, infraestructura versionada con Terraform.
- Operaciones CRUD optimizadas, pruebas exhaustivas realizadas y documentadas.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de órdenes | Validación de invariantes y orquestación de creación | `api/src/orders/core/creation/order-creator.ts:OrderCreator` | Una orden válida enviada desde la interfaz se persiste en DynamoDB y muestra su identificador.; Las entradas que violan invariantes y los fallos de escritura no se presentan como creaciones exitosas.; La escritura utiliza una condición que impide sobrescribir una orden con el mismo identificador. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de órdenes | Escritura condicional y mapeo de errores de DynamoDB | `api/src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator.ts:DynamoOrderCreator` | Una orden válida enviada desde la interfaz se persiste en DynamoDB y muestra su identificador.; Las entradas que violan invariantes y los fallos de escritura no se presentan como creaciones exitosas.; La escritura utiliza una condición que impide sobrescribir una orden con el mismo identificador. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de órdenes | Captura, estado de envío y retroalimentación en React | `client/src/features/orders/ui/creation/OrderCreateForm.tsx:OrderCreateForm` | Una orden válida enviada desde la interfaz se persiste en DynamoDB y muestra su identificador.; Las entradas que violan invariantes y los fallos de escritura no se presentan como creaciones exitosas.; La escritura utiliza una condición que impide sobrescribir una orden con el mismo identificador. | — | — |
| f2 — Lectura y actualización de órdenes | Consulta de una orden y tratamiento de ausencia | `api/src/orders/core/reading/order-reader.ts:OrderReader` | La interfaz recupera una orden por identificador y presenta sus datos actuales.; Una actualización válida persiste los cambios e incrementa la versión de la orden.; Una orden inexistente, una transición inválida o un conflicto de versión produce un resultado distinguishable y no se informa como éxito. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Actualización con invariantes, transición de estado y concurrencia | `api/src/orders/core/updating/order-updater.ts:OrderUpdater` | La interfaz recupera una orden por identificador y presenta sus datos actuales.; Una actualización válida persiste los cambios e incrementa la versión de la orden.; Una orden inexistente, una transición inválida o un conflicto de versión produce un resultado distinguishable y no se informa como éxito. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | GetItem, UpdateItem condicional y mapeo de persistencia | `api/src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater.ts:DynamoOrderReaderUpdater` | La interfaz recupera una orden por identificador y presenta sus datos actuales.; Una actualización válida persiste los cambios e incrementa la versión de la orden.; Una orden inexistente, una transición inválida o un conflicto de versión produce un resultado distinguishable y no se informa como éxito. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de órdenes | Edición remota y manejo de conflictos en React | `client/src/features/orders/ui/editing/OrderEditor.tsx:OrderEditor` | La interfaz recupera una orden por identificador y presenta sus datos actuales.; Una actualización válida persiste los cambios e incrementa la versión de la orden.; Una orden inexistente, una transición inválida o un conflicto de versión produce un resultado distinguishable y no se informa como éxito. | — | — |
| f3 — Eliminación de órdenes y versionado de infraestructura | Orquestación de eliminación y validación de entrada | `api/src/orders/core/deletion/order-deleter.ts:OrderDeleter` | La interfaz exige confirmación y elimina una orden existente mediante la API.; Cancelar la confirmación no invoca la operación de eliminación.; Una orden inexistente o un fallo de DynamoDB produce un resultado de error y permite reintentar cuando corresponda.; El manifiesto de Terraform declara la tabla de órdenes, su clave y su modo de facturación sin credenciales estáticas, verificado por c2. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Borrado condicional y traducción de fallos de DynamoDB | — | La interfaz exige confirmación y elimina una orden existente mediante la API.; Cancelar la confirmación no invoca la operación de eliminación.; Una orden inexistente o un fallo de DynamoDB produce un resultado de error y permite reintentar cuando corresponda.; El manifiesto de Terraform declara la tabla de órdenes, su clave y su modo de facturación sin credenciales estáticas, verificado por c2. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Eliminación de órdenes y versionado de infraestructura | Confirmación, eliminación y recuperación de errores en React | `client/src/features/orders/ui/deletion/OrderDeletionPanel.tsx:OrderDeletionPanel` | La interfaz exige confirmación y elimina una orden existente mediante la API.; Cancelar la confirmación no invoca la operación de eliminación.; Una orden inexistente o un fallo de DynamoDB produce un resultado de error y permite reintentar cuando corresponda.; El manifiesto de Terraform declara la tabla de órdenes, su clave y su modo de facturación sin credenciales estáticas, verificado por c2. | — | — |
| f4 — Optimización y pruebas | Paginación acotada y validación de cursores | — | La lectura paginada utiliza Query, limita el tamaño de página y devuelve un cursor solo cuando existen más resultados.; Un tamaño inválido, un cursor malformado o un fallo de DynamoDB no produce una página parcial presentada como exitosa.; La interfaz anexa páginas sin duplicar elementos y conserva los datos ya cargados cuando falla una solicitud adicional.; La regresión de f1 a f3 se ejecuta junto con los casos de f4 y queda documentada. | — | — |
| f4 — Optimización y pruebas | Consulta DynamoDB paginada, proyectada y sin Scan | — | La lectura paginada utiliza Query, limita el tamaño de página y devuelve un cursor solo cuando existen más resultados.; Un tamaño inválido, un cursor malformado o un fallo de DynamoDB no produce una página parcial presentada como exitosa.; La interfaz anexa páginas sin duplicar elementos y conserva los datos ya cargados cuando falla una solicitud adicional.; La regresión de f1 a f3 se ejecuta junto con los casos de f4 y queda documentada. | — | — |
| f4 — Optimización y pruebas | Paginación incremental y estados vacíos o fallidos en React | `client/src/features/orders/ui/listing/OrderListPager.tsx:OrderListPager` | La lectura paginada utiliza Query, limita el tamaño de página y devuelve un cursor solo cuando existen más resultados.; Un tamaño inválido, un cursor malformado o un fallo de DynamoDB no produce una página parcial presentada como exitosa.; La interfaz anexa páginas sin duplicar elementos y conserva los datos ya cargados cuando falla una solicitud adicional.; La regresión de f1 a f3 se ejecuta junto con los casos de f4 y queda documentada. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
- `client` expone http (api: http://localhost:3000):
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
