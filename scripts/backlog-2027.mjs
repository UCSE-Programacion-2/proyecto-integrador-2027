export const MILESTONES = [
  {
    key: 'sprint-0',
    title: 'Sprint 0: Onboarding y Relevamiento',
    dueOn: '2027-05-03T23:59:59Z',
    description: 'Configuración del repo, tablero GitHub Projects, cliente real de Jujuy, catálogo base y Sprint Review 0.',
  },
  {
    key: 'sprint-1',
    title: 'Sprint 1: Prototipado & UI (HTML5 + CSS3)',
    dueOn: '2027-06-17T23:59:59Z',
    description: 'Figma/Wireframes, 7 vistas HTML5 semánticas, CSS3 Responsive Mobile First, WCAG 2.2 AA, deploy estático y Sprint Review 1.',
  },
  {
    key: 'sprint-2',
    title: 'Sprint 2: Backend Core (API REST + MongoDB + JWT)',
    dueOn: '2027-08-09T23:59:59Z',
    description: 'API REST en Node/Express (MVC), MongoDB/Mongoose, Auth Bcrypt+JWT, CRUD protegido, seed, colección HTTP y Sprint Review 2.',
  },
  {
    key: 'sprint-3',
    title: 'Sprint 3: Integración JS Vanilla (Fetch + DOM + CORS)',
    dueOn: '2027-09-27T23:59:59Z',
    description: 'Conexión Front-Back en JS Vanilla ES6+, CORS, sesión en WebStorage, carrito funcional, CRUD Admin y Sprint Review 3.',
  },
  {
    key: 'sprint-4',
    title: 'Sprint 4: React SPA, Deploy & Demo Day',
    dueOn: '2027-10-25T23:59:59Z',
    description: 'Migración a React (Vite, Router, Hooks, Context), deploy Cloud (Render/Vercel), Ley 25.326, Sprint Review 4 y Demo Day.',
  },
];

export const LABELS = [
  { name: 'epic', color: '1B3A6B', description: 'Issue de alto nivel que agrupa historias' },
  { name: 'feature', color: '1A6B3A', description: 'Historia de usuario / funcionalidad nueva' },
  { name: 'bug', color: '8B1A1A', description: 'Error funcional detectado' },
  { name: 'tech-debt', color: 'B8690A', description: 'Refactor o deuda técnica' },
  { name: 'P0 — crítico', color: 'CC0000', description: 'Bloquea Sprint Goal / Entregable obligatorio' },
  { name: 'P1 — alto', color: 'FF6600', description: 'Alta prioridad, no bloqueante' },
  { name: 'P2 — medio', color: 'CCAA00', description: 'Prioridad normal' },
  { name: 'S — small', color: '90EE90', description: 'Menos de 1 día' },
  { name: 'M — medium', color: '87CEEB', description: '1 a 2 días' },
  { name: 'L — large', color: '9370DB', description: '3 o más días (considerar dividir)' },
  { name: 'sprint-0', color: '5319E7', description: 'Sprint 0 — Onboarding y Relevamiento' },
  { name: 'sprint-1', color: '0E8A16', description: 'Sprint 1 — Frontend Estático' },
  { name: 'sprint-2', color: '1D76DB', description: 'Sprint 2 — Backend Core' },
  { name: 'sprint-3', color: 'D93F0B', description: 'Sprint 3 — Integración JS Vanilla' },
  { name: 'sprint-4', color: '0052CC', description: 'Sprint 4 — React & Deploy' },
  { name: 'video-review', color: 'FBCA04', description: 'Entrega obligatoria de Video Sprint Review' },
];

export const ISSUES = [
  // =========================================================================
  // SPRINT 0 (4 issues)
  // =========================================================================
  {
    milestone: 'sprint-0',
    labels: ['sprint-0', 'P0 — crítico', 'S — small'],
    title: '[Sprint 0] Configuración inicial del repositorio, git hooks y README raíz',
    body: `## Objetivo
Dejar operativo el repositorio oficial del equipo y activar las herramientas de calidad antes de escribir código.

## Rama sugerida
\`chore/sprint0-setup\`

## Tareas
- Todo el equipo clona el repositorio y ejecuta \`node scripts/install-git-hooks.mjs\`.
- Verificar que \`npm run lint\` corre en \`backend/\`, \`frontend/frontend-vanilla/\` y \`frontend/frontend-react/\`.
- Completar en el \`README.md\` raíz: nombre del equipo, integrantes con links a GitHub y enlace al tablero en la **primera línea**.

## Criterios de Aceptación (DoD)
- [ ] PR fusionado a \`main\` con \`Closes #ID\`, **2 aprobaciones** y sección \`## Uso de IA\` completa.
- [ ] Commits respetan \`type(scope): subject\`.`,
  },
  {
    milestone: 'sprint-0',
    labels: ['sprint-0', 'P0 — crítico', 'S — small'],
    title: '[Sprint 0] Configurar tablero GitHub Projects y verificar Milestones 2027',
    body: `## Objetivo
Organizar el flujo de trabajo ágil del equipo para todo el año.

## Tareas (en GitHub — sin necesidad de rama salvo actualización de README)
- Crear el tablero en **GitHub Projects** con las columnas \`Backlog\`, \`To Do\`, \`In Progress\` y \`Done\`.
- Vincular estos Issues pre-cargados al tablero y asegurar visibilidad pública para el equipo docente.
- Confirmar los 5 \`Milestones\` con sus fechas de cierre 2027.
- Colocar el link del tablero en la **primera línea** del \`README.md\` raíz.

## Criterios de Aceptación (DoD)
- [ ] Link del tablero accesible en la línea 1 del \`README.md\`.
- [ ] Issues del Sprint 0 y Sprint 1 cargados en el tablero.`,
  },
  {
    milestone: 'sprint-0',
    labels: ['sprint-0', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 0] Relevamiento de comercio real en Jujuy, fotos, logo y catálogo genérico base',
    body: `## Objetivo
Documentar el comercio o emprendimiento real de Jujuy elegido y validar que su catálogo justifica un E-commerce con CRUD.

## Rama sugerida
\`docs/sprint0-relevamiento\`

## Tareas
- Completar la ficha del cliente real en \`README.md\`.
- Crear \`docs/sprint-0/relevamiento.md\` detallando qué ofrece el local, 2–5 oportunidades detectadas y características operativas (mínimo **3 categorías** y **10–15 productos** con atributos variables).
- Subir fotos optimizadas en \`docs/sprint-0/fotos/\` y logo en \`docs/sprint-0/logo/\`.
- Documentar paleta HEX sugerida en \`docs/sprint-0/extras/\`.

## Criterios de Aceptación (DoD)
- [ ] No se subieron datos personales sensibles (Ley 25.326).
- [ ] PR con \`Closes #ID\` y 2 aprobaciones de pares.`,
  },
  {
    milestone: 'sprint-0',
    labels: ['sprint-0', 'video-review', 'P0 — crítico', 'S — small'],
    title: '[Sprint 0 — OBLIGATORIO] Entrega de Video Sprint Review 0 (4–6 min) y DEVLOG.md',
    body: `## Objetivo
Cerrar formalmente el **Sprint 0** con el video grupal de Sprint Review y la actualización de la bitácora técnica.

## Tareas
- Completar la sección **Sprint 0** en \`docs/devlog/DEVLOG.md\` con el aporte individual de cada integrante.
- Grabar el video de **4 a 6 minutos** (hablan **todos los integrantes**): roles Scrum (PO, SM, Dev), evidencia en pantalla del repositorio, tablero, \`README.md\`, relevamiento y plan de mejora para Sprint 1.
- Registrar el enlace público/no listado en la tabla del \`README.md\` raíz **y comentarlo en este Issue**.

## Criterios de Aceptación (DoD)
- [ ] Hablan todos los integrantes del equipo.
- [ ] Link del video publicado en \`README.md\` y comentado en este Issue antes de cerrarlo.`,
  },

  // =========================================================================
  // SPRINT 1 (10 issues)
  // =========================================================================
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 1] Diseño previo: Figma, wireframes, mapa de flujo y decisiones-ui.md',
    body: `## Objetivo
Definir la arquitectura visual y de navegación antes de maquetar HTML/CSS.

## Rama sugerida
\`docs/sprint1-design-system\`

## Tareas
- Documentar link y capturas de Figma en \`docs/sprint-1/figma/\`.
- Exportar wireframes por pantalla en \`docs/sprint-1/wireframes/\`.
- Crear \`docs/sprint-1/decisiones-ui.md\` (componentes, paleta, tipografías y criterios **WCAG 2.2 AA**) y \`docs/sprint-1/flujo/\`.

## Criterios de Aceptación (DoD)
- [ ] Documentación completa en \`docs/sprint-1/\`.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 1] Sistema de diseño CSS: variables.css, tipografía, paleta y base Mobile First',
    body: `## Objetivo
Construir los tokens y estilos base compartidos en \`frontend/frontend-vanilla/styles/\`.

## Rama sugerida
\`design/style-guide\`

## Tareas
- Crear \`variables.css\` con colores del comercio real, tipografías y escala de espaciados.
- Crear \`base.css\` con reset moderno, estilos de botones, cards base y estados \`:focus-visible\` accesibles (WCAG 2.2 AA).
- Verificar \`npm run lint:css\` sin errores.

## Criterios de Aceptación (DoD)
- [ ] Contraste verificado para texto principal y botones.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 1] Layout base semántico: Header, Navbar responsive y Footer',
    body: `## Objetivo
Maquetar la estructura común de navegación y pie de página para todas las vistas HTML.

## Rama sugerida
\`feat/layout-base\`

## Tareas
- Header y Navbar semánticos (\`<header>\`, \`<nav>\`) con enlaces a las vistas principales y menú adaptable en móvil y desktop.
- Footer consistente con información del comercio de Jujuy.
- Sin desbordamiento horizontal (\`overflow-x\`) en 360px, 768px y 1280px.

## Criterios de Aceptación (DoD)
- [ ] \`npm run lint\` limpio en \`frontend/frontend-vanilla/\`.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 1] Maquetar Home Page (index.html): Hero, destacados y categorías',
    body: `## Objetivo
Maquetar la Landing Page del E-commerce en \`frontend/frontend-vanilla/index.html\`.

## Rama sugerida
\`feat/ui-home\`

## Tareas
- Banner/Hero principal fiel a la identidad visual relevada en Sprint 0.
- Sección de productos destacados y bloques de categorías de ejemplo.
- Enlaces funcionales hacia catálogo y detalle de producto.

## Criterios de Aceptación (DoD)
- [ ] HTML5 semántico, imágenes con \`alt\` y diseño Mobile First.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 1] Maquetar Catálogo (catalogo.html): grilla responsive y filtros visuales',
    body: `## Objetivo
Maquetar el listado general de productos con panel visual de filtros.

## Rama sugerida
\`feat/ui-catalog\`

## Tareas
- Grilla adaptativa con **CSS Grid** mostrando productos reales/genéricos del comercio (imagen, categoría, nombre, atributos, precio).
- Panel lateral o superior de filtros (categoría, búsqueda, orden) con \`<label for>\` accesibles.

## Criterios de Aceptación (DoD)
- [ ] Grilla responsive probada en móvil, tablet y desktop.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 1] Maquetar Detalle de Producto (detalle.html) y vista 404',
    body: `## Objetivo
Maquetar la ficha individual de producto y la página de recurso no encontrado.

## Rama sugerida
\`feat/ui-detail-404\`

## Tareas
- \`detalle.html\`: fotografía principal, descripción, atributos variables (talle/medida/variante), precio, selector de cantidad y botón *"Agregar al Carrito"*.
- \`404.html\`: pantalla limpia de *"Página no encontrada"* con retorno al Home.

## Criterios de Aceptación (DoD)
- [ ] Navegación funcional entre catálogo, detalle y 404.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 1] Maquetar Carrito de Compras (carrito.html) con resumen estático',
    body: `## Objetivo
Maquetar la vista del carrito de compras adaptable a móvil y escritorio.

## Rama sugerida
\`feat/ui-cart\`

## Tareas
- Tabla o lista responsiva con 2–3 productos de ejemplo, controles visuales de cantidad/quitar y resumen de compra (subtotal y total).

## Criterios de Aceptación (DoD)
- [ ] Legible en móvil (sin tablas rotas) y en desktop.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 1] Maquetar Checkout y vistas visuales de Login / Registro',
    body: `## Objetivo
Maquetar los formularios de finalización de compra y acceso de usuarios.

## Rama sugerida
\`feat/ui-checkout-auth\`

## Tareas
- Formularios accesibles (\`<label for>\`, \`required\`, tipos HTML5 \`email\`, \`tel\`, etc.) para Checkout, Login y Registro.

## Criterios de Aceptación (DoD)
- [ ] Validación nativa HTML5 y navegación por teclado correcta.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 1] Maquetar Backoffice Admin (admin.html), auditoría WCAG y Deploy Estático',
    body: `## Objetivo
Completar el panel visual de administración, auditar accesibilidad y publicar el prototipo estático online.

## Rama sugerida
\`feat/ui-admin-deploy\`

## Tareas
- Maquetar \`admin.html\` con tabla de inventario (botones Editar/Eliminar) y formulario para Crear Producto.
- Verificar **WCAG 2.2 Nivel AA** y \`npm run lint\` en todas las vistas.
- Desplegar \`frontend/frontend-vanilla/\` en **GitHub Pages**, **Vercel** o **Netlify** verificando rutas relativas.
- Redactar \`docs/sprint-1/resumen-sprint-1.md\`.

## Criterios de Aceptación (DoD)
- [ ] URL pública navegable sin imágenes rotas ni enlaces 404.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-1',
    labels: ['sprint-1', 'video-review', 'P0 — crítico', 'S — small'],
    title: '[Sprint 1 — OBLIGATORIO] Entrega de Video Sprint Review 1 (6–8 min) y DEVLOG.md',
    body: `## Objetivo
Cerrar el **Sprint 1** presentando el prototipo estático desplegado y la trazabilidad del equipo.

## Tareas
- Actualizar \`docs/devlog/DEVLOG.md\` (sección Sprint 1 + \`ADR-001\`).
- Grabar video de **6 a 8 minutos** (hablan **todos los integrantes**): roles Scrum, aportes con evidencia en PRs, recorrido por la URL pública en móvil/desktop, decisiones UI/WCAG y retrospectiva.
- Publicar enlace en \`README.md\` raíz **y comentar el link en este Issue**.

## Criterios de Aceptación (DoD)
- [ ] Hablan todos los integrantes.
- [ ] Link registrado en \`README.md\` y en este Issue.`,
  },

  // =========================================================================
  // SPRINT 2 (9 issues)
  // =========================================================================
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 2] Inicializar servidor Express 5, estructura MVC y endpoint /api/health',
    body: `## Objetivo
Levantar la base del servidor Backend en \`backend/\` respetando arquitectura en capas (MVC).

## Rama sugerida
\`chore/backend-setup\`

## Tareas
- Crear \`backend/server.js\` (o \`src/server.js\`) con \`express.json()\` y endpoint \`GET /api/health\`.
- Estructurar carpetas \`config/\`, \`models/\`, \`controllers/\`, \`routes/\`, \`middlewares/\`, \`scripts/\`.

## Criterios de Aceptación (DoD)
- [ ] \`npm run dev\` y \`npm run lint\` corren sin errores.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 2] Conexión a MongoDB Atlas/local con Mongoose y validación .env.example',
    body: `## Objetivo
Configurar la persistencia NoSQL de forma segura y reproducible.

## Rama sugerida
\`feat/db-connection\`

## Tareas
- Implementar \`config/db.js\` usando \`process.env.MONGO_URI\` con manejo de error de conexión.
- Actualizar \`backend/.env.example\` con \`PORT\`, \`MONGO_URI\`, \`JWT_SECRET\` (sin secretos reales).

## Criterios de Aceptación (DoD)
- [ ] Conexión estable a MongoDB y ningún archivo \`.env\` subido al repo (Ley 25.326).
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 2] Modelo User y Autenticación segura: Register (Bcrypt) y Login (JWT)',
    body: `## Objetivo
Implementar registro y autenticación alineados a buenas prácticas OWASP API Security Top 10.

## Rama sugerida
\`feat/auth-jwt\`

## Tareas
- Schema \`User\` (\`name\`, \`email\` único, \`password\` hasheado, \`role: 'user' | 'admin'\`).
- \`POST /api/auth/register\`: hashing con \`bcrypt\`, sin permitir inyección de \`role: 'admin'\`, devolviendo \`201\` sin password.
- \`POST /api/auth/login\`: valida hash, emite \`JWT\` y devuelve \`200\` o \`401\`.

## Criterios de Aceptación (DoD)
- [ ] Contraseñas nunca expuestas en texto plano ni en respuestas JSON.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 2] Middlewares de seguridad: verifyToken, requireAdmin, ObjectId y error handler',
    body: `## Objetivo
Centralizar autorización, validación de parámetros y formato uniforme de errores HTTP.

## Rama sugerida
\`feat/auth-middlewares\`

## Tareas
- Middleware \`verifyToken\` (\`401\`) y \`requireAdmin\` (\`403\`).
- Validación de \`ObjectId\` (\`400\`) y manejador centralizado de errores (\`{ error: { code, message } }\`).

## Criterios de Aceptación (DoD)
- [ ] Respuestas JSON de error uniformes en toda la API.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 2] Modelo Product (catálogo genérico con atributos) y lectura GET /api/products',
    body: `## Objetivo
Modelar los productos del comercio en Mongoose y exponer los endpoints públicos de consulta.

## Rama sugerida
\`feat/api-products-read\`

## Tareas
- Schema \`Product\` (\`name\`, \`price\`, \`category\`, \`description\`, \`image\`, \`stock\`, \`attributes\` variables).
- \`GET /api/products\` con filtrado por query params (ej. \`?category=...\` y búsqueda).
- \`GET /api/products/:id\` devolviendo \`200\`, \`400\` o \`404\`.

## Criterios de Aceptación (DoD)
- [ ] Respuestas alineadas a \`docs/sprint-2/api-contract.md\`.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 2] Endpoints protegidos Admin para CRUD de Productos (POST, PUT/PATCH, DELETE)',
    body: `## Objetivo
Permitir la gestión del catálogo exclusivamente a usuarios autenticados con rol \`admin\`.

## Rama sugerida
\`feat/api-products-admin\`

## Tareas
- Implementar \`POST /api/products\`, \`PUT/PATCH /api/products/:id\` y \`DELETE /api/products/:id\` protegidos con \`verifyToken\` + \`requireAdmin\`.
- Validar payloads devolviendo \`400\` ante datos inválidos y \`404\` ante ID inexistente.

## Criterios de Aceptación (DoD)
- [ ] Códigos \`201\`, \`200\`, \`400\`, \`401\`, \`403\`, \`404\` verificados.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P1 — alto', 'M — medium'],
    title: '[Sprint 2] Endpoints de Carrito / Órdenes (/api/cart) y actualización de api-contract.md',
    body: `## Objetivo
Exponer endpoints de carrito/orden y mantener sincronizado el contrato de la API.

## Rama sugerida
\`feat/api-cart\`

## Tareas
- Implementar \`GET /api/cart\`, \`POST /api/cart/items\` y \`DELETE /api/cart/items/:productId\` (o diseño equivalente documentado).
- Actualizar \`docs/sprint-2/api-contract.md\` con las rutas y ejemplos reales del equipo.

## Criterios de Aceptación (DoD)
- [ ] Contrato de API congelado y listo para Sprint 3.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 2] Script Seed reproducible (10–15 productos + usuarios ficticios) y colección HTTP',
    body: `## Objetivo
Facilitar el testeo y la corrección docente en un comando.

## Rama sugerida
\`chore/seed-and-http-tests\`

## Tareas
- Crear \`backend/scripts/seed.js\` (\`npm run seed\`) cargando 10–15 productos del catálogo y usuarios ficticios (Ley 25.326) con hash \`bcrypt\`.
- Exportar colección de pruebas Postman / Thunder Client / REST Client en \`docs/sprint-2/\` cubriendo éxitos y errores.

## Criterios de Aceptación (DoD)
- [ ] \`npm run seed\` funciona de manera limpia e idempotente.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-2',
    labels: ['sprint-2', 'video-review', 'P0 — crítico', 'S — small'],
    title: '[Sprint 2 — OBLIGATORIO] Entrega de Video Sprint Review 2 (8–10 min) y DEVLOG.md',
    body: `## Objetivo
Cerrar el **Sprint 2** demostrando la API REST funcionando contra MongoDB.

## Tareas
- Completar \`docs/devlog/DEVLOG.md\` (sección Sprint 2 + \`ADR-002\` de modelado NoSQL/seguridad).
- Grabar video de **8 a 10 minutos** (hablan **todos los integrantes**): roles Scrum, aportes con evidencia en PRs, **demo en vivo en Postman/Thunder** de al menos 3 endpoints (auth JWT + códigos \`200/201/400/401/404\` + impacto en MongoDB) y plan para Sprint 3.
- Publicar enlace en \`README.md\` raíz **y comentarlo en este Issue**.

## Criterios de Aceptación (DoD)
- [ ] Demo en vivo de la API incluida y hablan todos los integrantes.
- [ ] Link registrado en \`README.md\` y en este Issue.`,
  },

  // =========================================================================
  // SPRINT 3 (10 issues)
  // =========================================================================
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 3] Configurar CORS en Backend y crear cliente HTTP base (api.js)',
    body: `## Objetivo
Habilitar la comunicación navegador ↔ Express y centralizar las peticiones \`fetch\`.

## Rama sugerida
\`feat/cors-and-api-client\`

## Tareas
- Configurar \`cors\` en \`backend/\` habilitando el origen local del Frontend y header \`Authorization\`.
- Crear \`frontend/frontend-vanilla/src/api/api.js\` con \`API_BASE_URL\`, inyección automática de token \`Bearer\` y manejo uniforme de errores.

## Criterios de Aceptación (DoD)
- [ ] Cero errores de CORS o preflight en DevTools.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 3] Renderizado dinámico de Home y Catálogo desde GET /api/products',
    body: `## Objetivo
Eliminar los productos hardcodeados del HTML y renderizar el catálogo real desde MongoDB.

## Rama sugerida
\`feat/js-home-catalog\`

## Tareas
- Crear módulo ES en \`src/views/\` que consulte \`GET /api/products\` con \`async/await\`.
- Conectar filtros dinámicos y manejar estados *loading*, *empty* y *error*.

## Criterios de Aceptación (DoD)
- [ ] Productos cargados 100% desde la base de datos.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 3] Vista Detalle dinámica con URLSearchParams y manejo de 404',
    body: `## Objetivo
Poblar \`detalle.html\` consultando \`GET /api/products/:id\` según el parámetro de URL.

## Rama sugerida
\`feat/js-product-detail\`

## Tareas
- Leer \`?id=\` con \`URLSearchParams\`, mostrar atributos completos y manejar ID inválido (\`400\`) o inexistente (\`404\`).

## Criterios de Aceptación (DoD)
- [ ] Funciona para cualquier producto del catálogo sin errores en consola.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 3] Flujo real de Registro y Login en JS Vanilla con WebStorage',
    body: `## Objetivo
Conectar los formularios de autenticación con \`/api/auth/*\`.

## Rama sugerida
\`feat/js-auth\`

## Tareas
- Validar campos en cliente, enviar \`POST /api/auth/register\` y \`POST /api/auth/login\`.
- Guardar \`token\` JWT y datos básicos no sensibles de sesión en \`localStorage\` / \`sessionStorage\`.

## Criterios de Aceptación (DoD)
- [ ] Mensajes claros ante credenciales inválidas o usuario duplicado.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 3] Navbar dinámico según sesión, rol (client/admin) y Logout',
    body: `## Objetivo
Adaptar la barra de navegación en todas las vistas según el estado de autenticación.

## Rama sugerida
\`feat/js-navbar-state\`

## Tareas
- Mostrar Login/Registro a invitados, saludo/logout a clientes y acceso al Panel Admin solo a usuarios con rol \`admin\`.

## Criterios de Aceptación (DoD)
- [ ] Cierre de sesión limpia el Storage y actualiza la interfaz.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 3] Carrito funcional en JS Vanilla: alta, baja, cantidades y persistencia',
    body: `## Objetivo
Implementar la lógica completa del carrito de compras en el cliente.

## Rama sugerida
\`feat/js-cart-logic\`

## Tareas
- Agregar ítems desde catálogo/detalle, actualizar cantidades, eliminar ítems, calcular subtotales/total en vivo y persistir en \`localStorage\` (y/o API \`/api/cart\`).

## Criterios de Aceptación (DoD)
- [ ] El carrito mantiene su estado al recargar el navegador.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P1 — alto', 'S — small'],
    title: '[Sprint 3] Flujo de Checkout conectado en JS Vanilla',
    body: `## Objetivo
Conectar el formulario de Checkout para confirmar/simular la orden de compra.

## Rama sugerida
\`feat/js-checkout\`

## Tareas
- Validar datos del comprador, impedir checkout con carrito vacío, mostrar confirmación de orden y vaciar carrito al finalizar.

## Criterios de Aceptación (DoD)
- [ ] Flujo completo de compra usable de principio a fin.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 3] Panel Backoffice Admin conectado (CRUD real con token JWT)',
    body: `## Objetivo
Conectar \`admin.html\` con los endpoints protegidos del Backend.

## Rama sugerida
\`feat/js-admin-crud\`

## Tareas
- Listar productos reales, crear (\`POST\`), editar (\`PUT/PATCH\`) y eliminar (\`DELETE\`) enviando \`Authorization: Bearer <token>\`.
- Bloquear visualmente la vista si no hay sesión \`admin\` y refrescar tabla tras cada acción.

## Criterios de Aceptación (DoD)
- [ ] Cambios en el Backoffice impactan inmediatamente en MongoDB y en el catálogo.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'tech-debt', 'P1 — alto', 'S — small'],
    title: '[Sprint 3] Documentar README de frontend-vanilla y auditoría End-to-End',
    body: `## Objetivo
Verificar el funcionamiento integrado sin errores antes de habilitar la migración a React.

## Rama sugerida
\`docs/sprint3-e2e-check\`

## Tareas
- Documentar en \`frontend/frontend-vanilla/README.md\` cómo levantar el proyecto y apuntar al backend.
- Probar flujo E2E completo y verificar \`npm run lint\` sin errores.

## Criterios de Aceptación (DoD)
- [ ] Integración Front-Back 100% operativa (condición para pasar al Sprint 4).
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-3',
    labels: ['sprint-3', 'video-review', 'P0 — crítico', 'S — small'],
    title: '[Sprint 3 — OBLIGATORIO] Entrega de Video Sprint Review 3 (10–12 min) y DEVLOG.md',
    body: `## Objetivo
Cerrar el **Sprint 3** con una demostración funcional End-to-End en vivo sobre JS Vanilla.

## Tareas
- Completar \`docs/devlog/DEVLOG.md\` (sección Sprint 3 + \`ADR-003\`).
- Grabar video de **10 a 12 minutos** (hablan **todos los integrantes**): roles Scrum, aporte individual en PRs, **Demo E2E en vivo** (registro/login, catálogo de MongoDB, detalle, carrito persistente, CRUD en Backoffice), incidentes técnicos resueltos y plan para React.
- Publicar enlace en \`README.md\` raíz **y comentarlo en este Issue**.

## Criterios de Aceptación (DoD)
- [ ] Demo E2E completa y participación oral de todo el equipo.
- [ ] Link registrado en \`README.md\` y en este Issue.`,
  },

  // =========================================================================
  // SPRINT 4 (10 issues)
  // =========================================================================
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 4] Inicializar React + Vite en frontend-react/ y configurar linters',
    body: `## Objetivo
Preparar la aplicación SPA moderna en \`frontend/frontend-react/\` conservando intacta \`frontend-vanilla/\`.

## Rama sugerida
\`chore/react-init\`

## Tareas
- Instalar dependencias (\`react-router-dom\`, etc.), verificar \`npm run dev\`, \`npm run build\` y \`npm run lint\`.
- Crear \`frontend/frontend-react/.env.example\` con \`VITE_API_URL\` y servicio \`src/services/api.js\`.

## Criterios de Aceptación (DoD)
- [ ] \`frontend-vanilla/\` permanece intacta.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 4] Configurar React Router DOM, rutas públicas y <ProtectedRoute /> Admin',
    body: `## Objetivo
Definir el enrutamiento SPA del lado del cliente sin recargas de página.

## Rama sugerida
\`feat/react-routing\`

## Tareas
- Configurar \`<BrowserRouter>\`, \`<Routes>\`, \`<Route>\` para Home, Catálogo, Detalle (\`:id\`), Carrito, Checkout, Login/Registro, Admin y \`*\` (404).
- Crear \`<ProtectedRoute />\` para restringir \`/admin\` únicamente a rol \`admin\`.

## Criterios de Aceptación (DoD)
- [ ] Navegación SPA fluida y redirección segura en rutas protegidas.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Migrar Layout y componentes atómicos (<Navbar />, <Footer />, <ProductCard />)',
    body: `## Objetivo
Componentizar la interfaz reutilizando estilos y mejorando la mantenibilidad.

## Rama sugerida
\`feat/react-components\`

## Tareas
- Crear \`<Navbar />\`, \`<Footer />\`, \`<ProductCard />\` y componentes de estado (\`<Loader />\`, \`<EmptyState />\`).
- Comunicación limpia mediante \`props\`.

## Criterios de Aceptación (DoD)
- [ ] Componentes reutilizables y responsivos.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Estado Global con Context API: AuthContext y CartContext',
    body: `## Objetivo
Gestionar sesión y carrito de forma global sin *prop drilling*.

## Rama sugerida
\`feat/react-context\`

## Tareas
- Implementar \`AuthContext\` (login, logout, usuario/rol, token persistido) y \`CartContext\` (agregar, quitar, cantidades, total, persistencia en \`localStorage\`).

## Criterios de Aceptación (DoD)
- [ ] Estado sincronizado entre Navbar, Catálogo, Detalle y Carrito.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Páginas Home, Catálogo (con filtros) y Detalle en React (useEffect)',
    body: `## Objetivo
Migrar la experiencia de navegación y búsqueda de productos a React declarativo.

## Rama sugerida
\`feat/react-catalog\`

## Tareas
- Consumir la API usando \`useEffect\` + \`useState\` con estados *loading* y *error*.
- Conectar filtros controlados en Catálogo y lectura de \`useParams()\` en Detalle.

## Criterios de Aceptación (DoD)
- [ ] Paridad funcional completa respecto a Sprint 3.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Páginas Login, Registro, Carrito y Checkout controlado en React',
    body: `## Objetivo
Implementar los flujos transaccionales y de acceso con formularios controlados.

## Rama sugerida
\`feat/react-auth-cart\`

## Tareas
- Formularios controlados (\`value\` + \`onChange\`) para Login/Registro y Checkout conectados a \`AuthContext\` y \`CartContext\`.

## Criterios de Aceptación (DoD)
- [ ] Validaciones claras y feedback visual al usuario.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Backoffice Admin en React (CRUD protegido por rol)',
    body: `## Objetivo
Migrar el panel de administración a React dentro de la ruta protegida \`/admin\`.

## Rama sugerida
\`feat/react-admin\`

## Tareas
- Tabla de productos y formularios controlados para crear, editar y eliminar ítems usando el token del \`AuthContext\`.

## Criterios de Aceptación (DoD)
- [ ] Operaciones CRUD reflejadas inmediatamente en estado y BD.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'M — medium'],
    title: '[Sprint 4] Despliegue Cloud: Backend (Render/Railway) y Frontend (Vercel/Netlify)',
    body: `## Objetivo
Publicar la aplicación Full-Stack en producción para la defensa del Demo Day.

## Rama sugerida
\`ops/deploy-prod\`

## Tareas
- Desplegar \`backend/\` en Render/Railway conectado a MongoDB Atlas con variables de entorno seguras.
- Desplegar \`frontend/frontend-react/\` en Vercel/Netlify configurando \`VITE_API_URL\` y rewrites SPA (para evitar 404 al recargar rutas).
- Configurar CORS productivo en Backend habilitando la URL pública del Frontend.

## Criterios de Aceptación (DoD)
- [ ] \`npm run build\` exitoso y flujo completo operativo en URLs públicas.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'feature', 'P0 — crítico', 'S — small'],
    title: '[Sprint 4] Documentación Cloud (Ley 25.326), deploy-checklist y Video de Respaldo Demo Day',
    body: `## Objetivo
Completar las evidencias finales y contingencia técnica previas al Demo Day.

## Rama sugerida
\`docs/sprint4-final-evidences\`

## Tareas
- Completar \`docs/sprint-4/deploy-checklist.md\`.
- Documentar en \`README.md\` raíz las URLs de producción, la **región geográfica de Data Centers** (Ley 25.326) y el enlace al video corto de respaldo técnico en producción.

## Criterios de Aceptación (DoD)
- [ ] \`README.md\` raíz completo y verificado.
- [ ] PR con \`Closes #ID\` y 2 aprobaciones.`,
  },
  {
    milestone: 'sprint-4',
    labels: ['sprint-4', 'video-review', 'P0 — crítico', 'S — small'],
    title: '[Sprint 4 — OBLIGATORIO] Entrega de Video Sprint Review 4 Final (12–15 min) y cierre de DEVLOG.md',
    body: `## Objetivo
Cerrar el **Sprint 4** y el año lectivo con el Sprint Review final respaldado por el \`DEVLOG.md\`.

## Tareas
- Completar \`docs/devlog/DEVLOG.md\` (sección Sprint 4 + \`ADR-004\` de React, Deploy y Ley 25.326).
- Grabar video de **12 a 15 minutos** (hablan **todos los integrantes**): evolución ágil del año, aportes finales, **recorrido funcional sobre la URL pública**, comparativa Vanilla vs. React y balance del proyecto.
- Publicar enlace en \`README.md\` raíz **y comentarlo en este Issue**.

## Criterios de Aceptación (DoD)
- [ ] Recorrido sobre URL en producción y participación de todos los integrantes.
- [ ] Link registrado en \`README.md\` y en este Issue.`,
  },
];
