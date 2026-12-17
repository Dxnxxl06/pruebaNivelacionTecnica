# API de Tareas

API REST en **Node.js y Express** para gestionar tareas. El código separa rutas, controladores y middlewares, cada uno con una única responsabilidad.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/tareas` | Lista las tareas. Admite el filtro `?estado=pendiente` |
| `GET` | `/tareas/:id` | Devuelve una tarea (404 si no existe) |
| `POST` | `/tareas` | Crea una tarea (201) |
| `PUT` | `/tareas/:id` | Actualiza una tarea (el body debe incluir `titulo`) |
| `DELETE` | `/tareas/:id` | Elimina una tarea (204) |

### Modelo de tarea

| Campo | Tipo | Notas |
|---|---|---|
| `titulo` | string | **Obligatorio** |
| `descripcion` | string | Opcional |
| `estado` | string | `pendiente` (por defecto), `en_progreso` o `completada` |
| `prioridad` | string | `baja`, `media` (por defecto) o `alta` |
| `tiempoEstimado` | número | Opcional, en minutos, mayor que 0 |

### Reglas de negocio

- El título no puede estar vacío y el estado y la prioridad deben ser valores válidos (400 con mensaje claro).
- **No se puede marcar como `completada` una tarea sin descripción** (422).
- Los IDs son UUID generados por el servidor.

### Ejemplo

```bash
curl -X POST http://localhost:3000/tareas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Escribir el informe","prioridad":"alta","tiempoEstimado":45}'
```

## Estructura

```
├── index.js              Servidor y configuración de middlewares globales (cors, json)
├── routes/tareas.js      Definición de rutas
├── controllers/tareas.js Lógica de cada endpoint
├── middlewares/validar.js Validación de entrada
└── data/tareas.js        Almacenamiento en memoria
```

## Cómo ejecutarlo

Requisitos: **Node.js 18+**.

```bash
npm install
npm start            # puerto 3000 por defecto
PORT=4000 npm start  # o el que prefieras
```

## Limitaciones

Las tareas se guardan **en memoria**, así que se pierden al reiniciar el servidor. El siguiente paso es conectar una base de datos y agregar pruebas automatizadas.

## Tecnologías

Node.js · Express 5 · CORS · UUID
