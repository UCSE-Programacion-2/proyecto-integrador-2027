# Bitácora Técnica (DEVLOG) y Decisiones de Arquitectura (ADR)

Esta carpeta centraliza la trazabilidad técnica individual y de equipo a lo largo de los Sprints del Proyecto Integrador, en línea con la competencia **CG8** (*Ética y responsabilidad profesional*) y el Resultado de Aprendizaje **RA9** (*Uso ético y crítico de IA y verificación de autoría*).

## ¿Para qué sirve la Bitácora Técnica?

1. **Trazabilidad individual real:** Permite evidenciar qué tareas asumió cada integrante, qué bloqueos resolvió y qué decisiones tomó antes de fusionar código.
2. **Uso ético y transparente de IA:** En el Proyecto Integrador **está permitido usar asistentes de IA Generativa** como aceleradores de productividad, siempre que su uso quede declarado, revisado y validado con criterio técnico.
3. **Respaldo del Sprint Review:** El `DEVLOG.md` funciona como el insumo escrito para grabar el video de **Sprint Review** (`docs/sprint-review/`) sin improvisar y con evidencias verificables.

## Recursos disponibles

1. **Bitácora por Sprint:** **[DEVLOG.md](./DEVLOG.md)**  
   - Se actualiza obligatoriamente al cierre de cada Sprint (Sprints 0 a 4) con la entrada de **todos los integrantes**.
2. **Plantilla de Decisión de Arquitectura (ADR):** **[adr-template.md](./adr-template.md)**  
   - Usar cuando el equipo toma una decisión técnica relevante (ej.: estructura de carpetas, esquema de MongoDB, estrategia de autenticación JWT, manejo de estado en React, arquitectura de despliegue).
   - Guardar cada ADR como `docs/devlog/adr-001-titulo-corto.md`, `adr-002-...`, etc., y enlazarlo desde `DEVLOG.md`.

## Regla de Oro sobre Uso de IA en el Proyecto Integrador

- **Permitido:** Usar IA para generar *boilerplate*, investigar errores, proponer casos de prueba, mejorar documentación o contrastar enfoques.
- **Obligatorio:** Completar la sección `## Uso de IA` en cada Pull Request y resumir en `DEVLOG.md` qué se aceptó, qué se modificó/corrigió y cómo se verificó su funcionamiento.
- **Prohibido:** *Copy-paste* ciego sin comprensión. En los Sprint Reviews y el Demo Day, cada estudiante debe poder explicar cualquier línea de código asociada a sus PRs.
