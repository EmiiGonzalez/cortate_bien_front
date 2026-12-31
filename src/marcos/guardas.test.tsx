import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import type { Perfil } from '@/lib/sesion';
import { ConPermiso, ConSesion, SinSesion } from './guardas';

const estado: { yo: Partial<Perfil> | null; cargando: boolean } = { yo: null, cargando: false };
vi.mock('@/lib/sesion', () => ({ useSesion: () => estado, useYo: () => estado.yo }));

const barbero = {
  membresias: [{ rol: 'BARBERO', permisos: ['turnos.ver.propios'], barberia: { id: 'b1' } }],
} as unknown as Perfil;

function abrir(url: string) {
  const router = createMemoryRouter(
    [
      { element: <SinSesion />, children: [{ path: '/ingresar', element: 'pantalla ingresar' }] },
      {
        element: <ConSesion />,
        children: [
          { path: '/turnos', element: 'mis turnos' },
          { path: '/panel', element: 'mis barberías' },
          { path: '/panel/:barberiaId/agenda', element: 'agenda' },
          { element: <ConPermiso de={['cobros.ver']} />, children: [{ path: '/panel/:barberiaId/cobros', element: 'cobros' }] },
        ],
      },
    ],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

beforeEach(() => Object.assign(estado, { yo: null, cargando: false }));

it('sin sesión manda a ingresar y recuerda a dónde iba', async () => {
  const r = abrir('/turnos?vista=HISTORIAL');
  expect(await screen.findByText('pantalla ingresar')).toBeInTheDocument();
  expect(new URLSearchParams(r.state.location.search).get('volver')).toBe('/turnos?vista=HISTORIAL');
});

it('mientras no se sabe si hay sesión, no manda a ningún lado', () => {
  estado.cargando = true;
  expect(abrir('/turnos').state.location.pathname).toBe('/turnos');
});

it('al ingresar vuelve a donde iba, pero nunca a otro sitio', async () => {
  estado.yo = barbero;
  abrir('/ingresar?volver=%2Fturnos');
  expect(await screen.findByText('mis turnos')).toBeInTheDocument();
  abrir('/ingresar?volver=%2F%2Fotro-sitio.test');
  expect(await screen.findByText('mis barberías')).toBeInTheDocument();
});

it('sin el permiso no se entra; en una barbería ajena no existe', async () => {
  estado.yo = barbero;
  abrir('/panel/b1/cobros');
  expect(await screen.findByText('agenda')).toBeInTheDocument();
  abrir('/panel/otra/cobros');
  expect(screen.queryByText('cobros')).not.toBeInTheDocument();
});
