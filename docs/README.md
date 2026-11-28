# Documentación del Proyecto (Programación II — 2027)

Este directorio organiza la documentación del proyecto por módulos/sprints, la Bitácora Técnica (`DEVLOG.md`/ADR) y las guías de Sprint Review.

## Qué tenés que completar

1. **Sprint 0 (Transversal)**: relevamiento del local, materiales base y `DEVLOG.md` inicial.
2. **Sprint 1 — Módulo 1 (U1–U2)**: wireframes, Figma, maquetado HTML/CSS responsive, `DEVLOG.md`/ADR y Sprint Review.
3. **Sprint 2 — Módulo 2 (U3–U4)**: backend core (Node.js, Express, MongoDB/Mongoose), API REST, `DEVLOG.md`/ADR y Sprint Review.
4. **Sprint 3 — Módulo 3 (U5–U6)**: integración Frontend-Backend en JavaScript vanilla (Fetch API), CORS, `DEVLOG.md`/ADR y Sprint Review.
5. **Sprint 4 — Módulo 4 (U7–U8)**: modernización a React (SPA con Router), deploy + Demo Day, `DEVLOG.md`/ADR final y Sprint Review.

## Estructura sugerida

- `devlog/`: Bitácora Técnica por Sprint (`DEVLOG.md`), ADRs (`adr-template.md`) y política de uso ético de IA (`README.md`).
- `sprint-review/`: plantilla, rúbrica y checklists para los videos de Sprint Review.
- `sprint-0/`: relevamiento, fotos y logo.
- `sprint-1/`: wireframes y recursos de diseño (Figma).
- `sprint-2/`: endpoints, modelos, pruebas con Postman/RestClient y entregables del backend.
- `sprint-3/`: consumo de API con Fetch, CRUD admin, carrito y evidencias de integración.
- `sprint-4/`: SPA con React, rutas protegidas, deploy y evidencias para Demo Day.

## Reglas simples

- Guardá archivos nombrados de forma clara (ej.: `foto-local-01.jpg`).
- Si usás imágenes, evitá archivos gigantes (mejor compresión moderada).
- Si usás documentos (PDF/Word/Docs), agregá el link o exportá el archivo dentro del sprint.
- Cada sprint debería tener un `README.md` de referencia (ya está creado) y un **resumen** de lo hecho (por ejemplo `reporte.md` o `resumen.md`).

## Documentos “anti-errores” (prioridad por sprint)

Para no saturar de lectura al inicio, lo específico de cada etapa está dentro de la carpeta del sprint:

- **Sprint 2**: `sprint-2/api-contract.md` — contrato recomendado de endpoints y formato de errores (útil también en Sprint 3/4 para integración).
- **Sprint 4**: `sprint-4/deploy-checklist.md` — checklist antes de publicar frontend y backend.

Documentos generales (útiles en varios sprints):

- `como-ejecutar.md`: quickstart para correr backend y front.
- `errores-comunes.md`: índice con enlaces a **errores típicos por sprint** (`sprint-N/errores-comunes.md`).
- `convencional-commits.md`: formato de commits exigido y cómo instalar hooks.

