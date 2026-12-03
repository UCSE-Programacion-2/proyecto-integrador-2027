# Proyecto Integrador Anual 2027: Desarrollo Full Stack (MERN)

Bienvenido a la documentación oficial del **Proyecto Integrador Anual** de **Programación II (UCSE — Ciclo Lectivo 2027)**. Toda la especificación general y las consignas detalladas de cada Sprint viven directamente en esta plantilla para que el equipo cuente con una única fuente de verdad versionada junto a su código.

---

## 1. Objetivo del Proyecto

El objetivo principal es simular un entorno de trabajo real de la industria del software. A lo largo del año, cada equipo desarrollará una aplicación web tipo **E-commerce funcional** utilizando el stack **MERN (MongoDB, Express, React, Node.js)**, evaluando tanto la calidad técnica del producto como la metodología de ingeniería colaborativa (**Scrum + Git Flow + Uso Ético de IA**).

---

## 2. Temática, Alcance y Producto Mínimo Viable (MVP)

* **Cliente Real de Jujuy:** el proyecto debe basarse obligatoriamente en un **local comercial o emprendimiento real de la provincia de Jujuy, Argentina** (indumentaria, gastronomía, librería, tecnología, servicios con catálogo, etc.).
* **Investigación y Relevamiento:** el equipo debe relevar la identidad visual (logo, paleta de colores, tipografía), el catálogo real (mínimo 3 categorías y 10–15 productos con atributos variables) y las necesidades operativas del negocio.
* **Funcionalidades Núcleo del MVP Full-Stack:**
  1. **Gestión de Usuarios y Roles:** registro, inicio de sesión autenticado (`JWT` + `Bcrypt`) y diferenciación Cliente / Administrador.
  2. **Catálogo Dinámico:** visualización de productos reales desde MongoDB, detalle por ID, categorías y filtros.
  3. **Carrito de Compras:** adición/eliminación de ítems, persistencia y cálculo dinámico de subtotales y total.
  4. **Backoffice (Panel de Administración):** ABM / CRUD completo (alta, edición y baja de productos) protegido para rol administrador.
  5. **Checkout:** flujo y formulario de confirmación/simulación de orden de compra.

### Política de Anonimización y Protección de Datos (Ley 25.326)
1. **Anonimización:** toda base de datos de desarrollo, pruebas (`seed`) y despliegue público debe contener exclusivamente datos de usuarios ficticios, enmascarados o anonimizados.
2. **Consentimiento:** si excepcionalmente se requiriera información identificable de terceros, deberá contarse con consentimiento informado explícito y firmado.
3. **Despliegue Cloud:** al publicar en servicios externos (MongoDB Atlas, Render, Railway, Vercel, Netlify), el equipo debe documentar en su `README.md` y `DEVLOG.md` la ubicación geográfica de los servidores (*Data Centers*) y resguardar todas las claves mediante variables de entorno (`.env` fuera de Git).

---

## 3. Metodología de Trabajo: "Las 6 Reglas de Juego"

No se evalúan entregas aisladas, sino la evolución trazable del producto a través de **Sprints**. **Si no se cumple el flujo metodológico, el código no se corrige.**

1. **Gestión de Tareas (`GitHub Projects` — Backlog Pre-Cargado de 43 Issues):**
   * Al crearse el repositorio del equipo, el workflow de cátedra (`scripts/seed-issues.mjs`) pre-carga **43 Issues segmentados** (Sprints 0 a 4), **5 Milestones** y **16 Labels** estándar.
   * Todo el trabajo debe reflejarse en el tablero `GitHub Projects` enlazado en la primera línea del `README.md` raíz, vinculando estos Issues pre-cargados (sin inventar código fuera de ticket ni agrupar todo un Sprint en un único PR gigante).
   * **Regla de Oro:** *"Si no hay ticket en GitHub, ese código no existe"*. Nadie escribe código sin una Issue asignada en la columna `In Progress`.
2. **Control de Versiones (`Git Flow` + `Conventional Commits`):**
   * El repositorio oficial se distribuye mediante **Classmoji.io** dentro de la organización `UCSE-Programacion-2` con la rama `main` protegida (prohibido hacer commits directos a `main`).
   * **1 tarjeta = 1 rama** creada desde `main` (ej.: `feat/navbar-responsive`, `fix/login-error`, `chore/backend-setup`) respetando **[Conventional Commits](./convencional-commits.md)**.
3. **Integración y Trazabilidad (`Pull Requests`):**
   * Todo cambio ingresa a `main` mediante un **Pull Request (PR)** aprobado por al menos **2 compañeros de equipo** (*Code Review*).
   * **Requisito Excluyente:** la descripción del PR debe vincular su Issue con sintaxis nativa (`Closes #ID_del_Issue`). Un PR sin Issue vinculado se cierra sin corregir.
4. **Uso Ético y Declarado de Inteligencia Artificial (`CG8 / RA9`):**
   * A diferencia de los exámenes parciales, en el Proyecto Integrador **sí está permitido utilizar asistentes de IA Generativa** como herramienta profesional de productividad (boilerplate, debugging, refactorización, tests y documentación).
   * **Responsabilidad Total:** cada PR debe completar la sección obligatoria `## Uso de IA` detallando qué sugirió la IA y qué validó o corrigió manualmente el autor. No se acepta *copy-paste* acrítico: cada integrante es responsable de defender oralmente cualquier línea fusionada.
5. **Bitácora Técnica y Decisiones de Arquitectura (`DEVLOG.md` / ADR):**
   * En cada Sprint se actualiza **[devlog/DEVLOG.md](./devlog/DEVLOG.md)** registrando aportes individuales (con links a Issues/PRs), bloqueos resueltos, validación de IA y decisiones de arquitectura con **[devlog/adr-template.md](./devlog/adr-template.md)**.
6. **Sprint Reviews en Video (Obligatorios — Sprints 0 a 4 con Issue dedicado):**
   * Al cerrar cada Sprint, todo el equipo graba y entrega un video de **Sprint Review** (hablan todos los integrantes) siguiendo la guía, plantilla y checklists de **[sprint-review/](./sprint-review/README.md)**.
   * **Entrega formal:** además de registrar el link en la tabla del `README.md` raíz, el equipo **debe comentar el enlace en el Issue obligatorio de Video Sprint Review** (`[Sprint N — OBLIGATORIO] Entrega de Video Sprint Review N`) y cerrarlo.

---

## 4. Cronograma Oficial de Sprints 2027 (Hitos y Consignas)

El desarrollo se estructura en un Sprint inicial transversal y 4 Sprints técnicos alineados con los 4 Módulos del calendario académico 2027:

| Hito / Sprint | Módulo Asociado | Presentación | Fecha de Cierre | Foco y Entregables Clave | Consigna Detallada |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **Kickoff General** | Presentación Anual | `22/03/2027` | — | Conformación de equipos, reglas Scrum/Git Flow y ecosistema Classmoji.io. | Este documento |
| **Sprint 0** | Transversal | `19/04/2027` | `03/05/2027` | Configuración del repo, relevamiento de cliente real en Jujuy, tablero, milestones, `DEVLOG.md` inicial y Sprint Review 0 (4–6 min). | **[Abrir Sprint 0](./sprint-0/README.md)** |
| **Sprint 1** | Módulo 1 (U1–U2) | `03/05/2027` | `17/06/2027` | Wireframes/Figma, maquetado completo HTML5/CSS3 Responsive (7 vistas, WCAG 2.2 AA), deploy estático, `DEVLOG.md` y Sprint Review 1 (6–8 min). | **[Abrir Sprint 1](./sprint-1/README.md)** |
| **Sprint 2** | Módulo 2 (U3–U4) | `17/06/2027` | `09/08/2027` | API REST en Node.js + Express (MVC), MongoDB/Mongoose, Auth (`Bcrypt` + `JWT`), colección Postman/Thunder, `DEVLOG.md` y Sprint Review 2 (8–10 min). | **[Abrir Sprint 2](./sprint-2/README.md)** |
| **Sprint 3** | Módulo 3 (U5–U6) | `09/08/2027` | `27/09/2027` | Integración Front-Back en JS Vanilla (`fetch`, DOM dinámico, `CORS`, sesión, carrito y CRUD Admin), `DEVLOG.md` y Sprint Review 3 (10–12 min). | **[Abrir Sprint 3](./sprint-3/README.md)** |
| **Sprint 4 & Demo Day** | Módulo 4 (U7–U8) | `27/09/2027` | **Demo Day `25/10/2027`** | Migración a React SPA (Vite, Hooks, Router, rutas protegidas, Context), deploy Cloud (Render + Vercel), `DEVLOG.md` final y Sprint Review 4 (12–15 min). | **[Abrir Sprint 4](./sprint-4/README.md)** |

---

## 5. Esquema de Evaluación y Calificación (30% de la Materia)

El Proyecto Integrador representa el **30% de la calificación final de Programación II**. Su nota interna (`0 a 100%`) se construye de forma continua y simétrica en **5 instancias de 20% cada una**:

| Instancia Evaluativa | Peso | Qué se evalúa |
| :--- | :---: | :--- |
| **1. Sprint 1 — Prototipado & UI Estática (Módulo 1)** | **20%** | Fidelidad con el comercio real, HTML5 semántico, CSS Responsive Mobile-First, WCAG 2.2 AA, Git Flow/PRs, `DEVLOG.md` y Sprint Review 1. |
| **2. Sprint 2 — Backend Core & API REST (Módulo 2)** | **20%** | Arquitectura MVC, esquemas Mongoose con validaciones, Auth JWT/Bcrypt, códigos HTTP, colección de pruebas, `DEVLOG.md` y Sprint Review 2. |
| **3. Sprint 3 — Integración JS Vanilla (Módulo 3)** | **20%** | Consumo real con `fetch`, renderizado DOM sin datos hardcodeados, CORS, carrito funcional, CRUD Admin, `DEVLOG.md` y Sprint Review 3. |
| **4. Sprint 4 — Modernización React & Deploy (Módulo 4)** | **20%** | Componentización en React, Hooks (`useState`/`useEffect`/`Context`), React Router + rutas protegidas, deploy Cloud operativo, `DEVLOG.md` y Sprint Review 4. |
| **5. Presentación Final (Demo Day `25/10`) y Trazabilidad** | **20%** | Pitch y demostración en vivo sobre URL pública, defensa oral individual, equidad en commits/Code Reviews y declaración ética de IA. |
| **TOTAL PROYECTO INTEGRADOR** | **100%** | *(Equivalente al 30% de la nota definitiva de la asignatura)* |

### Condiciones de Aprobación
* **Integración Continua:** el paso del Sprint 3 al Sprint 4 es crítico; la conexión Frontend-Backend debe estar operativa en JS Vanilla antes de migrar a React.
* **Defensa y Nota Individual:** aunque el producto sea grupal, la aprobación es individual. Un integrante puede desaprobar si no demuestra comprensión del código de su equipo o carece de trazabilidad real en GitHub Projects, PRs, `DEVLOG.md` y Sprint Reviews.

---

## 6. Mapa de Carpetas y Documentación Anti-Errores

### Estructura de `docs/` y del Repositorio
* `../backend/`: servidor API REST (Node.js + Express + Mongoose) — **Sprint 2 y 3**.
* `../frontend/frontend-vanilla/`: maquetado estático (**Sprint 1**) e integración JS nativo (**Sprint 3**). *(No borrar al pasar a React).*
* `../frontend/frontend-react/`: aplicación SPA con React + Vite (**Sprint 4**).
* `./devlog/`: Bitácora Técnica (`DEVLOG.md`), plantilla ADR (`adr-template.md`) y guía de declaración de IA.
* `./sprint-review/`: plantilla, rúbrica y checklists para estudiantes y docentes.
* `./sprint-0/` a `./sprint-4/`: consignas completas, guías de archivos y entregables documentales de cada etapa.

### Guías Rápidas y Documentos "Anti-Errores"
* **[como-ejecutar.md](./como-ejecutar.md)**: quickstart para levantar backend/frontend y guía práctica de ramas y PRs.
* **[convencional-commits.md](./convencional-commits.md)**: formato de commits exigido y cómo activar los git hooks locales (`node scripts/install-git-hooks.mjs`).
* **[errores-comunes.md](./errores-comunes.md)**: índice central de diagnóstico rápido con enlaces a los errores típicos de cada Sprint (`sprint-0` a `sprint-4`).
* **[sprint-2/api-contract.md](./sprint-2/api-contract.md)**: contrato estándar de endpoints, respuestas JSON y códigos de error para alinear Backend y Frontend.
* **[sprint-4/deploy-checklist.md](./sprint-4/deploy-checklist.md)**: lista de verificación previa al despliegue en Render/Railway y Vercel/Netlify.

### Reglas de Orden Documental
* Nombrá los archivos de forma clara y en minúsculas con guiones (ej.: `foto-local-01.jpg`, `adr-01-estructura-catalogo.md`).
* Optimizá las imágenes antes de subirlas al repositorio (evitá fotos crudas de varios megabytes).
