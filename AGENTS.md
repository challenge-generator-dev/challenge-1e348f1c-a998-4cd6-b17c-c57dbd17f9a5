# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4.21 |
| Patron arquitectonico | arquitectura hexagonal por puertos y adaptadores, con núcleo de órdenes, adaptadores DynamoDB y entrada HTTP Express |
| Tiempo estimado | 20 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb ^3.1189.0
- @aws-sdk/lib-dynamodb ^3.1189.0
- @aws-sdk/util-dynamodb ^3.996.10
- @nestjs/common ^12.6.3
- @nestjs/config ^12.1.1
- @types/cors ^2.8.19
- cors ^2.8.6
- dotenv ^18.0.10
- express ^4.22.3
- tsx ^4.23.16
- uuid ^14.0.3
- zod ^3.25.76
- @types/express ^4.17.25
- @types/jest ^29.5.14
- @types/node ^22.20.5
- aws-sdk-client-mock ^4.1.0
- jest ^29.7.0
- ts-jest ^29.2.5
- typescript ^5.7.3
- react ^18.2.0
- react-dom ^18.2.0
- @types/react ^18.2.0
- @types/react-dom ^18.2.0
- axios ^1.6.0
- vite ^5.2.0
- @vitejs/plugin-react ^4.0.0

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de órdenes**: Entorno de desarrollo configurado y funcionalidad de creación de órdenes implementada y verificada.
- **Fase 2 — Lectura y actualización de órdenes**: Funcionalidad de lectura y actualización de órdenes implementada y verificada.
- **Fase 3 — Eliminación de órdenes y versionado de infraestructura**: Funcionalidad de eliminación de órdenes implementada y verificada, infraestructura versionada con Terraform.
- **Fase 4 — Optimización y pruebas**: Ruta de lectura paginada para órdenes y evidencia de una regresión ejecutable sobre creación, lectura, actualización, eliminación y errores de persistencia.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/orders/core/creation/order-creator.ts` — La pieza p1 (Validación de invariantes y orquestación de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator.ts` — La pieza p2 (Escritura condicional y mapeo de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/reading/order-reader.ts` — La pieza p4 (Consulta de una orden y tratamiento de ausencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/updating/order-updater.ts` — La pieza p5 (Actualización con invariantes, transición de estado y concurrencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater.ts` — La pieza p6 (GetItem, UpdateItem condicional y mapeo de persistencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/core/deletion/order-deleter.ts` — La pieza p8 (Orquestación de eliminación y validación de entrada, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter.ts` — absorbida: fuga de la pieza p6
- [ ] `api/src/orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader.ts` — absorbida: fuga de la pieza p6
- [ ] `api/src/orders/infrastructure/orders-composition.ts` — absorbida: fuga de la pieza p6
- [ ] `client/src/features/orders/ui/creation/OrderCreateForm.tsx` — La pieza p3 (Captura, estado de envío y retroalimentación en React, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/ui/editing/OrderEditor.tsx` — La pieza p7 (Edición remota y manejo de conflictos en React, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/ui/deletion/OrderDeletionPanel.tsx` — La pieza p10 (Confirmación, eliminación y recuperación de errores en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/ui/listing/OrderListPager.tsx` — La pieza p13 (Paginación incremental y estados vacíos o fallidos en React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/ui/pages/OrdersPage.tsx` — absorbida: fuga de la pieza p3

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (1)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `client/src/features/orders/ui/listing/OrderListPager.tsx` — `OrderListPagerProps.onPageLoaded`
      Se invoca `onPageLoaded` sobre `OrderListPagerProps`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (76)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/config/env.ts`
- `api/src/orders/domain/models/order.ts`
- `api/src/orders/domain/models/order-inputs.ts`
- `api/src/orders/domain/models/order-page.ts`
- `api/src/orders/domain/errors/order-errors.ts`
- `api/src/orders/application/ports/order-writer-port.ts`
- `api/src/orders/core/creation/order-creator.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator.ts`
- `api/src/orders/core/reading/order-reader.ts`
- `api/src/orders/core/updating/order-updater.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater.ts`
- `api/src/orders/core/deletion/order-deleter.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/orders/application/ports/order-reader-port.ts`
- `api/src/orders/application/ports/order-updater-port.ts`
- `api/src/orders/application/ports/order-deleter-port.ts`
- `api/src/orders/application/ports/order-page-port.ts`
- `api/src/orders/core/paging/order-page-reader.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/models/dynamo-order-item.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader.ts`
- `api/src/http/orders-router.ts`
- `api/src/http/http-error-handler.ts`
- `api/src/app.module.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/order-item-mapper.ts`
- `api/src/orders/infrastructure/persistence/dynamodb/dynamo-db-client.ts`
- `api/src/orders/infrastructure/orders-composition.ts`
- `api/src/app.ts`
- `api/src/main.ts`
- `api/src/domain/models/order-item.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/config/env.ts`
- `client/src/shared/http/http-client.ts`
- `client/src/shared/models/order.ts`
- `client/src/shared/models/order-inputs.ts`
- `client/src/features/orders/application/ports/order-creation-api-port.ts`
- `client/src/features/orders/application/ports/order-read-api-port.ts`
- `client/src/features/orders/ui/creation/OrderCreateForm.tsx`
- `client/src/features/orders/ui/editing/OrderEditor.tsx`
- `client/src/features/orders/ui/deletion/OrderDeletionPanel.tsx`
- `client/src/features/orders/ui/listing/OrderListPager.tsx`
- `client/src/features/orders/application/ports/order-update-api-port.ts`
- `client/src/features/orders/application/ports/order-deletion-api-port.ts`
- `client/src/features/orders/application/ports/order-page-api-port.ts`
- `client/src/features/orders/infrastructure/http/orders-http-api.ts`
- `client/src/features/orders/infrastructure/http/order-creation-http-adapter.ts`
- `client/src/features/orders/infrastructure/http/order-read-http-adapter.ts`
- `client/src/features/orders/infrastructure/http/order-update-http-adapter.ts`
- `client/src/features/orders/infrastructure/http/order-deletion-http-adapter.ts`
- `client/src/features/orders/infrastructure/http/order-page-http-adapter.ts`
- `client/src/features/orders/ui/pages/OrdersPage.tsx`
- `client/src/app/router.tsx`
- `client/src/app/App.tsx`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/table.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/environments/dev/variables.tf`
- `infra/environments/dev/main.tf`
- `infra/environments/dev/outputs.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/environments/dev/README.md`
- `infra/dynamodb.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src/config` (presente)
- `api/src/http` (presente)
- `api/src/orders/application/ports` (presente)
- `api/src/orders/core/creation` (presente)
- `api/src/orders/core/reading` (presente)
- `api/src/orders/core/updating` (presente)
- `api/src/orders/core/deletion` (presente)
- `api/src/orders/core/paging` (presente)
- `api/src/orders/domain/errors` (presente)
- `api/src/orders/domain/models` (presente)
- `api/src/orders/infrastructure` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb/models` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb/writing` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb/reading-updating` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb/deleting` (presente)
- `api/src/orders/infrastructure/persistence/dynamodb/paging` (presente)
- `client` (presente)
- `client/src/app` (presente)
- `client/src/config` (presente)
- `client/src/shared/http` (presente)
- `client/src/shared/models` (presente)
- `client/src/features/orders/application/ports` (presente)
- `client/src/features/orders/infrastructure/http` (presente)
- `client/src/features/orders/ui/creation` (presente)
- `client/src/features/orders/ui/editing` (presente)
- `client/src/features/orders/ui/deletion` (presente)
- `client/src/features/orders/ui/listing` (presente)
- `client/src/features/orders/ui/pages` (presente)
- `infra` (presente)
- `infra/modules/orders-table` (presente)
- `infra/environments/dev` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **arquitectura hexagonal por puertos y adaptadores, con núcleo de órdenes, adaptadores DynamoDB y entrada HTTP Express**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e matriz-5)
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*