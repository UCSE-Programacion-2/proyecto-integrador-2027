# Proyecto Integrador — Sprint 0: Configuración y Relevamiento

* **Módulo Asociado:** Transversal (Onboarding de Ingeniería y Producto)
* **Tema:** Infraestructura colaborativa, conformación operativa del equipo y elección de Cliente Real en Jujuy
* **Presentación del Enunciado:** `19/04/2027`
* **Fecha de Cierre (Entrega):** `03/05/2027` *(Duración: 2 semanas)*
* **Diagnóstico rápido:** ver **[errores-comunes.md](./errores-comunes.md)** (Classmoji.io, `README.md`, tablero y milestones)

---

## 1. Objetivo del Sprint

Establecer las bases del entorno de trabajo colaborativo y validar la viabilidad técnica del negocio elegido, dejando documentado el contexto real del comercio y su identidad visual (logo, fotos y referencias). Al finalizar este Sprint, el equipo debe funcionar como una unidad operativa con herramientas configuradas y un cliente real definido de la provincia de Jujuy.

---

## 2. Pautas de Viabilidad para el E-commerce (Requisitos para Aprobar)

Para que el proyecto sea aprobado por la cátedra, el negocio elegido debe cumplir **todos** los siguientes requisitos mínimos (**no se aceptan negocios genéricos ni ficticios**):

1. **Existencia Real:** debe ser un comercio o emprendimiento local de la provincia de **Jujuy** que posea, al menos, una red social activa o un local físico verificable.
2. **Complejidad del Catálogo:** el negocio debe permitir modelar al menos **3 categorías de productos** (ej. en indumentaria: *Remeras*, *Pantalones*, *Accesorios*).
3. **Variabilidad de Atributos:** los productos deben contar con atributos concretos que justifiquen una base de datos documental (`nombre`, `categoría`, `precio`, `stock`, `talle/medida/variante`, `descripción`, `imagen`, etc.).
4. **Potencial de Gestión (Admin / Backoffice):** el comercio debe tener procesos reales digitalizables mediante un **CRUD** (carga de nuevos productos, actualización de precios de temporada, control de stock, baja de artículos discontinuados).
5. **Disponibilidad de Activos:** el equipo debe poder relevar o fotografiar al menos **10 a 15 productos reales** y obtener (o proponer justificadamente) el **logo** del comercio.

> 🔒 **Recordatorio Ley 25.326 (Protección de Datos Personales):** relevá únicamente productos, catálogo público e identidad visual del comercio. Nunca subas al repositorio datos personales reales de clientes, empleados, facturación ni credenciales privadas.

---

## 3. Configuración del Repositorio y `README.md` Raíz

El archivo **[README.md](../../README.md)** en la raíz del repositorio es la cara del proyecto y actúa como el **"Panel de Control"** para el equipo docente. Debe quedar inicializado en la rama `main` con:

1. **Primera línea obligatoria:** enlace directo al tablero de `GitHub Projects` del equipo.
2. **Nombre del Equipo / Proyecto:** un nombre claro o creativo que los identifique.
3. **Integrantes:** apellido, nombre y enlace al perfil de GitHub de cada miembro.
4. **Ficha del Cliente Real:**
   * Nombre del comercio elegido en Jujuy.
   * Rubro (Gastronómico, Textil, Librería, Servicios, etc.).
   * Links a red/es social/es activas y/o ubicación en Google Maps del local físico.
   * Breve justificación técnica de por qué su catálogo es viable para un E-commerce con CRUD.

---

## 4. Documentación a Entregar Dentro de `docs/sprint-0/`

1. **`relevamiento.md`**
   * Resumen del local/emprendimiento (qué ofrece, público objetivo, modalidad de atención y horarios si aplica).
   * Problemas u oportunidades detectadas (entre 2 y 5) que el E-commerce ayudará a resolver.
   * Características operativas que impactan directamente en el diseño de la app (categorías, variantes de productos, retiro/envío, gestión de catálogo).
2. **`fotos/`**
   * Mínimo **5 fotos representativas** del local o sus productos reales (**ideal: 10 a 15 productos** livianos/comprimidos para usar luego en el catálogo).
   * Indicar en `relevamiento.md` qué aporta cada grupo de imágenes (ej.: *frente/cartelería*, *productos destacados*, *packaging*).
3. **`logo/`**
   * Archivo(s) del logo en `SVG` o `PNG` con fondo transparente (versión oficial si existe).
   * Si el emprendimiento aún no tiene logo formal: incluir una propuesta inicial con breve justificación de colores, estilo y tipografía.
4. **`extras/` *(Opcional recomendado)***
   * Paleta de colores relevada con códigos `HEX`.
   * Capturas de referencias visuales o inspiraciones de diseño para el Sprint 1.

---

## 5. Entregables Formales y Checklist del Sprint 0

* [ ] **Aceptación en Classmoji.io:** todo el equipo unido e incorporado al repositorio oficial provisto por la cátedra dentro de la organización `UCSE-Programacion-2` ([Unirse en Classmoji.io](https://app.classmoji.io/join/-UzFuwUd_cad5Igk)).
* [ ] **`README.md` Raíz Inicializado:** datos del equipo, ficha del cliente de Jujuy y link al tablero en la primera línea.
* [ ] **Tablero de `GitHub Projects` Configurado:** creado, público para docentes y estructurado con las columnas `Backlog`, `To Do`, `In Progress` y `Done`.
* [ ] **Hitos (`Milestones`) Cargados:** fechas de cierre 2027 registradas en el repositorio para los 4 Sprints siguientes:
  * Sprint 1: `17/06/2027`
  * Sprint 2: `09/08/2027`
  * Sprint 3: `27/09/2027`
  * Sprint 4 / Demo Day: `25/10/2027`
* [ ] **Carpeta `docs/sprint-0/` Completa:** `relevamiento.md`, `fotos/` y `logo/` con trazabilidad hacia las decisiones del Sprint 1.
* [ ] **Bitácora Técnica Inicializada:** sección de Sprint 0 completada en **[../devlog/DEVLOG.md](../devlog/DEVLOG.md)**.
* [ ] **Git Hooks Locales Activados *(Recomendado)*:** cada integrante ejecutó `node scripts/install-git-hooks.mjs` para validar **Conventional Commits** antes de cada commit.

### Criterio de Corrección
Se evalúa la viabilidad real del comercio elegido, el orden y completitud del entorno en GitHub (`README.md`, `GitHub Projects`, `Milestones`), la evidencia documental (`relevamiento.md`, fotos y logo) y que el relevamiento se traduzca en criterios accionables para maquetar en el Sprint 1.

---

## 6. Sprint Review en Video (Obligatorio)

Cada equipo debe entregar un video corto de **Sprint Review** respaldado por su `docs/devlog/DEVLOG.md`:

* **Duración sugerida:** 4 a 6 minutos.
* **Formato:** enlace público o no listado (`YouTube`, `Google Drive` con permisos de lectura o `Loom`) colocado en la tabla del `README.md` raíz.
* **Participación:** deben hablar **todos los integrantes** del equipo.

### Contenido Mínimo (Sprint 0)
1. Presentación del equipo y asignación de roles Scrum del Sprint:
   * Quién actuó como **Product Owner (PO)**.
   * Quién actuó como **Scrum Master (SM)**.
   * Quiénes asumieron tareas de relevamiento/desarrollo.
2. Qué hizo concretamente cada integrante para completar el relevamiento y la configuración inicial.
3. Evidencia en pantalla del repositorio, `README.md`, tablero `GitHub Projects` (columnas e issues iniciales) y `Milestones`.
4. Qué salió bien y debería mantenerse para el Sprint 1.
5. Qué costó más de lo esperado o generó bloqueos.
6. Acciones concretas de mejora para arrancar el Sprint 1.

### Recursos de Apoyo para el Sprint Review
* Plantilla sugerida: **[../sprint-review/sprint-review-template.md](../sprint-review/sprint-review-template.md)**
* Rúbrica de evaluación: **[../sprint-review/sprint-review-rubrica.md](../sprint-review/sprint-review-rubrica.md)**
* Checklist estudiantes: **[../sprint-review/sprint-review-checklist-estudiantes.md](../sprint-review/sprint-review-checklist-estudiantes.md)**
* Checklist docentes: **[../sprint-review/sprint-review-checklist-docentes.md](../sprint-review/sprint-review-checklist-docentes.md)**
