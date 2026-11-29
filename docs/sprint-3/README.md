# Proyecto Integrador — Sprint 3: Integración (JavaScript Vanilla)

* **Módulo Asociado:** Módulo 3 — Programación del Cliente (JS) y Asincronismo (Unidades 5 y 6)
* **Tema:** Integración Frontend-Backend con **JavaScript ES6+ Nativo**, **DOM**, **WebStorage** y **Fetch API**
* **Presentación del Enunciado:** `09/08/2027`
* **Fecha de Cierre (Entrega / Review):** `27/09/2027`
* **Ponderación:** `20%` de la calificación total del Proyecto Integrador
* **Carpetas de código a trabajar:** `frontend/frontend-vanilla/` + ajuste de `CORS` en `backend/`
* **Documentación de apoyo:**
  * **[../sprint-2/api-contract.md](../sprint-2/api-contract.md)** — contrato de rutas, payloads y errores de su API REST.
  * **[errores-comunes.md](./errores-comunes.md)** — diagnóstico rápido de bloqueos CORS, errores 401/404, promesas y sincronización del DOM.

---

## 1. Objetivo del Sprint

¡Es hora de darle vida real al proyecto! En este Sprint conectarán el **Frontend estático** (Sprint 1) con el **Backend funcional** (Sprint 2) trabajando sobre `frontend/frontend-vanilla/`.

El objetivo es **eliminar todos los productos y estados "hardcodeados" del HTML** y reemplazarlos por datos reales provenientes de MongoDB mediante **JavaScript Vanilla (ES6+)** y la **Fetch API (`async / await`)**.

> ⚠️ **Advertencia y Regla de Supervivencia ante Conflictos de Git:**
> En esta etapa los conflictos de merge aumentan drásticamente si todo el equipo edita el mismo archivo JS al mismo tiempo.
> * **Regla de Supervivencia:** respeten estrictamente las ramas por funcionalidad y **modularicen los archivos JavaScript por responsabilidad** (`api.js`, `products.js`, `product-detail.js`, `auth.js`, `cart.js`, `admin.js`) en lugar de concentrar todo en un único `main.js`.

---

## 2. Reglas Vigentes (Metodología)

1. Prohibido realizar commits directos a `main` (`1 tarjeta = 1 rama` con *Conventional Commits*).
2. Integración únicamente por **Pull Request** con **2 aprobaciones** (*Code Review* de compañeros).
3. Todo PR debe incluir `Closes #ID_del_Issue` y la declaración obligatoria `## Uso de IA` (`CG8 / RA9`): **sin enlace al Issue ni declaración, no se evalúa**.

---

## 3. Requerimientos Técnicos

Deben utilizar **JavaScript ES6+ nativo** (módulos ES, `async/await`, manipulación del DOM y eventos — **todavía sin frameworks como React**) cuidando estados de carga (*loading*), mensajes de error claros y estados vacíos (*empty states*).

### A. Consumo de API y Renderizado Dinámico (`Fetch API`)
1. **Listado de Productos (Home y Catálogo):** al cargar la vista, ejecutar `fetch` (`GET /api/products`) para obtener los productos reales de la BD, aplicar filtros y renderizar dinámicamente las tarjetas en el DOM.
2. **Detalle de Producto Dinámico:** al seleccionar un producto, leer el identificador desde la URL (`URLSearchParams`, ej. `detalle.html?id=...`), consultar `GET /api/products/:id` y poblar el DOM con la información real del artículo.

### B. Autenticación, Sesión y Navbar Contextual
1. **Registro y Login:** formularios conectados con `POST /api/auth/register` y `POST /api/auth/login`, almacenando el token `JWT` y datos básicos no sensibles de sesión en `localStorage` o `sessionStorage`.
2. **Navbar Dinámico:** actualizar las opciones visibles de navegación según haya sesión activa, rol `admin` o visitante anónimo (incluyendo cierre de sesión / *logout*).

### C. Panel de Administración Operativo (`CRUD Frontend`)
1. Conectar la vista de Backoffice del Sprint 1 con los endpoints protegidos del Backend (enviando header `Authorization: Bearer <token>`) para **Crear (`POST`)**, **Actualizar (`PUT`/`PATCH`)** y **Eliminar (`DELETE`)** productos reales.
2. Gestionar las respuestas HTTP mostrando feedback claro al usuario (notificaciones propias accesibles o librerías como `SweetAlert2`) y refrescando la tabla sin dejar estados inconsistentes.

### D. Carrito de Compras Funcional
1. Programar la lógica en JS para agregar productos, modificar cantidades, eliminar ítems y **calcular subtotales y total dinámicamente**.
2. Persistir el estado del carrito en `localStorage` (y/o sincronizarlo con los endpoints `/api/cart` del Backend).

### E. Alerta Técnica Clave: El Problema de `CORS`
Al consumir el Backend (ej. `http://localhost:3000`) desde el servidor local del Frontend (ej. `Live Server` en puerto `5500` o `Vite` en `5173`), el navegador bloqueará las peticiones si no existen las cabeceras de seguridad adecuadas.
* **Solución obligatoria:** instalar y configurar el middleware `cors` en Express (`backend/`) habilitando explícitamente el origen del Frontend.

---

## 4. Backlog Sugerido (`1 Tarjeta = 1 Rama`)

| Historia de Usuario / Tarea (Card) | Rama Sugerida (Git Branch) | Criterio de Aceptación (Definition of Done) |
| :--- | :--- | :--- |
| Configurar CORS en Backend | `chore/enable-cors` | Express acepta peticiones desde el puerto local del Frontend incluyendo headers `Authorization`. |
| Cliente HTTP Base Reutilizable | `feat/js-api-client` | Módulo centralizado con `baseURL`, manejo de headers JWT y parseo uniforme de errores HTTP. |
| Renderizar Productos (Home/Catálogo) | `feat/js-home-products` | Las tarjetas HTML se construyen dinámicamente iterando la respuesta real de `GET /api/products`. |
| Página de Detalle Dinámica | `feat/js-product-detail` | Lee el `?id=` de la URL, consulta `/api/products/:id` y contempla producto inexistente (404). |
| Lógica de Registro de Usuario | `feat/js-auth-register` | Valida campos en cliente, crea el usuario vía API y notifica éxito o error del servidor. |
| Lógica de Login y Sesión | `feat/js-auth-login` | Envía credenciales, recibe `JWT`, guarda sesión en WebStorage y redirige correctamente. |
| Navbar Dinámico según Sesión/Rol | `feat/js-navbar-state` | Muestra Login/Registro a invitados, perfil/logout a clientes y acceso a Backoffice al `admin`. |
| Carrito de Compras Funcional | `feat/js-cart-logic` | Agrega/quita ítems, recalcula totales en vivo y persiste al recargar el navegador. |
| CRUD Real en Panel de Admin | `feat/js-admin-crud` | Formularios ejecutan `POST`/`PUT` y botones `DELETE` con token admin actualizando la grilla. |

---

## 5. Guía de Archivos a Trabajar (Sprint 3)

Adaptá esta organización modular dentro de `frontend/frontend-vanilla/` para trabajar en paralelo sin pisarse código:

| Paso | Archivo / Carpeta | ¿Qué deben hacer? | Resultado esperado |
| :---: | :--- | :--- | :--- |
| **1** | `backend/server.js` *(o `src/server.js`)* | Instalar y configurar `cors` antes de montar las rutas de la API. | Peticiones desde el navegador permitidas sin bloqueo CORS. |
| **2** | `frontend/frontend-vanilla/src/api/api.js` | Centralizar `API_BASE_URL`, inyección de token `Bearer` y wrapper `fetch`. | Consumo de API limpio y sin duplicar código en cada vista. |
| **3** | `frontend/frontend-vanilla/src/views/products.js` | Consultar listado/filtros y renderizar tarjetas dinámicas con estados *loading/empty*. | Catálogo conectado 100% a MongoDB. |
| **4** | `frontend/frontend-vanilla/src/views/product-detail.js` | Leer `URLSearchParams` y consultar `/api/products/:id`. | Vista de detalle dinámica para cualquier producto. |
| **5** | `frontend/frontend-vanilla/src/views/auth.js` | Implementar formularios de registro/login, guardado en Storage y validaciones. | Flujo completo de autenticación en cliente. |
| **6** | `frontend/frontend-vanilla/src/components/navbar.js` | Renderizar enlaces contextuales según estado de sesión y rol del usuario. | Navegación coherente en todas las páginas. |
| **7** | `frontend/frontend-vanilla/src/views/cart.js` | Programar alta/baja de ítems, cálculo de totales y persistencia en `localStorage`. | Carrito utilizable en un flujo real de compra. |
| **8** | `frontend/frontend-vanilla/src/views/admin.js` | Conectar tabla y formularios del Backoffice con `POST`, `PUT` y `DELETE` protegidos. | Panel de administración operativo de punta a punta. |

> ℹ️ **No evaluado todavía en este Sprint:** migración a componentes de React ni despliegue productivo final en la nube (ambos corresponden al Sprint 4). **Recuerden:** aprobar la conexión Front-Back en este Sprint es condición indispensable para avanzar a React.

---

## 6. Entregables Formales del Sprint 3

Se evalúa el funcionamiento integrado **End-to-End** entre `frontend/frontend-vanilla/` y `backend/`:

1. **Repositorio en GitHub** con todos los Pull Requests del Sprint revisados por 2 pares, vinculados a Issues y fusionados en `main`.
2. **Tablero `GitHub Projects`** actualizado reflejando el avance real del equipo.
3. **README de `frontend/frontend-vanilla/`** documentando cómo levantar el entorno local y apuntar al backend.
4. **Bitácora Técnica (`docs/devlog/DEVLOG.md`)** actualizada con registro individual, declaración de IA y **ADR de integración cliente-servidor** del Módulo 3.
5. **Video de Sprint Review con Demo End-to-End** (ver sección siguiente).

---

## 7. Sprint Review en Video (Obligatorio)

Cada equipo debe entregar su video de **Sprint Review** como cierre del Módulo 3 / Sprint 3, respaldado por `docs/devlog/DEVLOG.md`:

* **Duración sugerida:** 10 a 12 minutos.
* **Formato:** link público o no listado (`YouTube`, `Drive` o `Loom`) registrado en el `README.md` raíz.
* **Participación:** deben hablar **todos los integrantes**.

### Contenido Mínimo (Sprint 3)
1. Roles Scrum del Sprint (**PO**, **SM** y **Dev Team**) y cómo evitaron o resolvieron colisiones de código en Git.
2. Aporte individual verificable de cada miembro (módulos JS, endpoints ajustados, manejo de estados, PRs revisados).
3. **Demostración Funcional End-to-End en Vivo (obligatoria):**
   * Crear un usuario nuevo y loguearse.
   * Navegar el catálogo real traído de MongoDB y abrir el detalle dinámico de un producto.
   * Agregar productos al carrito, verificar totales y persistencia.
   * Demostrar una operación real desde el Panel de Administración (alta, edición o baja de producto).
4. Principales incidentes técnicos enfrentados (`CORS`, formato JSON del contrato, tokens, asincronismo, errores HTTP) y cómo los diagnosticaron.
5. Qué prácticas funcionaron bien y deben sostenerse en el Sprint final.
6. Qué no funcionó según lo previsto y cómo impactó en tiempos o calidad.
7. Plan de acción concreto para encarar la migración a **React + Deploy** en el Sprint 4.

### Recursos Comunes
* Plantilla sugerida: **[../sprint-review/sprint-review-template.md](../sprint-review/sprint-review-template.md)**
* Rúbrica de evaluación: **[../sprint-review/sprint-review-rubrica.md](../sprint-review/sprint-review-rubrica.md)**
* Checklist estudiantes: **[../sprint-review/sprint-review-checklist-estudiantes.md](../sprint-review/sprint-review-checklist-estudiantes.md)**
* Checklist docentes: **[../sprint-review/sprint-review-checklist-docentes.md](../sprint-review/sprint-review-checklist-docentes.md)**
