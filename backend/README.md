# Backend (Node.js + Express 5 + Mongoose 8)

## Objetivo
Construir el backend de la app como una API REST que el frontend consumirá.

## Qué se espera que exista (mínimo)

1. **Conexión a MongoDB** (Mongoose).
2. **Modelos** (colecciones + esquemas) para cada entidad del negocio.
3. **Rutas/endpoints** para crear/leer/actualizar/eliminar (o lo necesario según la app).
4. **Manejo de errores consistente** (status codes y mensajes claros).
5. **Validación** de datos (por ejemplo, validaciones a nivel Mongoose y/o en request).
6. **Variables de entorno** documentadas.

## Estructura de carpetas sugerida

Para el Proyecto Integrador, se recomienda seguir esta organización MVC **directamente dentro de `/backend`**:

- `config/` (conexión a DB y carga de variables de entorno)
- `models/` (schemas de Mongoose)
- `controllers/` (lógica de las acciones del dominio)
- `routes/` (definición de endpoints)
- `middlewares/` (validaciones, seguridad y manejo de errores)
- `server.js` (entrypoint del servidor) o el entrypoint que usen en su implementación

## Endpoints y documentación

- Documenten los endpoints (por ejemplo en `docs/sprint-2/api-contract.md` o mediante archivos `.http` de **REST Client** / colección de Postman).
- Para cada endpoint, aclarar:
  - método HTTP (`GET/POST/...`)
  - ruta
  - qué recibe y qué devuelve (ejemplos)
  - status codes relevantes (`200`, `201`, `400`, `401`, `404`, `500`, etc.)

## Checklist

- [ ] Se puede ejecutar el backend con `npm install` y `npm run dev` (`node --watch --env-file-if-exists=.env server.js`).
- [ ] Hay modelos Mongoose implementados y con validaciones reales del comercio.
- [ ] Hay endpoints funcionales (flujo completo end-to-end con el frontend).
- [ ] Los errores devuelven respuestas JSON claras y códigos HTTP semánticos.

## Variables de entorno (`.env.example`)

Duplicá `.env.example` como `.env` (nunca suban el `.env` real al repositorio):

- `PORT=4000`
- `MONGO_URI=mongodb://127.0.0.1:27017/nombre-base-datos`
- `JWT_SECRET=reemplazar_por_secreto_seguro_en_desarrollo`
- `NODE_ENV=development`
