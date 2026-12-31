# Cortate Bien · Web

Web de clientes y barberías: buscar, reservar, negociar horarios, agenda, equipo y señas con Mercado Pago.
React 19 · Vite 8 · Tailwind 4 · Node 24. Es instalable (PWA).

## Empezar

```bash
npm ci
cp .env.example .env
npm run dev        # http://localhost:5173, con la API en http://localhost:3000
```

La API se levanta desde `cortate_bien`; ahí están también las cuentas de ejemplo.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run check` | Tipos, lint y pruebas |
| `npm run build` | Compila a `dist/` |
| `npm run tipos` | Regenera `src/lib/api.d.ts` desde el `openapi.json` de la API |
| `npm run format` | Prettier |

## Publicar

Sitio estático (`vercel.json` ya tiene las redirecciones y cabeceras). Variables: ver `.env.example`.
`VITE_API_URL` es la dirección base, **sin** `/api/v1/` como en la versión anterior. La API tiene que incluir esta dirección en `CLIENT_URL`.

Reglas para escribir código: [AGENTS.md](AGENTS.md).
