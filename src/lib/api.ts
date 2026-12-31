import { QueryClient } from '@tanstack/react-query';
import createFetchClient from 'openapi-fetch';
import createClient from 'openapi-react-query';
import type { components, paths } from './api.d';
import { env } from './env';

export type Esquemas = components['schemas'];

/** Error de la API. `codigo` es estable y sirve para decidir; `message` se le puede mostrar a la persona. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly codigo: string,
    mensaje: string,
  ) {
    super(mensaje);
  }

  static async de(res: Response) {
    const cuerpo = (await res.json().catch(() => null)) as { codigo?: string; mensaje?: string } | null;
    const generico = res.status === 429 ? 'Demasiados intentos. Esperá un momento.' : 'Algo salió mal. Probá de nuevo.';
    return new ApiError(res.status, cuerpo?.codigo ?? 'ERROR', cuerpo?.mensaje ?? generico);
  }
}

export const codigoDe = (e: unknown) => (e instanceof ApiError ? e.codigo : null);
/** La dirección apunta a algo que no existe o que no es de esta persona. */
export const noExiste = (e: unknown) => e instanceof ApiError && (e.status === 404 || e.status === 400);

// ------------------------------------------------------------------ sesión

/** El access token vive sólo en memoria. El refresh va en una cookie que JavaScript no puede leer. */
let token: string | null = null;
let alCambiar: (dentro: boolean) => void = () => {};
let refresco: Promise<boolean> | null = null;
/** Evita pedirle a la API una sesión que sabemos que no existe. */
const MARCA = 'cb_sesion';

export const sesion = {
  token: () => token,
  hayMarca: () => localStorage.getItem(MARCA) !== null,
  alCambiar: (f: typeof alCambiar) => void (alCambiar = f),
  fijar(nuevo: string | null) {
    const cambio = (token === null) !== (nuevo === null);
    token = nuevo;
    if (nuevo) localStorage.setItem(MARCA, '1');
    else localStorage.removeItem(MARCA);
    if (cambio) alCambiar(nuevo !== null);
  },
  /** Una sola renovación a la vez. Sólo un 401 cierra la sesión: sin conexión, se conserva. */
  refrescar(): Promise<boolean> {
    refresco ??= (async () => {
      try {
        const res = await fetch(`${env.API_URL}/api/v2/auth/refrescar`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'X-Cliente': 'web', 'Content-Type': 'application/json' },
          body: '{}',
        });
        if (res.ok) sesion.fijar(((await res.json()) as Esquemas['SesionVista']).accessToken);
        else if (res.status === 401 || res.status === 403) sesion.fijar(null);
        return res.ok;
      } catch {
        return false;
      } finally {
        refresco = null;
      }
    })();
    return refresco;
  },
};

const SIN_TOKEN = /\/auth\/(login|registro|google|refrescar|recuperar|restablecer|salir)$/;

async function pedir(pedido: Request): Promise<Response> {
  const anonimo = SIN_TOKEN.test(new URL(pedido.url).pathname);
  const enviar = () => {
    const p = pedido.clone();
    p.headers.set('X-Cliente', 'web');
    if (token && !anonimo) p.headers.set('Authorization', `Bearer ${token}`);
    return fetch(p);
  };
  let res: Response;
  try {
    res = await enviar();
    if (res.status === 401 && !anonimo && sesion.hayMarca() && (await sesion.refrescar())) res = await enviar();
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e;
    throw new ApiError(0, 'SIN_CONEXION', 'No pudimos conectarnos. Revisá tu internet y probá de nuevo.');
  }
  if (!res.ok) throw await ApiError.de(res);
  return res;
}

// ------------------------------------------------------------------ cliente

const cliente = createFetchClient<paths>({ baseUrl: `${env.API_URL}/api/v2`, credentials: 'include', fetch: pedir });

/** Consultas y mutaciones tipadas: `api.useQuery('get', '/turnos')`, `api.useMutation('post', '/turnos')`. */
export const api = createClient(cliente);
/** Pedidos sueltos, fuera de React Query. */
export const http = cliente;

export async function subirImagen(archivo: File): Promise<string> {
  const datos = new FormData();
  datos.append('imagen', archivo);
  const res = await pedir(new Request(`${env.API_URL}/api/v2/imagenes`, { method: 'POST', body: datos }));
  return ((await res.json()) as Esquemas['EnlaceVista']).url;
}

export const consultas = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (n, e) => n < 2 && !(e instanceof ApiError && e.status >= 400 && e.status < 500),
    },
  },
});

/** Vuelve a pedir todo lo que tenga alguno de esos textos en la ruta: `invalidar('turnos', 'resumen')`. */
export const invalidar = (...partes: string[]) =>
  consultas.invalidateQueries({ predicate: ({ queryKey }) => partes.some((p) => String(queryKey[1]).includes(p)) });
