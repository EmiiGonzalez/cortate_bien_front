# Cortate Bien · Web

Antes de tocar código leé `.agents/skills/cortatebien-web/SKILL.md`. Si el cambio se ve en pantalla, también `.agents/skills/cortatebien-design/SKILL.md`.

| Área | Regla |
|---|---|
| Idioma | Código y textos en español. A la persona se le habla de vos |
| Datos | Sólo por `api` (`src/lib/api.ts`). Los tipos salen del contrato: `npm run tipos` |
| Permisos | Los da la API en `membresias[].permisos` y `turno.acciones`. La web sólo decide qué mostrar |
| Estado | Datos del servidor en React Query; filtros y pasos en la URL; lo demás, `useState` |
| Diseño | Colores y tamaños salen de `src/estilos.css`; controles, de `src/ui` |

Validar siempre con `npm run check` y mirando la pantalla a 375 px y en escritorio.
