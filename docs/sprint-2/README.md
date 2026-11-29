# Proyecto Integrador — Sprint 2: Backend Core (API REST)

* **Módulo Asociado:** Módulo 2 — Desarrollo Backend, API REST y NoSQL (Unidades 3 y 4)
* **Tema:** Backend Core (`Node.js`, `Express.js`, `MongoDB / Mongoose`, `Bcrypt` & `JWT`)
* **Presentación del Enunciado:** `17/06/2027`
* **Fecha de Cierre (Entrega / Review):** `09/08/2027`
* **Ponderación:** `20%` de la calificación total del Proyecto Integrador
* **Carpeta de código a trabajar:** `backend/`
* **Documentación clave de este Sprint:**
  * **[api-contract.md](./api-contract.md)** — contrato estándar recomendado de rutas, respuestas JSON y códigos de error para alinear el equipo antes de integrar el Frontend en Sprints 3 y 4.
  * **[errores-comunes.md](./errores-comunes.md)** — diagnóstico rápido de conexión a MongoDB Atlas, rutas Express, variables `.env`, puertos y pruebas HTTP.

---

## 1. Objetivo del Sprint

Construir el **“cerebro”** de la aplicación: desarrollar una **API RESTful segura y estructurada en capas (MVC)** conectada a **MongoDB** que responda con `JSON` y códigos de estado HTTP semánticos a las peticiones del cliente (aunque el Frontend estático todavía no esté conectado).

---

## 2. Reglas Vigentes (Metodología y Seguridad)

Siguen plenamente vigentes las reglas del Sprint 1:
1. Repositorio con rama `main` bloqueada para commits directos (`1 tarjeta = 1 rama` con *Conventional Commits*).
2. Integración exclusivamente mediante **Pull Request** con **2 aprobaciones** (*Code Review* de compañeros).
3. Todo PR debe incluir `Closes #ID_del_Issue` y completar la sección obligatoria `## Uso de IA` (`CG8 / RA9`): **sin trazabilidad, el PR no se evalúa**.
4. **Seguridad y Ley 25.326:** prohibido subir archivos `.env` o credenciales reales de MongoDB Atlas / `JWT_SECRET` al repositorio; los scripts `seed` solo deben cargar usuarios ficticios/anonimizados y contraseñas hasheadas con `bcrypt`.

---

## 3. Requerimientos Técnicos

### A. Arquitectura en Capas / MVC dentro de `/backend`
Deben organizar el servidor siguiendo una separación limpia de responsabilidades (directamente en `backend/` o dentro de `backend/src/`):
* `config/`: conexión a MongoDB Atlas / local con Mongoose y lectura de variables de entorno.
* `models/`: esquemas (`Schemas`) de Mongoose con tipos, campos obligatorios y validaciones de dominio.
* `controllers/`: lógica de negocio desacoplada de las rutas.
* `routes/`: definición ordenada de endpoints REST (`/api/auth`, `/api/products`, `/api/cart`).
* `middlewares/`: autenticación `JWT`, verificación de rol administrador, validación de payloads y manejo centralizado de errores (alineado a buenas prácticas **OWASP API Security Top 10**).

### B. Funcionalidades Nucleares (API Endpoints)
La API debe exponer y documentar rutas funcionales para:

1. **Usuarios & Autenticación (`/api/auth`)**
   * Registro de usuario con hashing de contraseña (`bcrypt`) y validación de email único.
   * Login con emisión de **JSON Web Token (`JWT`)**.
2. **Productos — CRUD Completo (`/api/products`)**
   * `GET`: obtener listado general (incluyendo filtrado simple por `query params`, ej. categoría).
   * `GET /:id`: obtener el detalle de un producto validando `ObjectId`.
   * `POST`, `PUT`/`PATCH`, `DELETE`: crear, actualizar y eliminar productos en rutas protegidas para rol `admin`.
3. **Carrito de Compras (`/api/cart` o diseño acordado)**
   * Endpoints para agregar y quitar ítems del carrito asociado al usuario autenticado (o contrato documentado equivalente en `api-contract.md`).

---

## 4. Backlog Sugerido (`1 Tarjeta = 1 Rama`)

| Tarjeta / Historia Técnica | Rama Sugerida | Criterio de Aceptación (Definition of Done) |
| :--- | :--- | :--- |
| Inicializar Servidor Express | `chore/backend-setup` | Servidor levanta en puerto `3000`/`4000` (`npm run dev`) y responde endpoint de salud `/api/health`. |
| Conexión a MongoDB y Entorno | `feat/db-connection` | Conexión estable con Mongoose; `.env` ignorado en Git y `.env.example` documentado. |
| Modelo y Auth de Usuarios | `feat/auth-jwt` | Schema `User` validado, registro con `bcrypt`, login devolviendo `JWT` y middleware `auth`. |
| Modelo y CRUD de Productos | `feat/api-products` | `GET`, `POST`, `PUT`, `DELETE` en `/api/products` operativos con validaciones y protección admin. |
| Endpoints de Carrito | `feat/api-cart` | Agregar, consultar y eliminar ítems del carrito respondiendo JSON consistente. |
| Script de Datos de Prueba (Seed) | `chore/seed-data` | Script ejecutable (`npm run seed`) que carga automáticamente al menos 10–15 productos reales del comercio. |
| Colección de Pruebas HTTP | `docs/api-testing` | Colección exportada de Postman / Thunder Client / REST Client con casos exitosos y de error. |

---

## 5. Guía Paso a Paso de Archivos a Trabajar (Sprint 2)

El foco de esta etapa es construir un backend profesional, modular y reproducible por cualquier integrante del equipo. Prioricen arquitectura limpia antes de acumular endpoints sin validación.

| Paso | Archivo / Carpeta | ¿Qué deben hacer? | Resultado esperado |
| :---: | :--- | :--- | :--- |
| **1** | `backend/package.json` | Definir scripts (`dev`, `start`, `seed`, `lint`) y dependencias (`express`, `mongoose`, `bcrypt`, `jsonwebtoken`, etc.). | Proyecto ejecutable con un comando por cualquier integrante o docente. |
| **2** | `backend/.env.example` | Publicar nombres de variables requeridas (`PORT`, `MONGO_URI`, `JWT_SECRET`) **sin secretos reales**. | Onboarding rápido y seguro sin exponer credenciales. |
| **3** | `backend/config/db.js` *(o `src/config/db.js`)* | Configurar conexión asíncrona a MongoDB Atlas / local con manejo de errores de red. | Conexión estable y reutilizable. |
| **4** | `backend/models/User.js` | Definir schema de usuario (nombre, email único, password hasheado, rol `client`/`admin`). | Base de autenticación y autorización consistente. |
| **5** | `backend/models/Product.js` | Definir schema de producto reflejando los atributos reales relevados en el Sprint 0. | Modelo NoSQL alineado al catálogo real de Jujuy. |
| **6** | `backend/controllers/*.js` | Implementar controladores separados para `auth`, `products` y `cart`. | Lógica limpia y desacoplada por responsabilidad. |
| **7** | `backend/routes/*.js` | Exponer rutas RESTful (`/api/auth`, `/api/products`, `/api/cart`). | Endpoints organizados y fáciles de mantener. |
| **8** | `backend/middlewares/*.js` | Validar token `JWT`, rol administrador, IDs inválidos y errores globales. | Seguridad mínima garantizada y respuestas JSON uniformes. |
| **9** | `backend/server.js` *(o `src/server.js`)* | Inicializar Express, `express.json()`, rutas base y arranque del servidor. | API REST operativa de punta a punta. |
| **10** | `backend/scripts/seed.js` | Automatizar la carga inicial de categorías, 10+ productos reales y usuarios ficticios de prueba. | Entorno de demo y corrección reproducible en segundos. |
| **11** | `docs/sprint-2/postman_collection.json` | Exportar la colección completa de pruebas HTTP (éxitos y errores). | Auditoría y testeo docente inmediato. |

> ℹ️ **No evaluado todavía en este Sprint:** maquetado adicional de vistas HTML ni integración visual con `fetch` en el navegador (eso corresponde al Sprint 3).

---

## 6. Herramientas de Prueba HTTP (Obligatorio)

Como el Frontend aún no consume la API:
* Deben verificar todos los endpoints utilizando **Postman**, **Thunder Client** o **REST Client** (extensión de VS Code).
* **No alcanza con que "devuelva algo":** se audita el uso semántico de códigos de estado HTTP:
  * `200 OK` (lecturas, actualizaciones o borrados exitosos).
  * `201 Created` (creación de recursos en `POST`).
  * `400 Bad Request` (datos faltantes, tipos inválidos o `ObjectId` mal formado).
  * `401 Unauthorized` / `403 Forbidden` (falta de token JWT o intento de escritura sin rol admin).
  * `404 Not Found` (recurso o ruta inexistente).

---

## 7. Entregables Formales del Sprint 2

1. **Repositorio en GitHub** con el código en `backend/` integrado exclusivamente vía PRs revisados y cerrados.
2. **Tablero `GitHub Projects`** al día reflejando las tareas reales del Sprint.
3. **Colección exportada (`.json` o `.http`)** de Postman / Thunder Client / REST Client dentro de `docs/sprint-2/`.
4. **Archivo `backend/.env.example`** completo (verificando que ningún `.env` real haya sido commiteado).
5. **Bitácora Técnica (`docs/devlog/DEVLOG.md`)** actualizada con registro individual, declaración de IA y **ADR de modelado NoSQL / autenticación** del Módulo 2.

---

## 8. Sprint Review en Video (Obligatorio)

Cada equipo debe entregar su video de **Sprint Review** como cierre del Módulo 2 / Sprint 2, respaldado por `docs/devlog/DEVLOG.md`:

* **Duración sugerida:** 8 a 10 minutos.
* **Formato:** link público o no listado (`YouTube`, `Drive` o `Loom`) registrado en el `README.md` raíz.
* **Participación:** deben hablar **todos los integrantes**.

### Contenido Mínimo (Sprint 2)
1. Roles Scrum del Sprint (**PO**, **SM** y **Dev Team**) y cómo coordinaron el trabajo en el backend.
2. Qué implementó cada integrante con evidencia concreta (Issues, ramas, PRs, modelos, middlewares y endpoints).
3. **Demo en vivo de la API** desde Postman / Thunder Client: probar al menos **3 endpoints** (incluyendo autenticación JWT y respuestas con códigos HTTP `200`/`201` y errores controlados `400`/`401`/`404`) e impacto real en MongoDB.
4. Alcance planificado vs. alcance efectivamente completado.
5. Qué prácticas salieron bien y conviene estandarizar en el equipo.
6. Qué salió mal (modelado de schemas, validaciones, manejo de errores, tiempos) y su causa raíz.
7. Plan de mejora con acciones medibles para la integración Frontend-Backend del **Sprint 3** (ej.: congelar **[api-contract.md](./api-contract.md)**, criterios de aceptación y pruebas previas al merge).

### Recursos Comunes
* Plantilla sugerida: **[../sprint-review/sprint-review-template.md](../sprint-review/sprint-review-template.md)**
* Rúbrica de evaluación: **[../sprint-review/sprint-review-rubrica.md](../sprint-review/sprint-review-rubrica.md)**
* Checklist estudiantes: **[../sprint-review/sprint-review-checklist-estudiantes.md](../sprint-review/sprint-review-checklist-estudiantes.md)**
* Checklist docentes: **[../sprint-review/sprint-review-checklist-docentes.md](../sprint-review/sprint-review-checklist-docentes.md)**
