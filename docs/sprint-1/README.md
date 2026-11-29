# Proyecto Integrador — Sprint 1: Prototipado & UI (Frontend Estático)

* **Módulo Asociado:** Módulo 1 — Maquetación y Diseño Web Adaptativo (Unidades 1 y 2)
* **Presentación del Enunciado:** `03/05/2027`
* **Fecha de Cierre (Entrega / Review):** `17/06/2027`
* **Ponderación:** `20%` de la calificación total del Proyecto Integrador
* **Carpeta de código a trabajar:** `frontend/frontend-vanilla/`
* **Diagnóstico rápido:** ver **[errores-comunes.md](./errores-comunes.md)** (rutas relativas de assets, deploy estático y enlaces entre páginas)

---

## 1. Objetivo del Sprint

El objetivo de este primer Sprint técnico no es únicamente diseñar y maquetar las pantallas, sino consolidar un **flujo de colaboración profesional**. Al finalizar el Sprint, el equipo deberá contar con:
1. Los wireframes, prototipo en Figma y decisiones de interfaz documentadas en `docs/sprint-1/`.
2. La estructura visual completa del E-commerce maquetada en `frontend/frontend-vanilla/` (HTML5 + CSS3 responsive, **sin lógica JavaScript compleja aún**), fiel a la identidad del cliente real de Jujuy y desplegada en una URL estática pública.

> ⚠️ **Condición Excluyente de Aprobación (Trazabilidad):**
> En este Sprint se audita rigurosamente el proceso de trabajo. **No se aceptan commits directos a `main` ni código que no esté asociado a una Issue o tarjeta en `GitHub Projects`.**
> **Regla de Oro:** *"Si no hay Issue en GitHub, ese código no existe"*.

---

## 2. Requerimientos Metodológicos

* **Repositorio Oficial (Classmoji.io + `UCSE-Programacion-2`):**
  * Trabajen exclusivamente sobre el repositorio oficial del equipo generado desde **Classmoji.io** (no creen repositorios paralelos fuera de la organización).
* **Reglas de Protección de Rama (`Hard-Constraints`):**
  * La rama `main` está bloqueada para commits directos (si intentan hacer `git push origin main`, el servidor rechazará el push).
  * Para fusionar cambios a `main`, todo **Pull Request (PR)** exige obligatoriamente:
    1. Enlace al Issue que resuelve (`Closes #ID_del_Issue`).
    2. Sección `## Uso de IA` completada con honestidad y detalle de validación manual (`CG8 / RA9`).
    3. Aprobación (**Approve / Code Review**) de al menos **2 compañeros de equipo**.
* **Tablero Vinculado:**
  * El enlace al tablero `GitHub Projects` debe figurar en la **primera línea** del `README.md` raíz del repositorio.

---

## 3. Diseño Previo y Documentación en `docs/sprint-1/`

Antes o en paralelo al código HTML/CSS, documenten en esta carpeta el puente entre el relevamiento (Sprint 0) y la interfaz:

1. **`figma/`**
   * Link al archivo colaborativo de Figma y exportaciones/capturas de al menos las 3 pantallas principales.
   * Si definen tokens/variables visuales (colores, tipografías, espaciados), dejen asentados sus nombres.
2. **`wireframes/`**
   * Wireframes exportados por pantalla (`PNG` o `PDF`, mínimo 1 por vista principal).
3. **`decisiones-ui.md`**
   * Componentes principales (cards de producto, navbar, formularios, tablas), paleta de colores (basada en el comercio real), tipografías y criterios de accesibilidad **WCAG 2.2 Nivel AA** (contraste suficiente, estados `:focus-visible`, textos alternativos `alt` y `label` asociados en formularios).
4. **`flujo/`**
   * Mapa de navegación entre vistas (flujo de cliente comprador vs. acceso al panel administrador).
5. **`resumen-sprint-1.md`**
   * 1 párrafo de síntesis de logros, 3 decisiones clave justificadas y 3 riesgos técnicos a cuidar en los Sprints siguientes.

---

## 4. Requerimientos Técnicos (`frontend/frontend-vanilla/`)

Se debe construir el "esqueleto" visual navegable del E-commerce utilizando **HTML5 Semántico** y **CSS3 moderno** (Variables CSS, Flexbox y CSS Grid; se permite **Tailwind CSS** o Bootstrap si el equipo ya domina CSS base). El diseño debe ser **Responsive (`Mobile First`)** y cumplir pautas **WCAG 2.2 AA**.

### Las 7 Vistas Obligatorias
1. 🏠 **Landing Page (`Home`):** Navbar, Banner/Hero principal, sección de productos "Destacados" y Footer.
2. 📋 **Catálogo (`Listado`):** grilla adaptativa de productos reales del comercio con panel de filtros laterales o superiores (solo visuales en esta etapa).
3. 🔍 **Detalle de Producto:** fotografía principal, descripción, atributos (ej. talle/variante), precio y botón visual *"Agregar al Carrito"*.
4. 🛒 **Carrito de Compras:** tabla o lista responsiva estática con 2 o 3 productos reales de ejemplo y resumen de compra.
5. 👤 **Checkout (y Login/Registro visual):** formulario maquetado de datos de contacto/envío, confirmación y vistas visuales de acceso.
6. 📄 **Página `404`:** vista limpia de *"Página no encontrada"* con retorno al Home.
7. ⚙️ **Panel de Administración (`Backoffice`):** tabla maquetada para listar el inventario con botones visuales de *"Editar"* y *"Eliminar"*, más formulario (en modal o vista dedicada) para *"Crear Producto"*.

---

## 5. Backlog Sugerido (`1 Tarjeta = 1 Rama`)

Para aprobar la metodología, el tablero debe reflejar al menos las siguientes tarjetas movidas a través del flujo de trabajo:

| Título de la Tarjeta (Card) | Rama Sugerida (Git Branch) | Criterio de Aceptación (Definition of Done) |
| :--- | :--- | :--- |
| Configuración Inicial y Estructura | `chore/initial-setup` | Estructura base en `frontend/frontend-vanilla/`, `.gitignore` y `README.md` completo. |
| Definir Guía de Estilos y Tokens | `design/style-guide` | Archivo `variables.css` con paleta del comercio, tipografías y escala de espaciados. |
| Maquetar Navbar & Footer Base | `feat/layout-base` | Header y Footer semánticos y responsivos visibles y consistentes en todas las vistas HTML. |
| Maquetar Home Page y Catálogo | `feat/ui-home` | Hero/Banner, productos destacados y grilla de catálogo con enlaces HTML funcionando. |
| Maquetar Detalle de Producto | `feat/ui-detail` | Vista de producto con imagen, atributos reales y botón de compra maquetado. |
| Maquetar Carrito de Compras | `feat/ui-cart` | Resumen de ítems y totales legible tanto en móvil como en escritorio. |
| Maquetar Checkout y Acceso | `feat/ui-checkout` | Formularios de envío/confirmación y login/registro accesibles (`<label>`, `required`, tipos HTML5). |
| Maquetar Backoffice Admin y 404 | `feat/ui-admin-404` | Tabla de gestión CRUD visual, formulario de alta de producto y pantalla 404 navegable. |

---

## 6. Flujo de Trabajo Obligatorio (Paso a Paso)

Para resolver cualquier tarjeta del Backlog, cada integrante debe ejecutar este ciclo sin saltear pasos:

1. **En el Tablero (`GitHub Projects`):** asignarse la Issue correspondiente y moverla a `In Progress`.
2. **En Git Local:** actualizar `main` y crear la rama de la tarea:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/ui-home
   ```
3. **Codificar con Commits Atómicos:** realizar commits pequeños y descriptivos con formato *Conventional Commits*:
   ```bash
   git commit -m "feat: maqueta seccion hero y destacados en home"
   ```
4. **En GitHub (Pull Request):** subir la rama (`git push -u origin feat/ui-home`) y abrir un **PR hacia `main`** incluyendo `Closes #ID_del_Issue` y la declaración `## Uso de IA`.
5. **Code Review y Merge:** al menos **2 compañeros** revisan el código y la vista en navegador, dejan su aprobación y realizan el *Merge*.

---

## 7. Entregables Formales del Sprint 1

El día del cierre **no se entrega ningún archivo `.zip`**. Todo se audita sobre GitHub y la entrega incluye:

1. **Repositorio en GitHub** con las 7 vistas maquetadas y los **Pull Requests cerrados y revisados** como evidencia de trabajo en ramas.
2. **Tablero `GitHub Projects`** actualizado y accesible para la cátedra.
3. **Documentación de diseño** completa dentro de `docs/sprint-1/` (Figma, wireframes, decisiones UI, flujo y resumen).
4. **URL del Deploy Estático** activa (`GitHub Pages`, `Vercel` o `Netlify`) para navegar todas las vistas online.
5. **Bitácora Técnica (`docs/devlog/DEVLOG.md`)** actualizada con los aportes individuales, validación de IA y ADR de interfaz del Módulo 1.

---

## 8. Sprint Review en Video (Obligatorio)

Cada equipo debe entregar su video de **Sprint Review** como cierre del Módulo 1 / Sprint 1, respaldado por `docs/devlog/DEVLOG.md`:

* **Duración sugerida:** 6 a 8 minutos.
* **Formato:** link público o no listado (`YouTube`, `Drive` o `Loom`) registrado en el `README.md` raíz y en la entrega.
* **Participación:** deben hablar **todos los integrantes**.

### Contenido Mínimo (Sprint 1)
1. Roles del Sprint (**PO**, **SM** y **Dev Team**) y cómo organizaron la división de pantallas.
2. Qué hizo cada integrante con evidencia concreta (Issues, ramas, PRs revisados y aportes en Figma/HTML/CSS).
3. Compromiso inicial del Sprint vs. alcance realmente completado, mostrando la **URL pública del deploy estático** navegable en móvil y desktop.
4. Decisiones importantes de UI/UX y accesibilidad y su justificación respecto al comercio real de Jujuy.
5. Qué salió bien en el equipo y se debe sostener.
6. Qué salió mal (conflictos CSS, estimaciones, rutas en el deploy, coordinación) y cómo lo corregirán en el Sprint 2.
7. Riesgos e interrogantes detectados de cara al modelado de datos y Backend del Sprint 2.

### Recursos Comunes
* Plantilla sugerida: **[../sprint-review/sprint-review-template.md](../sprint-review/sprint-review-template.md)**
* Rúbrica de evaluación: **[../sprint-review/sprint-review-rubrica.md](../sprint-review/sprint-review-rubrica.md)**
* Checklist estudiantes: **[../sprint-review/sprint-review-checklist-estudiantes.md](../sprint-review/sprint-review-checklist-estudiantes.md)**
* Checklist docentes: **[../sprint-review/sprint-review-checklist-docentes.md](../sprint-review/sprint-review-checklist-docentes.md)**
