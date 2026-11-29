# Proyecto Integrador — Sprint 4: Modernización (React), Deploy & Demo Day

* **Módulo Asociado:** Módulo 4 — Interfaces Modernas (React/SPA) e Integración Full-Stack (Unidades 7 y 8)
* **Presentación del Enunciado:** `27/09/2027`
* **Fecha de Cierre y Defensa Final (`Demo Day`):** **Lunes `25/10/2027`**
* **Ponderación:** `20%` Sprint 4 (React + Deploy) + `20%` Presentación Final Demo Day y Trazabilidad Anual
* **Carpeta de código a trabajar:** `frontend/frontend-react/` + configuración Cloud de `backend/`
* **Documentación clave antes de publicar:**
  * **[deploy-checklist.md](./deploy-checklist.md)** — lista de verificación paso a paso antes de subir Backend y Frontend a producción.
  * **[errores-comunes.md](./errores-comunes.md)** — soluciones a fallos típicos de variables `VITE_`, rutas 404 al recargar una SPA, CORS en producción y errores de `npm run build`.

---

## 1. Objetivo del Sprint

Este es el Sprint final del año. El objetivo doble es **migrar y profesionalizar** la aplicación dejando atrás la manipulación imperativa del DOM para construir una **Single Page Application (`SPA`) escalable en React (Vite)**, y **desplegar el ecosistema Full-Stack en la nube (`Deploy`)** para defenderlo en vivo durante el **Demo Day (`25/10/2027`)**.

> ⚠️ **Regla de Oro de Refactorización (No borrar el legado):**
> Muchos equipos intentan "copiar y pegar" el código imperativo del Sprint 3 dentro de React: **eso no funciona**. React exige pensar de manera declarativa en **Componentes, Props, Estado y Ciclo de Vida**.
> * **Prohibido borrar `frontend/frontend-vanilla/`:** mantengan intacta la implementación Vanilla del Sprint 3 como referencia comparativa y construyan la nueva aplicación limpia dentro de **`frontend/frontend-react/`** consumiendo exactamente el mismo contrato de API del Backend.

---

## 2. Requerimientos Técnicos

### A. Componentización y Enrutamiento (`SPA`)
1. **Navegación sin recargas (`React Router DOM`):** implementar enrutamiento declarativo en el cliente (`<Routes>`, `<Route>`, `<Link>`, `<Outlet>`).
2. **Atomización en Componentes Reutilizables:** descomponer la interfaz en piezas claras y mantenibles (ej.: `<Navbar />`, `<ProductCard />`, `<CartItem />`, `<Footer />`, `<ProtectedRoute />`).
3. **Flujo de Datos con `Props`:** comunicación limpia de componentes padres a hijos manteniendo paridad funcional con `frontend-vanilla` (estados *loading*, *error* y *empty*).
4. **Rutas Protegidas (`Admin / Backoffice`):** restringir el acceso a las vistas del Dashboard / CRUD completo únicamente a usuarios autenticados con rol `admin`.

### B. Gestión de Estado y Efectos (`Hooks`)
1. **`useState`:** formularios controlados, filtros e interacciones locales de interfaz.
2. **`useEffect` (y Custom Hooks si aplica):** consumo asíncrono de endpoints de la API reemplazando la lógica imperativa del Sprint 3.
3. **Estado Global (`Context API` / `useReducer`):** recomendado para gestionar de forma limpia el estado global del **Carrito de Compras** y/o la **Sesión de Autenticación** sin caer en *Prop Drilling*, sincronizando con `localStorage`.

### C. Despliegue Full-Stack en Producción (`Cloud Deploy`)
El proyecto **no puede vivir únicamente en `localhost`**:
1. **Backend en la Nube:** desplegar la API Node/Express conectada a MongoDB Atlas en **Render**, **Railway** o plataforma equivalente.
2. **Frontend en CDN:** desplegar `frontend/frontend-react` en **Vercel** o **Netlify** (configurando regla de *rewrite* hacia `index.html` para soportar rutas SPA).
3. **Variables de Entorno y Seguridad (Ley 25.326):**
   * Configurar secretos en el panel del proveedor Cloud (`MONGO_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `VITE_API_URL`) sin hardcodear `http://localhost` en producción.
   * Documentar en el `README.md` raíz y en `DEVLOG.md` la **región geográfica de los Data Centers** utilizados (MongoDB Atlas, Render/Railway, Vercel/Netlify) conforme a la cláusula de transferencia internacional de la **Ley 25.326**.

---

## 3. Backlog Sugerido (`1 Tarjeta = 1 Rama`)

| Historia de Usuario / Tarea (Card) | Rama Sugerida (Git Branch) | Criterio de Aceptación (Definition of Done) |
| :--- | :--- | :--- |
| Inicializar y Limpiar Vite + React | `chore/react-init` | Proyecto en `frontend/frontend-react/` corriendo con linters y estructura de carpetas base. |
| Migrar Layout Base a Componentes | `feat/react-layout` | `<Navbar />` y `<Footer />` reutilizables con estilos adaptativos consistentes. |
| Configurar React Router y Rutas | `feat/react-routing` | Navegación SPA fluida entre Home, Catálogo, Detalle, Carrito, Login, Checkout, Admin y 404. |
| Migrar Catálogo y Detalle (`useEffect`) | `feat/react-catalog` | Consumo real de API mapeando `<ProductCard />` con manejo de *loading* y errores. |
| Estado Global de Carrito y Sesión | `feat/react-context` | `CartContext` / `AuthContext` operativos desde cualquier pantalla y persistidos en Storage. |
| Formularios Controlados y Rutas Admin | `feat/react-auth-admin` | Login/Registro y CRUD completo de Backoffice protegidos por `<ProtectedRoute />`. |
| Despliegue Full-Stack a Producción | `ops/deploy-prod` | Frontend en Vercel/Netlify hablando con Backend en Render/Railway + CORS productivo validado. |

---

## 4. Guía Paso a Paso de Archivos a Trabajar (Sprint 4)

| Paso | Archivo / Carpeta | ¿Qué deben hacer? | Resultado esperado |
| :---: | :--- | :--- | :--- |
| **1** | `frontend/frontend-react/package.json` | Configurar dependencias (`react-router-dom`, etc.) y verificar scripts `dev`, `build` y `lint`. | Base moderna lista para compilar sin warnings. |
| **2** | `frontend/frontend-react/src/main.jsx` | Envolver la aplicación con `<BrowserRouter>` y proveedores de contexto globales. | Punto de entrada limpio y escalable. |
| **3** | `frontend/frontend-react/src/App.jsx` | Declarar el layout común y el árbol de rutas públicas y protegidas (`admin`). | Navegación SPA completa sin recargas de página. |
| **4** | `frontend/frontend-react/src/components/` | Construir componentes atómicos y reutilizables (`Navbar`, `Footer`, `ProductCard`, `ProtectedRoute`). | Código modular y sin duplicación visual. |
| **5** | `frontend/frontend-react/src/pages/` | Implementar vistas `Home`, `Catalog`, `ProductDetail`, `Cart`, `Checkout`, `Login`, `Admin`, `NotFound`. | Paridad total de flujos de negocio respecto a Vanilla. |
| **6** | `frontend/frontend-react/src/context/` | Implementar `CartContext.jsx` y/o `AuthContext.jsx` (`useContext` / `useReducer`). | Estado compartido accesible sin *prop drilling*. |
| **7** | `frontend/frontend-react/src/services/api.js` | Consumir endpoints usando `import.meta.env.VITE_API_URL` y token `Bearer`. | Conexión portable entre entorno local y nube. |
| **8** | `frontend/frontend-react/.env.example` | Documentar `VITE_API_URL=https://tu-api.onrender.com/api` (sin secretos privados en el cliente). | Despliegue reproducible en Vercel/Netlify. |
| **9** | `README.md` *(raíz del repositorio)* | Publicar las URLs productivas finales, región Cloud (Ley 25.326), video respaldo y Sprint Reviews. | Entrega anual cerrada y lista para el tribunal. |

### Checklist Técnico Obligatorio Previo al Demo Day
* [ ] `frontend/frontend-react` compila localmente con `npm run build` **sin errores**.
* [ ] URL pública de **Frontend** accesible desde cualquier navegador/dispositivo (sin dar 404 al refrescar rutas internas).
* [ ] URL pública de **Backend** respondiendo endpoints reales sobre MongoDB Atlas con CORS restringido/configurado correctamente.
* [ ] `frontend/frontend-vanilla` conservado intacto en el repositorio.
* [ ] `README.md` raíz, tablero `GitHub Projects` (tarjetas en `Done`) y `docs/devlog/DEVLOG.md` completamente al día.

---

## 5. El `Demo Day` (Defensa Final — Lunes `25/10/2027`)

La defensa anual del Proyecto Integrador adopta el formato profesional de **Pitch de Producto + Auditoría Técnica en Vivo** frente a la cátedra y sus compañeros:

* **Duración por equipo:** 20 a 30 minutos (incluyendo ronda de preguntas individuales del tribunal).
* **Demo en Vivo sobre Producción:** se realiza **obligatoriamente desde la URL pública desplegada** (prohibido usar `localhost` salvo caída global verificable del proveedor Cloud).
* **Flujo mínimo obligatorio a demostrar en vivo:**
  1. Registrar un usuario nuevo e iniciar sesión.
  2. Explorar el catálogo real del comercio de Jujuy, filtrar/buscar un producto y ver su detalle.
  3. Agregar productos al carrito, ajustar cantidades y simular el checkout de compra.
  4. Demostrar persistencia real (cerrar/recargar navegador y verificar sesión/carrito/datos en BD).
  5. Ingresar con rol `admin` a la ruta protegida del Backoffice y ejecutar una acción real del CRUD en producción.
* **Defensa Individual:** cualquier integrante puede ser consultado sobre cualquier módulo (Frontend, Backend, integración o decisiones documentadas en `DEVLOG.md` y en la sección `## Uso de IA` de sus PRs).

---

## 6. Entregables Finales para Cerrar el Proyecto

1. **Repositorio Final en GitHub** con `README.md` raíz actualizado (URLs productivas de Frontend y Backend, integrantes, links a todos los Sprint Reviews y región de servidores Cloud).
2. **Tablero `GitHub Projects` Finalizado:** todas las historias comprometidas cerradas en la columna `Done`.
3. **Bitácora Técnica (`docs/devlog/DEVLOG.md`)** completa desde el Sprint 0 hasta el Sprint 4, incluyendo ADRs de migración a React/Deploy y cumplimiento Ley 25.326.
4. **Video Corto de Respaldo Técnico:** grabación breve navegando el flujo principal en producción (contingencia ante cortes de conectividad en el aula el día del Demo Day).
5. **Sprint Review Final en Video (Sprint 4)** detallado a continuación.

---

## 7. Sprint Review Final en Video (Obligatorio)

Cada equipo debe entregar su video de **Sprint Review Final** como cierre del Módulo 4 / Sprint 4, respaldado por `docs/devlog/DEVLOG.md`:

* **Duración sugerida:** 12 a 15 minutos.
* **Formato:** link público o no listado (`YouTube`, `Drive` o `Loom`) registrado en el `README.md` raíz.
* **Participación:** deben hablar **todos los integrantes**.

### Contenido Mínimo (Sprint 4)
1. Roles Scrum del Sprint (**PO**, **SM** y **Dev Team**) y balance de cómo evolucionó la madurez ágil del equipo desde el Sprint 0.
2. Qué construyó cada integrante en el cierre anual (componentes React, Context, rutas protegidas, pipelines de deploy, QA y documentación).
3. **Recorrido funcional sobre la URL pública en producción** mostrando los flujos críticos de cliente y administrador.
4. Comparativa arquitectónica breve: qué mejoró al migrar de `frontend-vanilla` (DOM imperativo) a `frontend-react` (componentes declarativos y Hooks).
5. Balance global del producto: qué objetivos del comercio real de Jujuy se alcanzaron y qué quedaría como *roadmap* futuro.
6. Prácticas de ingeniería que funcionaron bien y errores/aprendizajes clave que les deja el año.
7. Plan de mejora profesional: qué harían distinto desde el día 1 en su próximo proyecto de software real.

### Recursos Comunes
* Plantilla sugerida: **[../sprint-review/sprint-review-template.md](../sprint-review/sprint-review-template.md)**
* Rúbrica de evaluación: **[../sprint-review/sprint-review-rubrica.md](../sprint-review/sprint-review-rubrica.md)**
* Checklist estudiantes: **[../sprint-review/sprint-review-checklist-estudiantes.md](../sprint-review/sprint-review-checklist-estudiantes.md)**
* Checklist docentes: **[../sprint-review/sprint-review-checklist-docentes.md](../sprint-review/sprint-review-checklist-docentes.md)**
