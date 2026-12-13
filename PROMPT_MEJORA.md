# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/orders/core/creation/order-creator.ts` — La pieza p1 (Validación de invariantes y orquestación de creación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator.ts` — La pieza p2 (Escritura condicional y mapeo de errores de DynamoDB, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/reading/order-reader.ts` — La pieza p4 (Consulta de una orden y tratamiento de ausencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/updating/order-updater.ts` — La pieza p5 (Actualización con invariantes, transición de estado y concurrencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater.ts` — La pieza p6 (GetItem, UpdateItem condicional y mapeo de persistencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/core/deletion/order-deleter.ts` — La pieza p8 (Orquestación de eliminación y validación de entrada, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter.ts` — absorbida: fuga de la pieza p6
- `api/src/orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader.ts` — absorbida: fuga de la pieza p6
- `api/src/orders/infrastructure/orders-composition.ts` — absorbida: fuga de la pieza p6
- `client/src/features/orders/ui/creation/OrderCreateForm.tsx` — La pieza p3 (Captura, estado de envío y retroalimentación en React, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/ui/editing/OrderEditor.tsx` — La pieza p7 (Edición remota y manejo de conflictos en React, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/ui/deletion/OrderDeletionPanel.tsx` — La pieza p10 (Confirmación, eliminación y recuperación de errores en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/ui/listing/OrderListPager.tsx` — La pieza p13 (Paginación incremental y estados vacíos o fallidos en React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/ui/pages/OrdersPage.tsx` — absorbida: fuga de la pieza p3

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

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `client/src/features/orders/ui/listing/OrderListPager.tsx` — `OrderListPagerProps.onPageLoaded`: Se invoca `onPageLoaded` sobre `OrderListPagerProps`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=environments/dev init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=environments/dev validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz (corrida e2e matriz-5)

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB desde la interfaz
- Tiempo estimado: 20 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de órdenes — objetivo: Configurar el entorno de desarrollo y permitir la creación de nuevas órdenes en DynamoDB. — entregable (NO resolver): Entorno de desarrollo configurado y funcionalidad de creación de órdenes implementada y verificada.
- Fase 2: Lectura y actualización de órdenes — objetivo: Implementar la funcionalidad para leer y actualizar órdenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad de lectura y actualización de órdenes implementada y verificada.
- Fase 3: Eliminación de órdenes y versionado de infraestructura — objetivo: Implementar la funcionalidad para eliminar órdenes en DynamoDB y versionar la infraestructura con Terraform. — entregable (NO resolver): Funcionalidad de eliminación de órdenes implementada y verificada, infraestructura versionada con Terraform.
- Fase 4: Optimización y pruebas — objetivo: Optimizar las operaciones CRUD y realizar pruebas exhaustivas. — entregable (NO resolver): Ruta de lectura paginada para órdenes y evidencia de una regresión ejecutable sobre creación, lectura, actualización, eliminación y errores de persistencia.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "@aws-sdk/util-dynamodb": "3.996.10",
    "@nestjs/common": "12.6.3",
    "@nestjs/config": "12.1.1",
    "@types/cors": "2.8.19",
    "cors": "2.8.6",
    "dotenv": "18.0.10",
    "express": "4.22.3",
    "tsx": "4.23.16",
    "uuid": "14.0.3",
    "zod": "3.25.76"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/jest": "29.5.14",
    "@types/node": "22.20.5",
    "aws-sdk-client-mock": "4.1.0",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "typescript": "5.7.3"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: api/src/config/env.ts ===
import * as dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

export const envSchema = z.object({
  REGION: z.string().nonempty(),
  DYNAMODB_TABLE: z.string().nonempty(),
  DYNAMODB_INDEX: z.string().nonempty(),
  SERVER_PORT: z.string().nonempty().transform(Number),
  DYNAMODB_ENDPOINT: z.string().optional(),
});

export type AppConfig = {
  region: string;
  dynamodbTable: string;
  dynamodbIndex: string;
  serverPort: number;
  dynamodbEndpoint?: string;
};

export function loadConfig(): AppConfig {
  const env = envSchema.parse(process.env);
  return {
    region: env.REGION,
    dynamodbTable: env.DYNAMODB_TABLE,
    dynamodbIndex: env.DYNAMODB_INDEX,
    serverPort: env.SERVER_PORT,
    dynamodbEndpoint: env.DYNAMODB_ENDPOINT || undefined,
  };
}

const env = envSchema.parse(process.env);

export const config = {
  region: env.REGION,
  dynamodbTable: env.DYNAMODB_TABLE,
  dynamodbIndex: env.DYNAMODB_INDEX,
  serverPort: env.SERVER_PORT,
  dynamodbEndpoint: env.DYNAMODB_ENDPOINT || undefined,
};

export function validateConfig() {
  if (!config.region || !config.dynamodbTable || !config.dynamodbIndex || !config.serverPort) {
    throw new Error('Missing required environment variables');
  }
}

// === ARCHIVO: api/src/orders/domain/models/order.ts ===
export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderId: string;
  customerId: string;
  items: OrderItem[];
  status: string;
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}

// === ARCHIVO: api/src/orders/domain/models/order-inputs.ts ===
import { OrderItem } from './order';
import { Order } from './order';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerId?: string;
  items?: OrderItem[];
  status?: string;
  expectedVersion: number;
}

export { Order };

// === ARCHIVO: api/src/orders/domain/models/order-page.ts ===
import { Order } from './order';

export interface PageRequest {
  cursor?: string;
  limit?: number;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

// === ARCHIVO: api/src/orders/domain/errors/order-errors.ts ===
export class OrderError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderError';
  }
}

export class OrderNotFoundError extends OrderError {
  constructor(orderId: string) {
    super(`Order with ID ${orderId} not found`);
    this.name = 'OrderNotFoundError';
  }
}

export class OrderConcurrencyError extends OrderError {
  constructor(orderId: string, expectedVersion: number, actualVersion: number) {
    super(`Concurrency error for order ${orderId}: expected version ${expectedVersion}, got ${actualVersion}`);
    this.name = 'OrderConcurrencyError';
  }
}

export class OrderPersistenceError extends OrderError {
  constructor(message: string) {
    super(`Persistence error: ${message}`);
    this.name = 'OrderPersistenceError';
  }
}

// === ARCHIVO: api/src/orders/application/ports/order-writer-port.ts ===
import { OrderItem } from '../../../domain/models/order-item';
import { Order } from '../../domain/models/order';
import { CreateOrderInput } from '../../domain/models/order-inputs';
import { UpdateOrderInput } from '../../domain/models/order-inputs';

export interface OrderWriterPort {
  createOrder(input: CreateOrderInput): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

// === ARCHIVO: api/src/orders/core/creation/order-creator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderWriterPort } from '../../application/ports/order-writer-port';
import { CreateOrderInput, Order } from '../../domain/models/order-inputs';
import { OrderItem } from '../../domain/models/order';
import { OrderError as OrderValidationError, OrderPersistenceError } from '../../domain/errors/order-errors';
import { v4 as uuidv4 } from 'uuid';

export class OrderCreator {
    constructor(private readonly orderWriterPort: OrderWriterPort) {}

    async create(input: CreateOrderInput): Promise<Order> {
      throw new Error('TODO(reto): create');
    }

    private validateInput(input: CreateOrderInput): void {
      throw new Error('TODO(reto): validateInput');
    }

    private calculateTotal(items: OrderItem[]): number {
      throw new Error('TODO(reto): calculateTotal');
    }
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, PutItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { marshall } from '@aws-sdk/util-dynamodb';
import { OrderWriterPort } from '../../../../application/ports/order-writer-port';
import { Order } from '../../../../domain/models/order';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderItemMapper } from '../order-item-mapper';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';

export class DynamoOrderCreator implements OrderWriterPort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async createOrder(order: Order): Promise<Order> {
      throw new Error('TODO(reto): createOrder');
    }
}

// === ARCHIVO: api/src/orders/core/reading/order-reader.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderReadPort } from '../../application/ports/order-reader-port';
import { Order } from '../../domain/models/order';
import { OrderNotFoundError, OrderError as OrderValidationError } from '../../domain/errors/order-errors';

export class OrderReader {
    constructor(private readonly orderReadPort: OrderReadPort) {}

    async getById(orderId: string): Promise<Order> {
      throw new Error('TODO(reto): getById');
    }
}

// === ARCHIVO: api/src/orders/core/updating/order-updater.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderReadPort } from '../../application/ports/order-reader-port';
import { OrderUpdatePort } from '../../application/ports/order-updater-port';
import { UpdateOrderInput, Order } from '../../domain/models/order-inputs';
import { OrderNotFoundError, OrderConcurrencyError, OrderError as OrderValidationError } from '../../domain/errors/order-errors';

export class OrderUpdater {
    constructor(
        private readonly orderReadPort: OrderReadPort,
        private readonly orderUpdatePort: OrderUpdatePort
    ) {}

    async update(orderId: string, changes: UpdateOrderInput, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }

    private isValidTransition(currentStatus: string, newStatus: string): boolean {
      throw new Error('TODO(reto): isValidTransition');
    }
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, GetItemCommand, UpdateItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { marshall, unmarshall } from '@aws-sdk/util-dynamodb';
import { Order } from '../../../../domain/models/order';
import { OrderReadPort } from '../../../../application/ports/order-reader-port';
import { OrderUpdatePort } from '../../../../application/ports/order-updater-port';
import { OrderNotFoundError, OrderConcurrencyError, OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderItemMapper } from '../order-item-mapper';

export class DynamoOrderReaderUpdater implements OrderReadPort, OrderUpdatePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async getById(orderId: string): Promise<Order | null> {
      throw new Error('TODO(reto): getById');
    }

    async update(order: Order, expectedVersion: number): Promise<Order> {
      throw new Error('TODO(reto): update');
    }
}

// === ARCHIVO: api/src/orders/core/deletion/order-deleter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderDeletePort } from '../../application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../domain/models/order';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderPersistenceError } from '../../domain/errors/order-errors';

export class OrderDeleter {
    constructor(private readonly orderDeletePort: OrderDeletePort) {}

    async delete(orderId: string): Promise<DeleteOrderResult> {
      throw new Error('TODO(reto): delete');
    }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import { OrderCreator } from '../../src/orders/core/creation/order-creator';
import { DynamoOrderCreator } from '../../src/orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator';
import { OrderWriterPort } from '../../src/orders/application/ports/order-writer-port';
import { CreateOrderInput, Order } from '../../src/orders/domain/models/order-inputs';
import { OrderError as OrderValidationError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

describe('OrderCreator', () => {
    const mockDynamoClient = {} as DynamoDBClient;
    const tableName = 'orders-table';

    describe('crea una orden valida', () => {
        it('debería crear una orden con identidad y fecha cuando la entrada es válida', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn().mockResolvedValue({
                    orderId: 'test-order-id',
                    customerId: 'test-customer',
                    items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                    status: 'PENDING',
                    total: 20,
                    version: 1,
                    createdAt: '2023-01-01T00:00:00Z',
                    updatedAt: '2023-01-01T00:00:00Z'
                }),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }]
            };

            const result = await orderCreator.create(input);

            expect(result).toBeDefined();
            expect(result.orderId).toBeDefined();
            expect(result.status).toBe('PENDING');
            expect(mockOrderWriter.createOrder).toHaveBeenCalledTimes(1);
        });
    });

    describe('rechaza invariantes invalidas', () => {
        it('debería lanzar OrderValidationError cuando no hay ítems', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn(),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: []
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderValidationError);
            expect(mockOrderWriter.createOrder).not.toHaveBeenCalled();
        });

        it('debería lanzar OrderValidationError cuando la cantidad es no positiva', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn(),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 0, unitPrice: 10 }]
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderValidationError);
            expect(mockOrderWriter.createOrder).not.toHaveBeenCalled();
        });
    });

    describe('no oculta un fallo de escritura', () => {
        it('debería lanzar OrderPersistenceError cuando el puerto falla', async () => {
            const mockOrderWriter: OrderWriterPort = {
                createOrder: jest.fn().mockRejectedValue(new Error('DynamoDB error')),
                updateOrder: jest.fn()
            };

            const orderCreator = new OrderCreator(mockOrderWriter);
            const input: CreateOrderInput = {
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }]
            };

            await expect(orderCreator.create(input)).rejects.toThrow(OrderPersistenceError);
        });
    });
});

describe('DynamoOrderCreator', () => {
    const mockDynamoClient = {
        send: jest.fn()
    } as unknown as DynamoDBClient;

    describe('ejecuta una escritura condicional', () => {
        it('debería ejecutar PutItem con condición de no existencia', async () => {
            mockDynamoClient.send.mockResolvedValue({});

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await dynamoOrderCreator.createOrder(order);

            expect(mockDynamoClient.send).toHaveBeenCalled();
            const command = mockDynamoClient.send.mock.calls[0][0];
            expect(command.input.TableName).toBe('orders-table');
            expect(command.input.ConditionExpression).toBe('attribute_not_exists(orderId)');
        });
    });

    describe('mapea colision de identificador', () => {
        it('debería lanzar OrderPersistenceError cuando hay colisión', async () => {
            mockDynamoClient.send.mockRejectedValue(new ConditionalCheckFailedException({
                $metadata: {},
                message: 'Conditional check failed'
            }));

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await expect(dynamoOrderCreator.createOrder(order)).rejects.toThrow(OrderPersistenceError);
        });
    });

    describe('mapea indisponibilidad de DynamoDB', () => {
        it('debería lanzar OrderPersistenceError cuando hay throttling', async () => {
            mockDynamoClient.send.mockRejectedValue(new Error('ThrottlingException'));

            const dynamoOrderCreator = new DynamoOrderCreator(mockDynamoClient, 'orders-table');
            const order: Order = {
                orderId: 'test-order-id',
                customerId: 'test-customer',
                items: [{ productId: 'prod1', productName: 'Product 1', quantity: 2, unitPrice: 10 }],
                status: 'PENDING',
                total: 20,
                version: 1,
                createdAt: '2023-01-01T00:00:00Z',
                updatedAt: '2023-01-01T00:00:00Z'
            };

            await expect(dynamoOrderCreator.createOrder(order)).rejects.toThrow(OrderPersistenceError);
        });
    });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { DynamoOrderReaderUpdater } from '../../src/orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater';
import { OrderReader } from '../../src/orders/core/reading/order-reader';
import { OrderUpdater } from '../../src/orders/core/updating/order-updater';
import { Order } from '../../src/orders/domain/models/order';
import { OrderNotFoundError, OrderConcurrencyError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';
import { DynamoDBClient, GetItemCommand, UpdateItemCommand, ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { mockClient } from 'aws-sdk-client-mock';
import 'aws-sdk-client-mock-jest';

describe('Fase 2 - Lectura y actualización de órdenes', () => {
    const dynamoMock = mockClient(DynamoDBClient);
    const tableName = 'orders-table';
    const dynamoOrderReaderUpdater = new DynamoOrderReaderUpdater(dynamoMock as unknown as DynamoDBClient, tableName);
    const orderReader = new OrderReader(dynamoOrderReaderUpdater);
    const orderUpdater = new OrderUpdater(dynamoOrderReaderUpdater, dynamoOrderReaderUpdater);

    beforeEach(() => {
        dynamoMock.reset();
    });

    describe('DynamoOrderReaderUpdater', () => {
        const mockOrderItem = {
            orderId: 'order-123',
            customerId: 'customer-456',
            items: [{ productId: 'prod-789', productName: 'Laptop', quantity: 1, unitPrice: 999.99 }],
            status: 'CREATED',
            total: 999.99,
            version: 1,
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z'
        };

        it('lee y mapea el item', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            const result = await dynamoOrderReaderUpdater.getById('order-123');
            expect(result).toEqual(mockOrderItem);
            expect(dynamoMock).toHaveReceivedCommandWith(GetItemCommand, {
                TableName: tableName,
                Key: { orderId: { S: 'order-123' } }
            });
        });

        it('actualiza con condicion de version', async () => {
            const updatedOrder = {
                ...mockOrderItem,
                status: 'SHIPPED',
                version: 2,
                updatedAt: '2023-01-02T00:00:00Z'
            };

            dynamoMock.on(UpdateItemCommand).resolves({
                Attributes: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'SHIPPED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-02T00:00:00Z' }
                }
            });

            const result = await dynamoOrderReaderUpdater.update(mockOrderItem, 1);
            expect(result).toEqual(updatedOrder);
            expect(dynamoMock).toHaveReceivedCommandWith(UpdateItemCommand, {
                TableName: tableName,
                Key: { orderId: { S: 'order-123' } },
                ConditionExpression: 'version = :expectedVersion',
                ExpressionAttributeValues: {
                    ':expectedVersion': { N: '1' }
                }
            });
        });

        it('traduce fallo condicional', async () => {
            dynamoMock.on(UpdateItemCommand).rejects(new ConditionalCheckFailedException({
                $metadata: {},
                message: 'ConditionalCheckFailedException'
            }));

            await expect(dynamoOrderReaderUpdater.update(mockOrderItem, 1))
                .rejects.toThrow(OrderConcurrencyError);
        });
    });

    describe('OrderReader', () => {
        it('devuelve una orden existente', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            const result = await orderReader.getById('order-123');
            expect(result.orderId).toBe('order-123');
        });

        it('informa orden inexistente', async () => {
            dynamoMock.on(GetItemCommand).resolves({ Item: undefined });

            await expect(orderReader.getById('order-123'))
                .rejects.toThrow(OrderNotFoundError);
        });

        it('rechaza identificador vacio', async () => {
            await expect(orderReader.getById(''))
                .rejects.toThrow('ValidationError');
        });
    });

    describe('OrderUpdater', () => {
        const mockOrder = {
            orderId: 'order-123',
            customerId: 'customer-456',
            items: [{ productId: 'prod-789', productName: 'Laptop', quantity: 1, unitPrice: 999.99 }],
            status: 'CREATED',
            total: 999.99,
            version: 1,
            createdAt: '2023-01-01T00:00:00Z',
            updatedAt: '2023-01-01T00:00:00Z'
        };

        it('actualiza con transicion y version validas', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            dynamoMock.on(UpdateItemCommand).resolves({
                Attributes: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'SHIPPED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-02T00:00:00Z' }
                }
            });

            const result = await orderUpdater.update('order-123', { status: 'SHIPPED', expectedVersion: 1 });
            expect(result.status).toBe('SHIPPED');
        });

        it('rechaza transicion de estado invalida', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'DELIVERED' },
                    total: { N: '999.99' },
                    version: { N: '1' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            await expect(orderUpdater.update('order-123', { status: 'CREATED', expectedVersion: 1 }))
                .rejects.toThrow('InvalidTransition');
        });

        it('propaga conflicto de version', async () => {
            dynamoMock.on(GetItemCommand).resolves({
                Item: {
                    orderId: { S: 'order-123' },
                    customerId: { S: 'customer-456' },
                    items: { L: [{ M: { productId: { S: 'prod-789' }, productName: { S: 'Laptop' }, quantity: { N: '1' }, unitPrice: { N: '999.99' } } }] },
                    status: { S: 'CREATED' },
                    total: { N: '999.99' },
                    version: { N: '2' },
                    createdAt: { S: '2023-01-01T00:00:00Z' },
                    updatedAt: { S: '2023-01-01T00:00:00Z' }
                }
            });

            await expect(orderUpdater.update('order-123', { status: 'SHIPPED', expectedVersion: 1 }))
                .rejects.toThrow(OrderConcurrencyError);
        });
    });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { OrderDeleter } from '../../src/orders/core/deletion/order-deleter';
import { OrderDeletePort } from '../../src/orders/application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../src/orders/domain/models/order';
import { OrderError as OrderValidationError, OrderNotFoundError, OrderPersistenceError } from '../../src/orders/domain/errors/order-errors';

describe('Fase 3 - Eliminación de órdenes', () => {
    const mockOrderDeletePort: jest.Mocked<OrderDeletePort> = {
        deleteOrder: jest.fn()
    };
    const orderDeleter = new OrderDeleter(mockOrderDeletePort);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('OrderDeleter', () => {
        it('elimina una orden existente', async () => {
            mockOrderDeletePort.deleteOrder.mockResolvedValue(true);

            const result = await orderDeleter.delete('order-123');
            expect(result).toEqual({ orderId: 'order-123', deleted: true });
            expect(mockOrderDeletePort.deleteOrder).toHaveBeenCalledWith('order-123');
        });

        it('rechaza identificador vacio para eliminar', async () => {
            await expect(orderDeleter.delete(''))
                .rejects.toThrow(OrderValidationError);
            expect(mockOrderDeletePort.deleteOrder).not.toHaveBeenCalled();
        });

        it('informa eliminacion de orden inexistente', async () => {
            mockOrderDeletePort.deleteOrder.mockResolvedValue(false);

            await expect(orderDeleter.delete('order-123'))
                .rejects.toThrow(OrderNotFoundError);
        });

        it('propaga fallo de persistencia', async () => {
            mockOrderDeletePort.deleteOrder.mockRejectedValue(new Error('DynamoDB error'));

            await expect(orderDeleter.delete('order-123'))
                .rejects.toThrow(OrderPersistenceError);
        });
    });
});

// === ARCHIVO: api/src/orders/application/ports/order-reader-port.ts ===
/**
 * Puerto de lectura para recuperar órdenes desde el almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la consulta de órdenes por identificador.
 */
export interface OrderReadPort {
    /**
     * Recupera una orden por su identificador.
     * @param orderId Identificador único de la orden.
     * @returns La orden encontrada o null si no existe.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    getById(orderId: string): Promise<Order | null>;
}

// === ARCHIVO: api/src/orders/application/ports/order-updater-port.ts ===
import { UpdateOrderInput } from '../../domain/models/order-inputs';
import { Order } from '../../domain/models/order';

/**
 * Puerto de actualización para modificar órdenes existentes en el almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la actualización condicional de órdenes basada en su versión.
 */
export interface OrderUpdatePort {
    /**
     * Actualiza una orden existente con los cambios proporcionados.
     * @param order Orden con los cambios aplicados (debe incluir orderId y version actualizada).
     * @param expectedVersion Versión esperada para validar concurrencia.
     * @returns La orden actualizada.
     * @throws OrderConcurrencyError Si la versión esperada no coincide con la versión almacenada.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    update(order: Order, expectedVersion: number): Promise<Order>;
}

// === ARCHIVO: api/src/orders/application/ports/order-deleter-port.ts ===
import { DeleteOrderResult } from '../../domain/models/order';

/**
 * Puerto de eliminación para borrar órdenes del almacenamiento.
 * Define el contrato que los adaptadores de persistencia deben implementar
 * para permitir la eliminación condicional de órdenes.
 */
export interface OrderDeletePort {
    /**
     * Elimina una orden por su identificador.
     * @param orderId Identificador único de la orden a eliminar.
     * @returns Resultado de la eliminación indicando éxito o fallo.
     * @throws OrderPersistenceError Si ocurre un error de persistencia no recuperable.
     */
    delete(orderId: string): Promise<DeleteOrderResult>;
}

// === ARCHIVO: api/src/orders/application/ports/order-page-port.ts ===
import { OrderPage, PageRequest } from '../../domain/models/order-page';

/**
 * Puerto para consultar órdenes de manera paginada sin realizar operaciones Scan.
 * La paginación se implementa mediante Query sobre un índice secundario global
 * ordenado por fecha de creación, utilizando un cursor opaco para la navegación.
 */
export interface OrderPagePort {
    /**
     * Recupera una página de órdenes según los criterios de paginación.
     * @param request Parámetros de paginación (cursor y límite).
     * @returns Una página de órdenes con el cursor para la siguiente página.
     * @throws OrderPersistenceError Si ocurre un error de persistencia.
     */
    getOrdersPage(request: PageRequest): Promise<OrderPage>;
}

// === ARCHIVO: api/src/orders/core/paging/order-page-reader.ts ===
import { OrderPagePort } from '../../application/ports/order-page-port';
import { PageRequest, OrderPage } from '../../domain/models/order-page';
import { OrderError } from '../../domain/errors/order-errors';

export class OrderPageReader {
    private readonly DEFAULT_LIMIT = 10;
    private readonly MAX_LIMIT = 50;

    constructor(private readonly orderPagePort: OrderPagePort) {}

    async readPage(request: PageRequest): Promise<OrderPage> {
        this.validatePageRequest(request);
        const normalizedRequest = {
            cursor: request.cursor,
            limit: this.normalizeLimit(request.limit)
        };
        return this.orderPagePort.getOrdersPage(normalizedRequest);
    }

    private validatePageRequest(request: PageRequest): void {
        if (request.limit !== undefined && (request.limit < 1 || request.limit > this.MAX_LIMIT)) {
            throw new OrderError(`Limit must be between 1 and ${this.MAX_LIMIT}`);
        }
        if (request.cursor !== undefined) {
            try {
                this.decodeCursor(request.cursor);
            } catch {
                throw new OrderError('Invalid cursor format');
            }
        }
    }

    private normalizeLimit(limit?: number): number {
        if (limit === undefined) {
            return this.DEFAULT_LIMIT;
        }
        return Math.min(limit, this.MAX_LIMIT);
    }

    private decodeCursor(cursor: string): string {
        try {
            return Buffer.from(cursor, 'base64url').toString('utf-8');
        } catch {
            throw new Error('Invalid cursor encoding');
        }
    }
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/models/dynamo-order-item.ts ===
import { OrderItem } from '../../../../../domain/models/order-item';

export interface DynamoOrderItem {
  PK: string; // orderId
  SK: string; // orderId (para facilitar queries por ID)
  GSI1PK: string; // customerId (para queries por cliente)
  GSI1SK: string; // createdAt (para orden cronológico)
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export function toDynamoOrderItem(orderId: string, customerId: string, createdAt: string, item: OrderItem): DynamoOrderItem {
  return {
    PK: orderId,
    SK: orderId,
    GSI1PK: `CUSTOMER#${customerId}`,
    GSI1SK: createdAt,
    productId: item.productId,
    productName: item.productName,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
  };
}

export function fromDynamoOrderItem(dynamoItem: DynamoOrderItem): OrderItem {
  return {
    productId: dynamoItem.productId,
    productName: dynamoItem.productName,
    quantity: dynamoItem.quantity,
    unitPrice: dynamoItem.unitPrice,
  };
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, DeleteItemCommand } from '@aws-sdk/client-dynamodb';
import { OrderDeletePort } from '../../../../application/ports/order-deleter-port';
import { DeleteOrderResult } from '../../../../domain/models/order';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderReaderUpdater } from '../reading-updating/dynamo-order-reader-updater';

export class DynamoOrderDeleter implements OrderDeletePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string
    ) {}

    async delete(orderId: string): Promise<DeleteOrderResult> {
      throw new Error('TODO(reto): delete');
    }
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DynamoDBClient, QueryCommand } from '@aws-sdk/client-dynamodb';
import { OrderPagePort } from '../../../../application/ports/order-page-port';
import { OrderPage, PageRequest } from '../../../../domain/models/order-page';
import { OrderItemMapper } from '../order-item-mapper';
import { DynamoOrderItem } from '../models/dynamo-order-item';
import { OrderPersistenceError } from '../../../../domain/errors/order-errors';
import { DynamoOrderReaderUpdater } from '../reading-updating/dynamo-order-reader-updater';

export class DynamoOrderPageReader implements OrderPagePort {
    constructor(
        private readonly dynamoDbClient: DynamoDBClient,
        private readonly tableName: string,
        private readonly indexName: string
    ) {}

    async getPage(request: PageRequest): Promise<OrderPage> {
      throw new Error('TODO(reto): getPage');
    }
}

// === ARCHIVO: api/src/http/orders-router.ts ===
import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { OrderCreator } from '../orders/core/creation/order-creator';
import { OrderReader } from '../orders/core/reading/order-reader';
import { OrderUpdater } from '../orders/core/updating/order-updater';
import { OrderDeleter } from '../orders/core/deletion/order-deleter';
import { OrderPageReader } from '../orders/core/paging/order-page-reader';
import { CreateOrderInput, UpdateOrderInput, Order } from '../orders/domain/models/order-inputs';
import { OrderPage, PageRequest } from '../orders/domain/models/order-page';
import { OrderNotFoundError, OrderConcurrencyError, OrderError } from '../orders/domain/errors/order-errors';
import { HttpErrorHandler } from './http-error-handler';

const orderItemSchema = z.object({
  productId: z.string().min(1),
  productName: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive()
});

const createOrderSchema = z.object({
  customerId: z.string().min(1),
  items: z.array(orderItemSchema).nonempty()
});

const updateOrderSchema = z.object({
  customerId: z.string().min(1).optional(),
  items: z.array(orderItemSchema).optional(),
  status: z.string().min(1).optional(),
  expectedVersion: z.number().int().positive()
});

const pageRequestSchema = z.object({
  cursor: z.string().optional(),
  limit: z.string().optional().transform(val => val ? parseInt(val, 10) : undefined)
});

export class OrdersRouter {
  private readonly router: Router;

  constructor(
    private readonly orderCreator: OrderCreator,
    private readonly orderReader: OrderReader,
    private readonly orderUpdater: OrderUpdater,
    private readonly orderDeleter: OrderDeleter,
    private readonly orderPageReader: OrderPageReader
  ) {
    this.router = Router();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post('/orders', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const input = createOrderSchema.parse(req.body);
        const order = await this.orderCreator.create(input);
        res.status(201).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.get('/orders', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const pageRequest = pageRequestSchema.parse(req.query);
        const request: PageRequest = {
          cursor: pageRequest.cursor,
          limit: pageRequest.limit
        };
        const page = await this.orderPageReader.readPage(request);
        res.status(200).json(page);
      } catch (err) {
        next(err);
      }
    });

    this.router.get('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const order = await this.orderReader.getById(orderId);
        res.status(200).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.put('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const input = updateOrderSchema.parse(req.body);
        const order = await this.orderUpdater.update(orderId, input, input.expectedVersion);
        res.status(200).json(order);
      } catch (err) {
        next(err);
      }
    });

    this.router.delete('/orders/:orderId', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const { orderId } = req.params;
        const result = await this.orderDeleter.delete(orderId);
        res.status(200).json(result);
      } catch (err) {
        next(err);
      }
    });
  }

  public getRouter(): Router {
    return this.router;
  }
}

export function createOrdersRouter(
  orderCreator: OrderCreator,
  orderReader: OrderReader,
  orderUpdater: OrderUpdater,
  orderDeleter: OrderDeleter,
  orderPageReader: OrderPageReader
): Router {
  const router = new OrdersRouter(orderCreator, orderReader, orderUpdater, orderDeleter, orderPageReader);
  return router.getRouter();
}

// === ARCHIVO: api/src/http/http-error-handler.ts ===
import { Request, Response, NextFunction } from 'express';
import {
  OrderError,
  OrderNotFoundError,
  OrderConcurrencyError,
  OrderPersistenceError
} from '../orders/domain/errors/order-errors';

export class HttpErrorHandler {
  static handle(err: Error, req: Request, res: Response, next: NextFunction): void {
    if (err instanceof OrderNotFoundError) {
      res.status(404).json({
        error: 'OrderNotFound',
        message: err.message,
        details: { orderId: err.message.split(' ')[1] }
      });
      return;
    }

    if (err instanceof OrderConcurrencyError) {
      res.status(409).json({
        error: 'ConcurrencyConflict',
        message: err.message,
        details: {
          orderId: err.orderId,
          expectedVersion: err.expectedVersion,
          actualVersion: err.actualVersion
        }
      });
      return;
    }

    if (err instanceof OrderPersistenceError) {
      res.status(500).json({
        error: 'PersistenceError',
        message: 'Error persisting order',
        details: { originalMessage: err.message }
      });
      return;
    }

    if (err instanceof OrderError) {
      res.status(400).json({
        error: 'OrderValidationError',
        message: err.message
      });
      return;
    }

    // Fallback para errores no manejados
    res.status(500).json({
      error: 'InternalServerError',
      message: 'An unexpected error occurred',
      details: { originalError: err.message }
    });
  }
}

// === ARCHIVO: api/src/app.module.ts ===
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { OrderCreator } from './orders/core/creation/order-creator';
import { DynamoOrderCreator } from './orders/infrastructure/persistence/dynamodb/writing/dynamo-order-creator';
import { OrderReader } from './orders/core/reading/order-reader';
import { OrderUpdater } from './orders/core/updating/order-updater';
import { DynamoOrderReaderUpdater } from './orders/infrastructure/persistence/dynamodb/reading-updating/dynamo-order-reader-updater';
import { OrderDeleter } from './orders/core/deletion/order-deleter';
import { DynamoOrderDeleter } from './orders/infrastructure/persistence/dynamodb/deleting/dynamo-order-deleter';
import { OrderPageReader } from './orders/core/paging/order-page-reader';
import { DynamoOrderPageReader } from './orders/infrastructure/persistence/dynamodb/paging/dynamo-order-page-reader';
import { OrdersRouter } from './http/orders-router';
import { HttpErrorHandler } from './http/http-error-handler';
import { envSchema } from './config/env';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (config) => envSchema.parse(config),
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [
    {
      provide: 'DynamoDBClient',
      useFactory: (configService: ConfigService) => {
        const client = new DynamoDBClient({
          region: configService.get<string>('AWS_REGION') || 'us-east-1',
          endpoint: configService.get<string>('DYNAMODB_ENDPOINT') || undefined,
        });
        return DynamoDBDocumentClient.from(client);
      },
      inject: [ConfigService],
    },
    {
      provide: 'OrderWriterPort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderCreator(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderReadPort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderReaderUpdater(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderUpdatePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderReaderUpdater(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderDeletePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderDeleter(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    {
      provide: 'OrderPagePort',
      useFactory: (dynamoClient: DynamoDBDocumentClient, configService: ConfigService) => {
        return new DynamoOrderPageReader(
          dynamoClient,
          configService.get<string>('DYNAMODB_TABLE') || 'orders-table',
          configService.get<string>('DYNAMODB_INDEX') || 'orders-by-created-at'
        );
      },
      inject: ['DynamoDBClient', ConfigService],
    },
    OrderCreator,
    OrderReader,
    OrderUpdater,
    OrderDeleter,
    OrderPageReader,
    OrdersRouter,
    HttpErrorHandler,
  ],
  exports: [OrdersRouter],
})
export class AppModule {}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/order-item-mapper.ts ===
import { OrderItem } from '../../../domain/models/order';
import { DynamoOrderItem } from './models/dynamo-order-item';

export class OrderItemMapper {
    static toDomain(dynamoItem: DynamoOrderItem): OrderItem {
        return {
            productId: dynamoItem.productId,
            productName: dynamoItem.productName,
            quantity: dynamoItem.quantity,
            unitPrice: dynamoItem.unitPrice
        };
    }

    static toPersistence(domainItem: OrderItem): DynamoOrderItem {
        return {
            productId: domainItem.productId,
            productName: domainItem.productName,
            quantity: domainItem.quantity,
            unitPrice: domainItem.unitPrice
        };
    }
}

// === ARCHIVO: api/src/orders/infrastructure/persistence/dynamodb/dynamo-db-client.ts ===
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { AppConfig } from '../../../../config/env';

export class DynamoDbClient {
    private static clientInstance: DynamoDBClient;
    private static docClientInstance: DynamoDBDocumentClient;

    static getClient(config: AppConfig): DynamoDBClient {
        if (!DynamoDbClient.clientInstance) {
            DynamoDbClient.clientInstance = new DynamoDBClient({
                region: config.region,
                endpoint: config.dynamodbEndpoint,
                credentials: {
                    accessKeyId: 'dummy',
                    secretAccessKey: 'dummy'
                }
            });
        }
        return DynamoDbClient.clientInstance;
    }

    static getDocumentClient(config: AppConfig): DynamoDBDocumentClient {
        if (!DynamoDbClient.docClientInstance) {
            const client = DynamoDbClient.getClient(config);
            DynamoDbClient.docClientInstance = DynamoDBDocumentClient.from(client);
        }
        return DynamoDbClient.docClientInstance;
    }
}

// === ARCHIVO: api/src/orders/infrastructure/orders-composition.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderCreator } from '../core/creation/order-creator';
import { OrderDeleter } from '../core/deletion/order-deleter';
import { OrderPageReader } from '../core/paging/order-page-reader';
import { OrderReader } from '../core/reading/order-reader';
import { OrderUpdater } from '../core/updating/order-updater';
import { DynamoOrderDeleter } from './persistence/dynamodb/deleting/dynamo-order-deleter';
import { DynamoOrderPageReader } from './persistence/dynamodb/paging/dynamo-order-page-reader';
import { DynamoDbClient } from './persistence/dynamodb/dynamo-db-client';
import { config, validateConfig } from '../../config/env';
import { OrderWriterPort } from '../../orders/application/ports/order-writer-port';
import { OrderPagePort } from '../../orders/application/ports/order-page-port';

export class OrdersComposition {
    private readonly config: typeof config;
    private readonly dynamoDbClient: DynamoDBClient;
    private readonly dynamoDocClient: DynamoDBDocumentClient;

    constructor() {
        validateConfig();
        this.config = config;
        this.dynamoDbClient = DynamoDbClient.getClient(config);
        this.dynamoDocClient = DynamoDbClient.getDocumentClient(config);
    }

    createOrderCreator(): OrderCreator {
        const orderWriterPort: OrderWriterPort = new DynamoOrderReaderUpdater(
            this.dynamoDocClient,
            this.config.dynamodbTable
        );
        return new OrderCreator(orderWriterPort);
    }

    createOrderReader(): OrderReader {
      throw new Error('TODO(reto): createOrderReader');
    }

    createOrderUpdater(): OrderUpdater {
      throw new Error('TODO(reto): createOrderUpdater');
    }

    createOrderDeleter(): OrderDeleter {
        const dynamoOrderDeleter = new DynamoOrderDeleter(
            this.dynamoDocClient,
            this.config.dynamodbTable
        );
        return new OrderDeleter(dynamoOrderDeleter);
    }

    createOrderPageReader(): OrderPageReader {
        const orderPagePort: OrderPagePort = new DynamoOrderPageReader(
            this.dynamoDocClient,
            this.config.dynamodbTable,
            this.config.dynamodbIndex
        );
        return new OrderPageReader(orderPagePort);
    }
}

export function createOrdersServices(): OrdersComposition {
    return new OrdersComposition();
}

// === ARCHIVO: api/src/app.ts ===
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { loadConfig } from './config/env';
import { HttpErrorHandler as httpErrorHandler } from './http/http-error-handler';
import { createOrdersRouter } from './http/orders-router';
import { createOrdersServices } from './orders/infrastructure/orders-composition';

export const createApp = async (): Promise<Express> => {
    const app = express();

    // Configuración básica
    app.use(cors());
    app.use(express.json());

    // Cargar configuración
    const config = loadConfig();

    // Crear servicios de órdenes
    const ordersServices = createOrdersServices();

    // Configurar rutas
    const ordersRouter = createOrdersRouter(ordersServices);
    app.use('/orders', ordersRouter);

    // Manejo global de errores
    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
        httpErrorHandler.handle(err, req, res, next);
    });

    return app;
};

// === ARCHIVO: api/src/main.ts ===
import { createApp } from './app';
import { loadConfig } from './config/env';

const bootstrap = async () => {
    try {
        const config = loadConfig();
        const app = await createApp();

        app.listen(config.serverPort, () => {
            console.log(`Server running on http://localhost:${config.serverPort}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
};

bootstrap().catch(err => {
    console.error('Unhandled error during bootstrap:', err);
    process.exit(1);
});

// === ARCHIVO: api/src/domain/models/order-item.ts ===
import { z } from 'zod';

export const OrderItemSchema = z.object({
  productId: z.string().nonempty(),
  productName: z.string().nonempty(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive()
});

export type OrderItem = z.infer<typeof OrderItemSchema>;

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/App';

const rootElement = document.getElementById('root');

if (rootElement === null) {
  throw new Error(
    'No se encontró el elemento #root en index.html. La aplicación no puede montarse.',
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "@types/node": "26.6.12",
    "eslint": "10.17.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "react-router-dom": "7.18.7",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/config/env.ts ===
const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const SUPPORTED_PROTOCOLS = new Set(['http:', 'https:']);

export interface ClientEnvironment {
  readonly apiBaseUrl: string;
  readonly mode: string;
  readonly isDevelopment: boolean;
}

function normalizeApiBaseUrl(rawValue: string | undefined): string {
  const candidate = rawValue?.trim() || DEFAULT_API_BASE_URL;
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(candidate);
  } catch {
    throw new Error(`VITE_API_BASE_URL no es una URL válida: "${candidate}".`);
  }

  if (!SUPPORTED_PROTOCOLS.has(parsedUrl.protocol)) {
    throw new Error('VITE_API_BASE_URL debe usar el protocolo HTTP o HTTPS.');
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new Error('VITE_API_BASE_URL no puede contener credenciales.');
  }

  if (parsedUrl.search || parsedUrl.hash) {
    throw new Error('VITE_API_BASE_URL no puede contener query strings ni fragmentos.');
  }

  const normalizedPath = parsedUrl.pathname.replace(/\/+$/, '');
  return `${parsedUrl.origin}${normalizedPath}`;
}

const configuredBaseUrl: string | undefined = import.meta.env.VITE_API_BASE_URL;
const configuredMode: string = import.meta.env.MODE || 'development';

export const env: ClientEnvironment = Object.freeze({
  apiBaseUrl: normalizeApiBaseUrl(configuredBaseUrl),
  mode: configuredMode,
  isDevelopment: Boolean(import.meta.env.DEV),
});

// === ARCHIVO: client/src/shared/http/http-client.ts ===
import { env } from '../../config/env';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface HttpRequestOptions {
  readonly query?: Record<string, string | number | boolean | null | undefined>;
  readonly headers?: HeadersInit;
  readonly signal?: AbortSignal;
}

export interface HttpClient {
  get<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse>;
  post<TResponse>(path: string, body?: unknown, options?: HttpRequestOptions): Promise<TResponse>;
  put<TResponse>(path: string, body?: unknown, options?: HttpRequestOptions): Promise<TResponse>;
  delete<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse>;
}

export class HttpError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly payload: unknown;

  constructor(status: number, statusText: string, payload: unknown, message?: string) {
    super(message ?? `La solicitud HTTP falló con estado ${status} ${statusText}.`);
    this.name = 'HttpError';
    this.status = status;
    this.statusText = statusText;
    this.payload = payload;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

function buildRequestUrl(
  baseUrl: string,
  path: string,
  query?: HttpRequestOptions['query'],
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === '') {
        continue;
      }
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const responseText = await response.text();
  if (!responseText) {
    return undefined;
  }

  const contentType = response.headers.get('Content-Type')?.toLowerCase() ?? '';
  if (!contentType.includes('application/json')) {
    return responseText;
  }

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    throw new HttpError(
      response.status,
      response.statusText,
      responseText,
      'El servidor devolvió una respuesta JSON inválida.',
    );
  }
}

async function request<TResponse>(
  fetchImplementation: typeof fetch,
  baseUrl: string,
  method: HttpMethod,
  path: string,
  body: unknown,
  options?: HttpRequestOptions,
): Promise<TResponse> {
  const headers = new Headers(options?.headers);
  headers.set('Accept', 'application/json');

  const requestInit: RequestInit = {
    method,
    headers,
    signal: options?.signal,
  };

  if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
    requestInit.body = JSON.stringify(body);
  }

  const requestUrl = buildRequestUrl(baseUrl, path, options?.query);
  const response = await fetchImplementation(requestUrl, requestInit);
  const payload = await readResponsePayload(response);

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText, payload);
  }

  return payload as TResponse;
}

export function createHttpClient(
  baseUrl: string,
  fetchImplementation?: typeof fetch,
): HttpClient {
  const availableFetch = fetchImplementation ?? globalThis.fetch;

  if (typeof availableFetch !== 'function') {
    throw new Error('El entorno actual no dispone de una implementación de fetch.');
  }

  const executeFetch = availableFetch.bind(globalThis) as typeof fetch;

  return {
    get<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'GET', path, undefined, options);
    },
    post<TResponse>(
      path: string,
      body?: unknown,
      options?: HttpRequestOptions,
    ): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'POST', path, body, options);
    },
    put<TResponse>(
      path: string,
      body?: unknown,
      options?: HttpRequestOptions,
    ): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'PUT', path, body, options);
    },
    delete<TResponse>(path: string, options?: HttpRequestOptions): Promise<TResponse> {
      return request<TResponse>(executeFetch, baseUrl, 'DELETE', path, undefined, options);
    },
  };
}

export const httpClient: HttpClient = createHttpClient(env.apiBaseUrl);

// === ARCHIVO: client/src/shared/models/order.ts ===
export const ORDER_STATUS = {
  pending: 'PENDING',
  confirmed: 'CONFIRMED',
  shipped: 'SHIPPED',
  delivered: 'DELIVERED',
  cancelled: 'CANCELLED',
} as const;

export type KnownOrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderId: string;
  customerId: string;
  items: OrderItem[];
  status: string;
  total: number;
  version: number;
  createdAt: string;
  updatedAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.productId === 'string' &&
    typeof value.productName === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isFinite(value.quantity) &&
    typeof value.unitPrice === 'number' &&
    Number.isFinite(value.unitPrice)
  );
}

export function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.orderId === 'string' &&
    typeof value.customerId === 'string' &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem) &&
    typeof value.status === 'string' &&
    typeof value.total === 'number' &&
    Number.isFinite(value.total) &&
    typeof value.version === 'number' &&
    Number.isInteger(value.version) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  );
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulated, item) => accumulated + item.quantity * item.unitPrice,
    0,
  );

  return Math.round((total + Number.EPSILON) * 100) / 100;
}

// === ARCHIVO: client/src/shared/models/order-inputs.ts ===
import type { Order, OrderItem } from './order';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export interface UpdateOrderInput {
  customerId?: string;
  items?: OrderItem[];
  status?: string;
  expectedVersion: number;
}

export interface PageRequest {
  cursor?: string;
  limit?: number;
}

export interface OrderPage {
  items: Order[];
  nextCursor?: string;
}

export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}

export interface NormalizedPageRequest {
  cursor?: string;
  limit: number;
}

export const DEFAULT_ORDER_PAGE_SIZE = 20;
export const MAX_ORDER_PAGE_SIZE = 100;

function validateOrderItems(items: readonly OrderItem[], fieldName: string): string[] {
  const errors: string[] = [];

  if (items.length === 0) {
    return [`${fieldName} debe contener al menos un producto.`];
  }

  items.forEach((item, index) => {
    if (!item.productId.trim()) {
      errors.push(`${fieldName}[${index}].productId es obligatorio.`);
    }
    if (!item.productName.trim()) {
      errors.push(`${fieldName}[${index}].productName es obligatorio.`);
    }
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      errors.push(`${fieldName}[${index}].quantity debe ser un entero positivo.`);
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      errors.push(`${fieldName}[${index}].unitPrice debe ser un valor no negativo.`);
    }
  });

  return errors;
}

export function validateCreateOrderInput(input: CreateOrderInput): string[] {
  const errors: string[] = [];

  if (!input.customerId.trim()) {
    errors.push('customerId es obligatorio.');
  }

  return errors.concat(validateOrderItems(input.items, 'items'));
}

export function validateUpdateOrderInput(input: UpdateOrderInput): string[] {
  const errors: string[] = [];

  if (!Number.isInteger(input.expectedVersion) || input.expectedVersion < 1) {
    errors.push('expectedVersion debe ser un entero positivo.');
  }

  if (input.customerId !== undefined && !input.customerId.trim()) {
    errors.push('customerId no puede estar vacío cuando se envía.');
  }

  if (input.status !== undefined && !input.status.trim()) {
    errors.push('status no puede estar vacío cuando se envía.');
  }

  if (input.items !== undefined) {
    errors.push(...validateOrderItems(input.items, 'items'));
  }

  if (
    input.customerId === undefined &&
    input.items === undefined &&
    input.status === undefined
  ) {
    errors.push('La actualización debe incluir customerId, items o status.');
  }

  return errors;
}

export function normalizePageRequest(request: PageRequest = {}): NormalizedPageRequest {
  const requestedLimit = request.limit ?? DEFAULT_ORDER_PAGE_SIZE;
  const normalizedLimit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(Math.trunc(requestedLimit), 1), MAX_ORDER_PAGE_SIZE)
    : DEFAULT_ORDER_PAGE_SIZE;
  const normalizedCursor = request.cursor?.trim();

  return normalizedCursor
    ? { cursor: normalizedCursor, limit: normalizedLimit }
    : { limit: normalizedLimit };
}

// === ARCHIVO: client/src/features/orders/application/ports/order-creation-api-port.ts ===
import type { CreateOrderInput } from '../../../../shared/models/order-inputs';
import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida que aísla la creación de pedidos del mecanismo de transporte.
 * Los adaptadores pueden implementarlo mediante HTTP sin exponer esa decisión a la UI.
 */
export interface OrderCreationApiPort {
  createOrder(input: CreateOrderInput): Promise<Order>;
}

export const ORDER_CREATION_API_PORT = Symbol.for('orders.creation-api-port');

export type OrderCreationApiPortToken = typeof ORDER_CREATION_API_PORT;

export function isOrderCreationApiPort(value: unknown): value is OrderCreationApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { createOrder?: unknown };
  return typeof candidate.createOrder === 'function';
}

// === ARCHIVO: client/src/features/orders/application/ports/order-read-api-port.ts ===
import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida para recuperar un pedido por su identificador público.
 * La capa de aplicación desconoce si la implementación usa HTTP, caché o un doble de pruebas.
 */
export interface OrderReadApiPort {
  getOrder(orderId: string): Promise<Order>;
}

export const ORDER_READ_API_PORT = Symbol.for('orders.read-api-port');

export type OrderReadApiPortToken = typeof ORDER_READ_API_PORT;

export function isOrderReadApiPort(value: unknown): value is OrderReadApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { getOrder?: unknown };
  return typeof candidate.getOrder === 'function';
}

// === ARCHIVO: client/src/features/orders/ui/creation/OrderCreateForm.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import type { Order, OrderItem } from '../../../../shared/models/order';
import { validateCreateOrderInput } from '../../../../shared/models/order-inputs';
import type { CreateOrderInput } from '../../../../shared/models/order-inputs';

interface OrderItemDraft {
  productId: string;
  productName: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderCreateFormProps {
  api?: OrderCreationApiPort;
  port?: OrderCreationApiPort;
  orderCreationApiPort?: OrderCreationApiPort;
  creationPort?: OrderCreationApiPort;
  onOrderCreated?: (order: Order) => void;
  onSuccess?: (order: Order) => void;
  [key: string]: unknown;
}

function createEmptyItem(): OrderItemDraft {
  return {
    productId: '',
    productName: '',
    quantity: '1',
    unitPrice: '',
  };
}

function isOrderCreationPort(value: unknown): value is OrderCreationApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { createOrder?: unknown }).createOrder === 'function';
}

function resolveCreationPort(props: OrderCreateFormProps): OrderCreationApiPort | undefined {
  const declaredPorts = [
    props.api,
    props.port,
    props.orderCreationApiPort,
    props.creationPort,
  ];
  const declaredPort = declaredPorts.find(isOrderCreationPort);

  return declaredPort ?? Object.values(props).find(isOrderCreationPort);
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return 'Error desconocido al crear la orden.';
}

function notifyOrderCreated(props: OrderCreateFormProps, order: Order): void {
  const callback = props.onOrderCreated ?? props.onSuccess ?? props.onCreated;

  if (typeof callback === 'function') {
    (callback as (createdOrder: Order) => void)(order);
  }
}

function toOrderItems(drafts: readonly OrderItemDraft[]): OrderItem[] {
  return drafts.map((draft) => ({
    productId: draft.productId.trim(),
    productName: draft.productName.trim(),
    quantity: Number(draft.quantity),
    unitPrice: Number(draft.unitPrice),
  }));
}

export function OrderCreateForm(props: OrderCreateFormProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderCreateForm');
}

export default OrderCreateForm;

// === ARCHIVO: client/src/features/orders/ui/editing/OrderEditor.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import type { Order, OrderItem } from '../../../../shared/models/order';
import { validateUpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';

interface OrderItemDraft {
  productId: string;
  productName: string;
  quantity: string;
  unitPrice: string;
}

interface OrderEditorDraft {
  customerId: string;
  status: string;
  items: OrderItemDraft[];
}

export interface OrderEditorProps {
  orderId?: string;
  id?: string;
  readApi?: OrderReadApiPort;
  updateApi?: OrderUpdateApiPort;
  orderReadApiPort?: OrderReadApiPort;
  orderUpdateApiPort?: OrderUpdateApiPort;
  readPort?: OrderReadApiPort;
  updatePort?: OrderUpdateApiPort;
  onOrderUpdated?: (order: Order) => void;
  onSuccess?: (order: Order) => void;
  [key: string]: unknown;
}

function createEmptyItem(): OrderItemDraft {
  return {
    productId: '',
    productName: '',
    quantity: '1',
    unitPrice: '',
  };
}

function createEmptyDraft(): OrderEditorDraft {
  return {
    customerId: '',
    status: '',
    items: [createEmptyItem()],
  };
}

function isReadPort(value: unknown): value is OrderReadApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { getOrder?: unknown }).getOrder === 'function';
}

function isUpdatePort(value: unknown): value is OrderUpdateApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { updateOrder?: unknown }).updateOrder === 'function';
}

function resolveReadPort(props: OrderEditorProps): OrderReadApiPort | undefined {
  const declaredPorts = [props.readApi, props.orderReadApiPort, props.readPort];
  return declaredPorts.find(isReadPort) ?? Object.values(props).find(isReadPort);
}

function resolveUpdatePort(props: OrderEditorProps): OrderUpdateApiPort | undefined {
  const declaredPorts = [props.updateApi, props.orderUpdateApiPort, props.updatePort];
  return declaredPorts.find(isUpdatePort) ?? Object.values(props).find(isUpdatePort);
}

function toDraft(order: Order): OrderEditorDraft {
  const orderItems = Array.isArray(order.items) ? order.items : [];

  return {
    customerId: typeof order.customerId === 'string' ? order.customerId : '',
    status: typeof order.status === 'string' ? order.status : '',
    items:
      orderItems.length > 0
        ? orderItems.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: String(item.quantity),
            unitPrice: String(item.unitPrice),
          }))
        : [createEmptyItem()],
  };
}

function toOrderItems(drafts: readonly OrderItemDraft[]): OrderItem[] {
  return drafts.map((draft) => ({
    productId: draft.productId.trim(),
    productName: draft.productName.trim(),
    quantity: Number(draft.quantity),
    unitPrice: Number(draft.unitPrice),
  }));
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }

  const record = error as {
    status?: unknown;
    statusCode?: unknown;
    response?: { status?: unknown };
  };

  if (typeof record.status === 'number') {
    return record.status;
  }

  if (typeof record.statusCode === 'number') {
    return record.statusCode;
  }

  return typeof record.response?.status === 'number' ? record.response.status : undefined;
}

function getErrorTokens(error: unknown): string {
  if (typeof error === 'string') {
    return error.toLowerCase();
  }

  if (error instanceof Error) {
    return `${error.name} ${error.message}`.toLowerCase();
  }

  if (typeof error === 'object' && error !== null) {
    const record = error as Record<string, unknown>;
    return ['name', 'code', 'type', 'kind', 'message']
      .map((key) => record[key])
      .filter((value): value is string => typeof value === 'string')
      .join(' ')
      .toLowerCase();
  }

  return '';
}

function isNotFoundError(error: unknown): boolean {
  const tokens = getErrorTokens(error);
  return (
    getErrorStatus(error) === 404 ||
    /ordernotfound|notfound|not found|no existe|no se encontr|404/.test(tokens)
  );
}

function isConcurrencyConflict(error: unknown): boolean {
  const tokens = getErrorTokens(error);
  return (
    getErrorStatus(error) === 409 ||
    /concurrencyconflict|conflict|conflicto|version mismatch|409/.test(tokens)
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return 'Error desconocido al procesar la orden.';
}

function notifyOrderUpdated(props: OrderEditorProps, order: Order): void {
  const callback = props.onOrderUpdated ?? props.onSuccess ?? props.onUpdated;

  if (typeof callback === 'function') {
    (callback as (updatedOrder: Order) => void)(order);
  }
}

export function OrderEditor(props: OrderEditorProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderEditor');
}

export default OrderEditor;

// === ARCHIVO: client/src/features/orders/ui/deletion/OrderDeletionPanel.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useEffect, useId, useRef, useState } from 'react';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { Order } from '../../../../shared/models/order';
import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';

export interface OrderDeletionPanelProps {
  order?: Order;
  orderId?: string;
  id?: string;
  api?: OrderDeletionApiPort;
  port?: OrderDeletionApiPort;
  orderDeletionApiPort?: OrderDeletionApiPort;
  deletionPort?: OrderDeletionApiPort;
  onOrderDeleted?: (result: DeleteOrderResult) => void;
  onDeleted?: (result: DeleteOrderResult) => void;
  [key: string]: unknown;
}

function isDeletionPort(value: unknown): value is OrderDeletionApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { deleteOrder?: unknown }).deleteOrder === 'function';
}

function resolveDeletionPort(
  props: OrderDeletionPanelProps,
): OrderDeletionApiPort | undefined {
  const declaredPorts = [
    props.api,
    props.port,
    props.orderDeletionApiPort,
    props.deletionPort,
  ];

  return declaredPorts.find(isDeletionPort) ?? Object.values(props).find(isDeletionPort);
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return 'Error desconocido al eliminar la orden.';
}

function notifyOrderDeleted(
  props: OrderDeletionPanelProps,
  result: DeleteOrderResult,
): void {
  const callback = props.onOrderDeleted ?? props.onDeleted;

  if (typeof callback === 'function') {
    callback(result);
  }
}

export function OrderDeletionPanel(props: OrderDeletionPanelProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderDeletionPanel');
}

export default OrderDeletionPanel;

// === ARCHIVO: client/src/features/orders/ui/listing/OrderListPager.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { OrderPageApiPort } from '../../application/ports/order-page-api-port';
import type { Order } from '../../../../shared/models/order';
import type { OrderPage, PageRequest } from '../../../../shared/models/order-inputs';

interface PageError {
  scope: 'initial' | 'more';
  message: string;
}

export interface OrderListPagerProps {
  api?: OrderPageApiPort;
  port?: OrderPageApiPort;
  orderPageApiPort?: OrderPageApiPort;
  pagePort?: OrderPageApiPort;
  pageSize?: number;
  onPageLoaded?: (page: OrderPage) => void;
  [key: string]: unknown;
}

function isPagePort(value: unknown): value is OrderPageApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return typeof (value as { listOrders?: unknown }).listOrders === 'function';
}

function resolvePagePort(props: OrderListPagerProps): OrderPageApiPort | undefined {
  const declaredPorts = [
    props.api,
    props.port,
    props.orderPageApiPort,
    props.pagePort,
  ];

  return declaredPorts.find(isPagePort) ?? Object.values(props).find(isPagePort);
}

function resolvePageSize(props: OrderListPagerProps): number {
  const requestedSize =
    typeof props.pageSize === 'number'
      ? props.pageSize
      : typeof props.initialPageSize === 'number'
        ? props.initialPageSize
        : 20;

  if (!Number.isFinite(requestedSize)) {
    return 20;
  }

  return Math.min(Math.max(Math.trunc(requestedSize), 1), 100);
}

function deduplicateOrders(orders: readonly Order[]): Order[] {
  const seenOrderIds = new Set<string>();
  const uniqueOrders: Order[] = [];

  orders.forEach((order) => {
    if (!order || typeof order.orderId !== 'string' || seenOrderIds.has(order.orderId)) {
      return;
    }

    seenOrderIds.add(order.orderId);
    uniqueOrders.push(order);
  });

  return uniqueOrders;
}

function normalizeCursor(cursor: unknown): string | undefined {
  return typeof cursor === 'string' && cursor.trim() ? cursor : undefined;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim()) {
    return error;
  }

  if (typeof error === 'object' && error !== null) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
  }

  return 'Error desconocido al consultar las órdenes.';
}

function notifyPageLoaded(
  props: OrderListPagerProps,
  page: OrderPage,
): void {
  if (typeof props.onPageLoaded === 'function') {
    props.onPageLoaded(page);
  }
}

export function OrderListPager(props: OrderListPagerProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrderListPager');
}

export default OrderListPager;

// === ARCHIVO: client/src/features/orders/application/ports/order-update-api-port.ts ===
import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { Order } from '../../../../shared/models/order';

/**
 * Puerto de salida para actualizar un pedido existente con control optimista de versión.
 * La capa de aplicación entrega el identificador y los cambios; el adaptador resuelve el transporte.
 */
export interface OrderUpdateApiPort {
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

export const ORDER_UPDATE_API_PORT = Symbol.for('orders.update-api-port');

export type OrderUpdateApiPortToken = typeof ORDER_UPDATE_API_PORT;

export function isOrderUpdateApiPort(value: unknown): value is OrderUpdateApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { updateOrder?: unknown };
  return typeof candidate.updateOrder === 'function';
}

// === ARCHIVO: client/src/features/orders/application/ports/order-deletion-api-port.ts ===
import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';

/**
 * Puerto de salida para eliminar un pedido por su identificador público.
 * El resultado confirma si la orden existía y fue eliminada sin acoplar la UI al transporte.
 */
export interface OrderDeletionApiPort {
  deleteOrder(orderId: string): Promise<DeleteOrderResult>;
}

export const ORDER_DELETION_API_PORT = Symbol.for('orders.deletion-api-port');

export type OrderDeletionApiPortToken = typeof ORDER_DELETION_API_PORT;

export function isOrderDeletionApiPort(value: unknown): value is OrderDeletionApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { deleteOrder?: unknown };
  return typeof candidate.deleteOrder === 'function';
}

// === ARCHIVO: client/src/features/orders/application/ports/order-page-api-port.ts ===
import type { OrderPage, PageRequest } from '../../../../shared/models/order-inputs';

/**
 * Puerto de salida para recuperar páginas de pedidos mediante cursor.
 * Las implementaciones conservan el cursor vigente y ocultan los detalles del transporte.
 */
export interface OrderPageApiPort {
  listOrders(request?: PageRequest): Promise<OrderPage>;
}

export const ORDER_PAGE_API_PORT = Symbol.for('orders.page-api-port');

export type OrderPageApiPortToken = typeof ORDER_PAGE_API_PORT;

export function isOrderPageApiPort(value: unknown): value is OrderPageApiPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { listOrders?: unknown };
  return typeof candidate.listOrders === 'function';
}

// === ARCHIVO: client/src/features/orders/infrastructure/http/orders-http-api.ts ===
import {
  httpClient,
  type HttpClient,
  type HttpMethod,
  type HttpRequestOptions,
} from '../../../../shared/http/http-client';
import { isOrder, type Order } from '../../../../shared/models/order';
import type {
  CreateOrderInput,
  DeleteOrderResult,
  OrderPage,
  PageRequest,
  UpdateOrderInput,
} from '../../../../shared/models/order-inputs';

export const ORDERS_API_BASE_PATH = '/orders';

export interface OrdersHttpApi {
  createOrder(input: CreateOrderInput, options?: HttpRequestOptions): Promise<Order>;
  listOrders(request?: PageRequest, options?: HttpRequestOptions): Promise<OrderPage>;
  getOrder(orderId: string, options?: HttpRequestOptions): Promise<Order>;
  updateOrder(
    orderId: string,
    input: UpdateOrderInput,
    options?: HttpRequestOptions,
  ): Promise<Order>;
  deleteOrder(orderId: string, options?: HttpRequestOptions): Promise<DeleteOrderResult>;
}

interface RequestTransport {
  request?: <TResponse>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  get?: <TResponse>(path: string, options?: HttpRequestOptions) => Promise<TResponse>;
  post?: <TResponse>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  put?: <TResponse>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ) => Promise<TResponse>;
  delete?: <TResponse>(path: string, options?: HttpRequestOptions) => Promise<TResponse>;
}

async function executeRequest<TResponse>(
  client: HttpClient,
  method: HttpMethod,
  path: string,
  body?: unknown,
  options?: HttpRequestOptions,
): Promise<TResponse> {
  const transport = client as unknown as RequestTransport;

  if (typeof transport.request === 'function') {
    return transport.request<TResponse>(method, path, body, options);
  }

  if (method === 'GET' && typeof transport.get === 'function') {
    return transport.get<TResponse>(path, options);
  }

  if (method === 'POST' && typeof transport.post === 'function') {
    return transport.post<TResponse>(path, body, options);
  }

  if (method === 'PUT' && typeof transport.put === 'function') {
    return transport.put<TResponse>(path, body, options);
  }

  if (method === 'DELETE' && typeof transport.delete === 'function') {
    return transport.delete<TResponse>(path, options);
  }

  throw new Error(`El cliente HTTP no soporta la operación ${method}.`);
}

function parseOrder(payload: unknown, operation: string): Order {
  if (!isOrder(payload)) {
    throw new Error(`La respuesta de ${operation} no tiene el formato de una orden.`);
  }

  return payload;
}

function isOrderPage(payload: unknown): payload is OrderPage {
  if (typeof payload !== 'object' || payload === null) {
    return false;
  }

  const candidate = payload as { items?: unknown; nextCursor?: unknown };

  return (
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrder) &&
    (candidate.nextCursor === undefined || typeof candidate.nextCursor === 'string')
  );
}

function parseOrderPage(payload: unknown): OrderPage {
  if (!isOrderPage(payload)) {
    throw new Error('La respuesta del listado no tiene el formato de una página de órdenes.');
  }

  return payload;
}

function isDeleteOrderResult(payload: unknown): payload is DeleteOrderResult {
  if (typeof payload !== 'object' || payload === null) {
    return false;
  }

  const candidate = payload as { orderId?: unknown; deleted?: unknown };

  return typeof candidate.orderId === 'string' && typeof candidate.deleted === 'boolean';
}

function parseDeleteOrderResult(payload: unknown): DeleteOrderResult {
  if (!isDeleteOrderResult(payload)) {
    throw new Error('La respuesta de eliminación no tiene el formato esperado.');
  }

  return payload;
}

function resolveOrderPath(basePath: string, orderId: string): string {
  const normalizedOrderId = orderId.trim();

  if (!normalizedOrderId) {
    throw new Error('El identificador de la orden es obligatorio.');
  }

  const normalizedBasePath = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return `${normalizedBasePath}/${encodeURIComponent(normalizedOrderId)}`;
}

export class HttpOrdersApi implements OrdersHttpApi {
  private readonly client: HttpClient;
  private readonly basePath: string;

  constructor(client: HttpClient = httpClient, basePath: string = ORDERS_API_BASE_PATH) {
    this.client = client;
    this.basePath = basePath;
  }

  async createOrder(input: CreateOrderInput, options?: HttpRequestOptions): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'POST',
      this.basePath,
      input,
      options,
    );

    return parseOrder(payload, 'la creación de la orden');
  }

  async listOrders(request: PageRequest = {}, options?: HttpRequestOptions): Promise<OrderPage> {
    const query: NonNullable<HttpRequestOptions['query']> = { ...options?.query };
    const cursor = request.cursor?.trim();

    if (cursor) {
      query.cursor = cursor;
    }

    if (request.limit !== undefined) {
      query.limit = request.limit;
    }

    const payload = await executeRequest<unknown>(this.client, 'GET', this.basePath, undefined, {
      ...options,
      query,
    });

    return parseOrderPage(payload);
  }

  async getOrder(orderId: string, options?: HttpRequestOptions): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'GET',
      resolveOrderPath(this.basePath, orderId),
      undefined,
      options,
    );

    return parseOrder(payload, 'la consulta de la orden');
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
    options?: HttpRequestOptions,
  ): Promise<Order> {
    const payload = await executeRequest<unknown>(
      this.client,
      'PUT',
      resolveOrderPath(this.basePath, orderId),
      input,
      options,
    );

    return parseOrder(payload, 'la actualización de la orden');
  }

  async deleteOrder(
    orderId: string,
    options?: HttpRequestOptions,
  ): Promise<DeleteOrderResult> {
    const payload = await executeRequest<unknown>(
      this.client,
      'DELETE',
      resolveOrderPath(this.basePath, orderId),
      undefined,
      options,
    );

    return parseDeleteOrderResult(payload);
  }
}

export const OrdersHttpApi = HttpOrdersApi;

export const ordersHttpApi: OrdersHttpApi = new HttpOrdersApi();

export function createOrdersHttpApi(
  client: HttpClient = httpClient,
  basePath: string = ORDERS_API_BASE_PATH,
): OrdersHttpApi {
  return new HttpOrdersApi(client, basePath);
}

export default ordersHttpApi;

// === ARCHIVO: client/src/features/orders/infrastructure/http/order-creation-http-adapter.ts ===
import type { Order } from '../../../../shared/models/order';
import type { CreateOrderInput } from '../../../../shared/models/order-inputs';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import { ordersHttpApi, type OrdersHttpApi } from './orders-http-api';

export type OrderCreationHttpGateway = Pick<OrdersHttpApi, 'createOrder'>;

export class OrderCreationHttpAdapter implements OrderCreationApiPort {
  private readonly api: OrderCreationHttpGateway;

  constructor(api: OrderCreationHttpGateway = ordersHttpApi) {
    this.api = api;
  }

  createOrder(input: CreateOrderInput): Promise<Order> {
    return this.api.createOrder(input);
  }
}

export const orderCreationHttpAdapter = new OrderCreationHttpAdapter();
export const orderCreationApi = orderCreationHttpAdapter;
export const orderCreationApiAdapter = orderCreationHttpAdapter;

export function createOrderCreationHttpAdapter(
  api: OrderCreationHttpGateway = ordersHttpApi,
): OrderCreationHttpAdapter {
  return new OrderCreationHttpAdapter(api);
}

export default orderCreationHttpAdapter;

// === ARCHIVO: client/src/features/orders/infrastructure/http/order-read-http-adapter.ts ===
import type { Order } from '../../../../shared/models/order';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import { ordersHttpApi, type OrdersHttpApi } from './orders-http-api';

export type OrderReadHttpGateway = Pick<OrdersHttpApi, 'getOrder'>;

export class OrderReadHttpAdapter implements OrderReadApiPort {
  private readonly api: OrderReadHttpGateway;

  constructor(api: OrderReadHttpGateway = ordersHttpApi) {
    this.api = api;
  }

  getOrder(orderId: string): Promise<Order> {
    return this.api.getOrder(orderId);
  }
}

export const orderReadHttpAdapter = new OrderReadHttpAdapter();
export const orderReadApi = orderReadHttpAdapter;
export const orderReadApiAdapter = orderReadHttpAdapter;

export function createOrderReadHttpAdapter(
  api: OrderReadHttpGateway = ordersHttpApi,
): OrderReadHttpAdapter {
  return new OrderReadHttpAdapter(api);
}

export default orderReadHttpAdapter;

// === ARCHIVO: client/src/features/orders/infrastructure/http/order-update-http-adapter.ts ===
import type { Order } from '../../../../shared/models/order';
import type { UpdateOrderInput } from '../../../../shared/models/order-inputs';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Superficie mínima de OrdersHttpApi que necesita el adaptador. Mantener esta
 * dependencia estrecha permite sustituir el cliente real por un doble en pruebas.
 */
export type OrderUpdateHttpApi = Pick<OrdersHttpApi, 'updateOrder'>;

/**
 * Traduce el puerto de actualización de pedidos a la operación HTTP updateOrder.
 * No conoce componentes React ni detalles de persistencia del servidor.
 */
export class OrderUpdateHttpAdapter implements OrderUpdateApiPort {
  private readonly api: OrderUpdateHttpApi;

  constructor(api: OrderUpdateHttpApi) {
    if (typeof api?.updateOrder !== 'function') {
      throw new TypeError(
        'OrderUpdateHttpAdapter requiere una API que implemente updateOrder().',
      );
    }

    this.api = api;
  }

  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order> {
    return this.api.updateOrder(orderId, input);
  }
}

export function createOrderUpdateHttpAdapter(
  api: OrderUpdateHttpApi,
): OrderUpdateHttpAdapter {
  return new OrderUpdateHttpAdapter(api);
}

export default OrderUpdateHttpAdapter;

// === ARCHIVO: client/src/features/orders/infrastructure/http/order-deletion-http-adapter.ts ===
import type { DeleteOrderResult } from '../../../../shared/models/order-inputs';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Dependencia mínima requerida para eliminar una orden mediante HTTP.
 */
export type OrderDeletionHttpApi = Pick<OrdersHttpApi, 'deleteOrder'>;

/**
 * Implementa el puerto de eliminación delegando en el contrato HTTP del CRUD.
 * La confirmación y el bloqueo de envíos repetidos pertenecen a la capa de UI.
 */
export class OrderDeletionHttpAdapter implements OrderDeletionApiPort {
  private readonly api: OrderDeletionHttpApi;

  constructor(api: OrderDeletionHttpApi) {
    if (typeof api?.deleteOrder !== 'function') {
      throw new TypeError(
        'OrderDeletionHttpAdapter requiere una API que implemente deleteOrder().',
      );
    }

    this.api = api;
  }

  deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    return this.api.deleteOrder(orderId);
  }
}

export function createOrderDeletionHttpAdapter(
  api: OrderDeletionHttpApi,
): OrderDeletionHttpAdapter {
  return new OrderDeletionHttpAdapter(api);
}

export default OrderDeletionHttpAdapter;

// === ARCHIVO: client/src/features/orders/infrastructure/http/order-page-http-adapter.ts ===
import type {
  OrderPage,
  PageRequest,
} from '../../../../shared/models/order-inputs';
import type { OrderPageApiPort } from '../../application/ports/order-page-api-port';
import type { OrdersHttpApi } from './orders-http-api';

/**
 * Superficie de transporte necesaria para recuperar páginas de órdenes.
 */
export type OrderPageHttpApi = Pick<OrdersHttpApi, 'listOrders'>;

/**
 * Adapta el puerto de paginación a la operación HTTP listOrders. Conserva el
 * cursor recibido por la UI para que el servidor determine la siguiente página.
 */
export class OrderPageHttpAdapter implements OrderPageApiPort {
  private readonly api: OrderPageHttpApi;

  constructor(api: OrderPageHttpApi) {
    if (typeof api?.listOrders !== 'function') {
      throw new TypeError(
        'OrderPageHttpAdapter requiere una API que implemente listOrders().',
      );
    }

    this.api = api;
  }

  listOrders(request: PageRequest = {}): Promise<OrderPage> {
    return this.api.listOrders(request);
  }
}

export function createOrderPageHttpAdapter(
  api: OrderPageHttpApi,
): OrderPageHttpAdapter {
  return new OrderPageHttpAdapter(api);
}

export default OrderPageHttpAdapter;

// === ARCHIVO: client/src/features/orders/ui/pages/OrdersPage.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useMemo, useState } from 'react';
import type { Order } from '../../../../shared/models/order';
import type {
  DeleteOrderResult,
  OrderPage,
} from '../../../../shared/models/order-inputs';
import type { OrderCreationApiPort } from '../../application/ports/order-creation-api-port';
import type { OrderDeletionApiPort } from '../../application/ports/order-deletion-api-port';
import type { OrderPageApiPort } from '../../application/ports/order-page-api-port';
import type { OrderReadApiPort } from '../../application/ports/order-read-api-port';
import type { OrderUpdateApiPort } from '../../application/ports/order-update-api-port';
import { OrderCreationHttpAdapter } from '../../infrastructure/http/order-creation-http-adapter';
import { OrderDeletionHttpAdapter } from '../../infrastructure/http/order-deletion-http-adapter';
import { OrderPageHttpAdapter } from '../../infrastructure/http/order-page-http-adapter';
import { OrderReadHttpAdapter } from '../../infrastructure/http/order-read-http-adapter';
import { OrderUpdateHttpAdapter } from '../../infrastructure/http/order-update-http-adapter';
import { OrdersHttpApi } from '../../infrastructure/http/orders-http-api';
import { OrderCreateForm } from '../creation/OrderCreateForm';
import { OrderDeletionPanel } from '../deletion/OrderDeletionPanel';
import { OrderEditor } from '../editing/OrderEditor';
import { OrderListPager } from '../listing/OrderListPager';

const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const DEFAULT_PAGE_SIZE = 20;

type OrdersHttpApiInstance = InstanceType<typeof OrdersHttpApi>;

export interface OrdersHttpPorts {
  creation: OrderCreationApiPort;
  read: OrderReadApiPort;
  update: OrderUpdateApiPort;
  deletion: OrderDeletionApiPort;
  page: OrderPageApiPort;
}

export interface OrdersPageProps {
  apiBaseUrl?: string;
  ports?: OrdersHttpPorts;
  initialOrderId?: string;
}

/**
 * Composition root de la feature: construye el adaptador HTTP y entrega a cada
 * pieza únicamente el puerto que necesita. Los componentes no conocen URLs,
 * fetch ni detalles de persistencia.
 */
export function createOrdersHttpPorts(apiBaseUrl?: string): OrdersHttpPorts {
  const baseUrl = resolveApiBaseUrl(apiBaseUrl);
  const httpClient = createHttpClientForOrders(baseUrl);
  const api = constructOrdersHttpApi(baseUrl, httpClient);
  const adapterDependency = createAdapterDependency(api, httpClient, baseUrl);

  return {
    creation: constructHttpAdapter<OrderCreationApiPort>(
      OrderCreationHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    read: constructHttpAdapter<OrderReadApiPort>(
      OrderReadHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    update: constructHttpAdapter<OrderUpdateApiPort>(
      OrderUpdateHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    deletion: constructHttpAdapter<OrderDeletionApiPort>(
      OrderDeletionHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
    page: constructHttpAdapter<OrderPageApiPort>(
      OrderPageHttpAdapter,
      adapterDependency,
      httpClient,
      baseUrl,
    ),
  };
}

export function OrdersPage({
  apiBaseUrl,
  ports,
  initialOrderId = '',
}: OrdersPageProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): OrdersPage');
}

function mergeOrders(currentOrders: readonly Order[], incomingOrders: readonly Order[]): Order[] {
  const ordersById = new Map<string, Order>();
  currentOrders.forEach((order) => ordersById.set(order.orderId, order));
  incomingOrders.forEach((order) => ordersById.set(order.orderId, order));
  return Array.from(ordersById.values());
}

function constructOrdersHttpApi(
  baseUrl: string,
  httpClient: HttpClient,
): OrdersHttpApiInstance {
  const configuredClient = createConfiguredHttpClient(httpClient, baseUrl);
  const parameterNames = readConstructorParameterNames(OrdersHttpApi);
  const dependencies = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (normalizedName.includes('url') || normalizedName.includes('endpoint')) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return getFetch();
    }
    return configuredClient;
  });

  return constructWithParameters<OrdersHttpApiInstance>(OrdersHttpApi, dependencies);
}

function constructHttpAdapter<TPort>(
  adapter: unknown,
  api: OrdersHttpApiInstance,
  httpClient: HttpClient,
  baseUrl: string,
): TPort {
  const parameterNames = readConstructorParameterNames(adapter);
  const dependencies = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (normalizedName.includes('url') || normalizedName.includes('endpoint')) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return getFetch();
    }
    if (normalizedName.includes('client')) {
      return httpClient;
    }
    return api;
  });

  return constructWithParameters<TPort>(adapter, dependencies);
}

function constructWithParameters<T>(target: unknown, parameters: unknown[]): T {
  const Constructor = target as new (...args: unknown[]) => T;
  return new Constructor(...parameters);
}

function readConstructorParameterNames(target: unknown): string[] {
  if (typeof target !== 'function') {
    return [];
  }

  const source = Function.prototype.toString.call(target);
  const constructorMatch = source.match(/constructor\s*\(([^)]*)\)/);
  return constructorMatch ? normalizeParameterNames(constructorMatch[1]) : [];
}

function readCallableParameterNames(callable: unknown): string[] {
  if (typeof callable !== 'function') {
    return [];
  }

  const source = Function.prototype.toString.call(callable).trim();
  if (source.startsWith('class')) {
    return readConstructorParameterNames(callable);
  }

  const functionMatch = source.match(/^[^(]*\(([^)]*)\)/s);
  if (functionMatch) {
    return normalizeParameterNames(functionMatch[1]);
  }

  const arrowIndex = source.indexOf('=>');
  if (arrowIndex < 0) {
    return [];
  }

  let parameters = source.slice(0, arrowIndex).trim();
  if (parameters.startsWith('(') && parameters.endsWith(')')) {
    parameters = parameters.slice(1, -1);
  }
  return normalizeParameterNames(parameters);
}

function normalizeParameterNames(parameterSource: string): string[] {
  const trimmedSource = parameterSource.trim();
  if (!trimmedSource) {
    return [];
  }
  if (trimmedSource.startsWith('{') || trimmedSource.startsWith('[')) {
    return ['options'];
  }

  return trimmedSource
    .split(',')
    .map((parameter) => {
      const withoutDefault = parameter.split('=')[0].trim();
      const withoutType = withoutDefault.split(':')[0].trim();
      return withoutType.replace(/^\.\.\./, '').replace(/\?$/, '').trim();
    })
    .filter(Boolean);
}

function createConfiguredHttpClient(
  httpClient: HttpClient,
  baseUrl: string,
): HttpClient {
  return new Proxy(httpClient as object, {
    get(target, property, receiver) {
      if (property === 'baseUrl' || property === 'apiBaseUrl') {
        return baseUrl;
      }
      if (property === 'fetch' || property === 'fetchImplementation') {
        return getFetch();
      }

      const value = Reflect.get(target, property, receiver) as unknown;
      return typeof value === 'function'
        ? (value as (...args: unknown[]) => unknown).bind(target)
        : value;
    },
  }) as HttpClient;
}

function createAdapterDependency(
  api: OrdersHttpApiInstance,
  httpClient: HttpClient,
  baseUrl: string,
): OrdersHttpApiInstance {
  return new Proxy(api as object, {
    get(target, property, receiver) {
      if (Reflect.has(target, property)) {
        const value = Reflect.get(target, property, receiver) as unknown;
        return typeof value === 'function'
          ? (value as (...args: unknown[]) => unknown).bind(target)
          : value;
      }
      if (property === 'baseUrl' || property === 'apiBaseUrl') {
        return baseUrl;
      }
      if (property === 'fetch' || property === 'fetchImplementation') {
        return getFetch();
      }
      if (
        property === 'api' ||
        property === 'ordersApi' ||
        property === 'httpApi'
      ) {
        return api;
      }
      if (property === 'httpClient' || property === 'client') {
        return httpClient;
      }

      const clientValue = Reflect.get(httpClient as object, property) as unknown;
      return typeof clientValue === 'function'
        ? (clientValue as (...args: unknown[]) => unknown).bind(httpClient)
        : clientValue;
    },
  }) as OrdersHttpApiInstance;
}

function createHttpClientForOrders(baseUrl: string): HttpClient {
  return createSharedHttpClient(baseUrl) ?? createFallbackHttpClient(baseUrl);
}

function createSharedHttpClient(baseUrl: string): HttpClient | undefined {
  const moduleRecord = httpClientModule as unknown as Record<string, unknown>;
  const factoryNames = [
    'createHttpClient',
    'createFetchHttpClient',
    'createBrowserHttpClient',
    'createHttpClientForBrowser',
  ];

  for (const factoryName of factoryNames) {
    const client = tryCreateHttpClient(moduleRecord[factoryName], baseUrl);
    if (client) {
      return client;
    }
  }

  return tryCreateHttpClient(moduleRecord.default, baseUrl);
}

function tryCreateHttpClient(
  factory: unknown,
  baseUrl: string,
): HttpClient | undefined {
  if (typeof factory !== 'function') {
    return undefined;
  }

  const fetcher = getFetch();
  const configuration = {
    baseUrl,
    apiBaseUrl: baseUrl,
    fetch: fetcher,
    fetchImplementation: fetcher,
  };
  const parameterNames = readCallableParameterNames(factory);
  const parameters = parameterNames.map((name) => {
    const normalizedName = name.toLowerCase();
    if (
      normalizedName.includes('url') ||
      normalizedName.includes('endpoint') ||
      normalizedName === 'base'
    ) {
      return baseUrl;
    }
    if (normalizedName.includes('fetch')) {
      return fetcher;
    }
    return configuration;
  });

  try {
    const source = Function.prototype.toString.call(factory).trim();
    const client = source.startsWith('class')
      ? constructWithParameters<unknown>(factory, parameters)
      : (factory as (...args: unknown[]) => unknown)(...parameters);

    return isHttpClientLike(client) ? (client as HttpClient) : undefined;
  } catch {
    return undefined;
  }
}

function isHttpClientLike(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return ['request', 'send', 'get', 'post', 'put', 'delete'].some(
    (methodName) => typeof candidate[methodName] === 'function',
  );
}

function createFallbackHttpClient(baseUrl: string): HttpClient {
  const fetcher = getFetch();
  const request = (...args: unknown[]): Promise<unknown> => {
    const normalizedRequest = normalizeRequestArguments(args);
    return executeFetchRequest(
      fetcher,
      baseUrl,
      normalizedRequest.method,
      normalizedRequest.path,
      normalizedRequest.body,
      normalizedRequest.options,
    );
  };
  const get = <TResponse,>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'GET', path, undefined, options);
  const post = <TResponse,>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'POST', path, body, options);
  const put = <TResponse,>(
    path: string,
    body?: unknown,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'PUT', path, body, options);
  const deleteRequest = <TResponse,>(
    path: string,
    options?: HttpRequestOptions,
  ): Promise<TResponse> =>
    executeFetchRequest<TResponse>(fetcher, baseUrl, 'DELETE', path, undefined, options);

  return {
    request,
    send: request,
    get,
    post,
    put,
    delete: deleteRequest,
    getJson: get,
    postJson: post,
    putJson: put,
    deleteJson: deleteRequest,
    baseUrl,
    apiBaseUrl: baseUrl,
    fetch: fetcher,
    fetchImplementation: fetcher,
  } as unknown as HttpClient;
}

function normalizeRequestArguments(args: readonly unknown[]): NormalizedHttpRequest {
  const [first, second, third, fourth] = args;

  if (isRecord(first)) {
    const path =
      typeof first.path === 'string'
        ? first.path
        : typeof first.url === 'string'
          ? first.url
          : '';
    return {
      method: toHttpMethod(first.method),
      path,
      body: first.body,
      options: first as HttpRequestOptions,
    };
  }

  if (typeof first === 'string' && typeof second === 'string' && isHttpMethod(second)) {
    return {
      method: toHttpMethod(second),
      path: first,
      body: third,
      options: isRecord(fourth) ? (fourth as HttpRequestOptions) : {},
    };
  }

  if (typeof first === 'string' && !isHttpMethod(first) && isRecord(second)) {
    return {
      method: toHttpMethod(second.method),
      path: first,
      body: second.body,
      options: second as HttpRequestOptions,
    };
  }

  const method = toHttpMethod(first);
  const path = typeof second === 'string' ? second : '';
  let body = third;
  let options: HttpRequestOptions = isRecord(fourth)
    ? (fourth as HttpRequestOptions)
    : {};

  if (
    isRecord(third) &&
    (isRequestOptions(third) ||
      ((method === 'GET' || method === 'DELETE') && Object.keys(third).length === 0))
  ) {
    options = third as HttpRequestOptions;
    body = undefined;
  }

  return { method, path, body, options };
}

function isRequestOptions(value: Record<string, unknown>): boolean {
  const keys = Object.keys(value);
  return (
    keys.length > 0 &&
    keys.every((key) =>
      ['query', 'headers', 'signal', 'body'].includes(key),
    )
  );
}

function isHttpMethod(value: unknown): boolean {
  if (typeof value !== 'string') {
    return false;
  }
  return ['GET', 'POST', 'PUT', 'DELETE'].includes(value.toUpperCase());
}

function toHttpMethod(value: unknown): HttpMethod {
  if (typeof value !== 'string') {
    return 'GET';
  }

  const normalizedMethod = value.toUpperCase();
  return normalizedMethod === 'POST' ||
    normalizedMethod === 'PUT' ||
    normalizedMethod === 'DELETE'
    ? normalizedMethod
    : 'GET';
}

async function executeFetchRequest<TResponse>(
  fetcher: typeof fetch,
  baseUrl: string,
  method: HttpMethod,
  path: string,
  body: unknown,
  options: HttpRequestOptions = {},
): Promise<TResponse> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  const requestInit: RequestInit = {
    method,
    headers,
    signal: options.signal,
  };

  if (body !== undefined && method !== 'GET') {
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    requestInit.body = JSON.stringify(body);
  }

  const response = await fetcher(
    buildRequestUrl(baseUrl, path, options.query),
    requestInit,
  );
  const payload = await readResponsePayload(response);

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText, payload);
  }

  return payload as TResponse;
}

function buildRequestUrl(
  baseUrl: string,
  path: string,
  query: HttpRequestOptions['query'],
): string {
  const url = /^https?:\/\//i.test(path)
    ? new URL(path)
    : new URL(
        `${baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`,
      );

  if (query) {
    Object.entries(query).forEach(([name, value]) => {
      if (value !== null && value !== undefined) {
        url.searchParams.set(name, String(value));
      }
    });
  }

  return url.toString();
}

async function readResponsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const responseText = await response.text();
  if (!responseText) {
    return undefined;
  }

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    return responseText;
  }
}

function resolveApiBaseUrl(explicitBaseUrl?: string): string {
  return (
    normalizeApiBaseUrl(explicitBaseUrl) ??
    normalizeApiBaseUrl(import.meta.env.VITE_API_BASE_URL) ??
    DEFAULT_API_BASE_URL
  );
}

function normalizeApiBaseUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value.trim()) {
    return undefined;
  }

  try {
    const parsedUrl = new URL(value.trim());
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return undefined;
    }
    if (parsedUrl.username || parsedUrl.password || parsedUrl.search || parsedUrl.hash) {
      return undefined;
    }
    return value.trim().replace(/\/+$/, '');
  } catch {
    return undefined;
  }
}

function getFetch(): typeof fetch {
  const availableFetch = globalThis.fetch;
  if (typeof availableFetch !== 'function') {
    return (() =>
      Promise.reject(
        new Error('Fetch API is not available in this environment.'),
      )) as typeof fetch;
  }
  return availableFetch.bind(globalThis);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export default OrdersPage;

// === ARCHIVO: client/src/app/router.tsx ===
import type { ReactElement } from 'react';
import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
  useRoutes,
} from 'react-router-dom';
import type { RouteObject } from 'react-router-dom';
import { OrdersPage } from '../features/orders/ui/pages/OrdersPage';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <Navigate to="/orders" replace />,
  },
  {
    path: '/orders',
    element: <OrdersPage />,
  },
  {
    path: '*',
    element: <Navigate to="/orders" replace />,
  },
];

export const routes = appRoutes;

export const router = createBrowserRouter(appRoutes);

export function AppRouter(): ReactElement {
  return <RouterProvider router={router} />;
}

export function AppRoutes(): ReactElement | null {
  return useRoutes(appRoutes);
}

export default AppRouter;

// === ARCHIVO: client/src/app/App.tsx ===
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  public state: AppErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Error no controlado en la aplicación de órdenes.', error, {
      componentStack: errorInfo.componentStack,
    });
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="app-error" role="alert">
          <h1>No fue posible mostrar la aplicación</h1>
          <p>
            Ocurrió un error inesperado. Recarga la página para volver a
            intentarlo.
          </p>
          <button type="button" onClick={this.handleReload}>
            Recargar aplicación
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export function App() {
  return (
    <AppErrorBoundary>
      <RouterProvider
        router={router}
        fallbackElement={
          <main role="status" aria-live="polite">
            Cargando la gestión de órdenes…
          </main>
        }
      />
    </AppErrorBoundary>
  );
}

export default App;

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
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

// === ARCHIVO: infra/modules/orders-table/table.tf ===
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

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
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

// === ARCHIVO: infra/environments/dev/variables.tf ===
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

// === ARCHIVO: infra/environments/dev/main.tf ===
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

// === ARCHIVO: infra/environments/dev/outputs.tf ===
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

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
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

// === ARCHIVO: infra/environments/dev/README.md ===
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

// === ARCHIVO: infra/main.tf ===
resource "aws_dynamodb_table" "orders_table" {
  name           = var.table_name
  billing_mode   = var.billing_mode
  hash_key       = "id"

  attribute {
    name = "id"
    type = "S"
  }

  tags = var.tags
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders-table` (pk `orderId`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders-table" "orderId"

```
