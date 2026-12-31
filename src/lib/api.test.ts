import { beforeEach, expect, it, vi } from 'vitest';
import { ApiError, http, sesion } from './api';

const json = (status: number, cuerpo: unknown) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { 'Content-Type': 'application/json' } });
const llamadas: Request[] = [];

function responder(f: (r: Request) => Response | Promise<Response>) {
  vi.stubGlobal('fetch', async (entrada: Request | string, init?: RequestInit) => {
    const r = entrada instanceof Request ? entrada : new Request(entrada, init);
    llamadas.push(r);
    return f(r);
  });
}
const a = (r: Request) => new URL(r.url).pathname.replace('/api/v2', '');

beforeEach(() => {
  llamadas.length = 0;
  localStorage.clear();
  sesion.fijar(null);
});

it('manda el token y se identifica como web', async () => {
  responder(() => json(200, {}));
  sesion.fijar('t1');
  await http.GET('/yo');
  expect(llamadas[0]!.headers.get('Authorization')).toBe('Bearer t1');
  expect(llamadas[0]!.headers.get('X-Cliente')).toBe('web');
});

it('no manda el token al ingresar', async () => {
  responder(() => json(200, { accessToken: 'x' }));
  sesion.fijar('viejo');
  await http.POST('/auth/login', { body: { email: 'a@b.test', password: '12345678' } });
  expect(llamadas[0]!.headers.has('Authorization')).toBe(false);
});

it('una clave errónea no renueva la sesión anterior', async () => {
  responder(() => json(401, { codigo: 'CREDENCIALES', mensaje: 'Email o contraseña incorrectos' }));
  localStorage.setItem('cb_sesion', '1');
  await expect(http.POST('/auth/login', { body: { email: 'a@b.test', password: '12345678' } })).rejects.toMatchObject({
    codigo: 'CREDENCIALES',
  });
  expect(llamadas.map(a)).toEqual(['/auth/login']);
});

it('con el token vencido renueva una sola vez y repite los pedidos', async () => {
  responder((r) => {
    if (a(r) === '/auth/refrescar') return json(200, { accessToken: 'nuevo' });
    return r.headers.get('Authorization') === 'Bearer nuevo' ? json(200, { ok: true }) : json(401, { codigo: 'SIN_SESION' });
  });
  sesion.fijar('vencido');
  await Promise.all([
    http.GET('/yo'),
    http.GET('/planes'),
    http.GET('/turnos', { params: { query: { pagina: 1, porPagina: 10 } } }),
  ]);
  expect(llamadas.filter((r) => a(r) === '/auth/refrescar')).toHaveLength(1);
  expect(sesion.token()).toBe('nuevo');
});

it('si la renovación da 401 cierra la sesión', async () => {
  responder(() => json(401, { codigo: 'SIN_SESION', mensaje: 'Volvé a ingresar' }));
  sesion.fijar('vencido');
  await expect(http.GET('/yo')).rejects.toBeInstanceOf(ApiError);
  expect(sesion.token()).toBeNull();
  expect(sesion.hayMarca()).toBe(false);
});

it('sin conexión conserva la sesión y lo dice claro', async () => {
  responder(() => Promise.reject(new TypeError('Failed to fetch')));
  sesion.fijar('t1');
  expect(await sesion.refrescar()).toBe(false);
  await expect(http.GET('/yo')).rejects.toMatchObject({ codigo: 'SIN_CONEXION' });
  expect(sesion.token()).toBe('t1');
});

it('da un mensaje entendible si la respuesta no es de la API', async () => {
  responder(() => new Response('<html>502</html>', { status: 502 }));
  await expect(http.GET('/planes')).rejects.toMatchObject({ codigo: 'ERROR', message: 'Algo salió mal. Probá de nuevo.' });
});
