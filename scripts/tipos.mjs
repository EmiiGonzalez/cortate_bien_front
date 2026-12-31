// Genera src/lib/api.d.ts a partir del openapi.json de la API, sin el prefijo /api/v2.
// Uso: npm run tipos [-- ruta/openapi.json]
import { readFileSync, writeFileSync } from 'node:fs';
import openapiTS, { astToString } from 'openapi-typescript';

const origen = process.argv[2] ?? '../cortate_bien/openapi.json';
const doc = JSON.parse(readFileSync(origen, 'utf8'));
doc.paths = Object.fromEntries(Object.entries(doc.paths).map(([ruta, v]) => [ruta.replace(/^\/api\/v2/, ''), v]));

// X-Cliente lo agrega el cliente HTTP en todos los pedidos.
for (const metodos of Object.values(doc.paths))
  for (const op of Object.values(metodos)) op.parameters = op.parameters?.filter((p) => p.in !== 'header');

const codigo = astToString(await openapiTS(doc, { rootTypes: false, alphabetize: true, enum: false }));
writeFileSync('src/lib/api.d.ts', `// Generado con \`npm run tipos\`. No editar a mano.\n${codigo}`);
console.log(`src/lib/api.d.ts actualizado desde ${origen}`);
