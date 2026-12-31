---
name: cortatebien-web
description: "Usar al trabajar en la web de Cortate Bien (cortate_bien_front): páginas React, rutas, sesión, consultas a la API, formularios, turnos, agenda, panel de la barbería, mapa, avisos push, PWA y pruebas."
---

# Web de Cortate Bien

Una sola web para clientes y barberías. La administración de la plataforma vive en otro repo (`cortate_bien_admin`).

## Mapa

```text
src/
├── rutas.tsx       todas las rutas, con su guarda y su permiso
├── marcos/         encabezado, panel lateral, avisos y guardas
├── paginas/        una por ruta: cliente/, cuenta/, panel/ y las públicas
├── componentes/    piezas de producto (turno, agenda, mapa, diálogos)
├── ui/             controles sin conocimiento del negocio
├── lib/            api, sesión, formato, validaciones y cálculos puros
└── sw.ts           precarga, fotos y avisos push
```

## Datos

- `api.useQuery('get', '/ruta', { params })` y `api.useMutation('post', '/ruta')`. Fuera de React, `http`. No se usa `fetch` directo.
- Después de escribir: `invalidar('turnos', 'resumen')`, que vuelve a pedir lo que tenga ese texto en la ruta. Lo que cambian otras personas llega solo por `lib/vivo.ts`.
- Cargando, error y reintento los resuelve `<Consulta de={consulta}>`. Si no hay nada que mostrar, `<Vacio>` con una acción.
- Un error de la API ya trae un mensaje para la persona: `onError: avisarError`. Para decidir según el caso, `codigoDe(e)`; nunca comparar el mensaje.
- `noExiste(consulta.error)` muestra la página 404 cuando el recurso no existe o es de otro.

## Sesión

El access token está sólo en memoria y el refresh en una cookie que JavaScript no lee. `lib/api.ts` renueva una vez y repite el pedido; sólo un 401 de la renovación cierra la sesión. No guardar tokens ni datos personales en `localStorage`.

## Turnos

- Los botones salen de `turno.acciones`. No deducir permisos del estado ni del rol.
- `AccionesTurno` es el único lugar que confirma, propone, asigna o cancela. Textos y colores de estado, en `lib/turnos.ts`.
- `servicioIds: []` en un barbero significa que hace todos: usar `hace()`. `horarios: []` significa el horario del local.
- Las horas se muestran en la zona de la barbería con `lib/formato.ts`. No usar `new Date().getHours()` ni `toLocaleString`.

## Formularios

`react-hook-form` + `zod` con los validadores de `lib/validar.ts`, que tienen los mismos límites que la API. Vacío en un dato opcional se manda como `null` con `oNulo`.

## Agregar una página

1. Archivo en `paginas/` con `export default` y `useTitulo`.
2. Ruta en `rutas.tsx` con `pagina('ruta', () => import(...))`. Si es del panel, dentro de `<ConPermiso de={[...]}>` y en el menú de `marcos/marco-panel.tsx`.
3. Filtros y pestañas en la URL con `useFiltros`.
4. Si hay cálculo, función pura en `lib/` con prueba.

## React

- El compilador de React está activo en el lint: sin `useMemo` ni `useCallback` por costumbre, sin `setState` dentro de un efecto, sin `Date.now()` al dibujar (`useAhora`).
- Un efecto nunca devuelve el resultado de una llamada: `scrollIntoView` y `scrollTo` devuelven una promesa en Chrome y rompen la pantalla.

## Validar

`npm run check`, `npm run build` y mirar la pantalla con la API local y las cuentas demo.

## Rechazar cuando

- [ ] Hay un color, tamaño de letra o radio escrito a mano que ya existe en `estilos.css`.
- [ ] Se usa `alert`, `confirm` o un botón que no es `Boton`.
- [ ] Se copia un tipo que ya está en `Esquemas`.
- [ ] Un dato del servidor se guarda en `useState` o en un contexto.
- [ ] Una acción irreversible no pasa por `ConConfirmacion`, o no dice qué pasa con la seña.
- [ ] La página no se puede usar a 375 px o con teclado.
- [ ] Se agrega una dependencia para algo que resuelve el navegador, Radix o Luxon.
