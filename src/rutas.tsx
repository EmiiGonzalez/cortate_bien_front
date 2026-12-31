import type { ComponentType } from 'react';
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  type RouteObject,
  ScrollRestoration,
  useParams,
  useRouteError,
} from 'react-router';
import { useSesion } from './lib/sesion';
import { useVivo } from './lib/vivo';
import { ConPermiso, ConSesion, SinSesion } from './marcos/guardas';
import { Marco } from './marcos/marco';
import { NoEncontrada, PantallaRota } from './paginas/no-encontrada';
import { Poste } from './ui/basicos';

/** Cada pantalla se descarga al entrar. */
const pagina = (path: string | undefined, cargar: () => Promise<{ default: ComponentType }>): RouteObject => ({
  ...(path === undefined ? { index: true } : { path }),
  lazy: async () => ({ Component: (await cargar()).default }),
});

/** Direcciones de la versión anterior: hay enlaces dando vueltas y una ficha en Google Play. */
const VIEJAS: Record<string, string> = {
  '/auth': '/verificar',
  '/auth/iniciar-sesion': '/ingresar',
  '/auth/registrarse': '/registro',
  '/auth/password-recovery': '/recuperar',
  '/barbers': '/barberias',
  '/prices': '/para-barberias',
  '/profile': '/perfil',
  '/profile/appointments': '/turnos',
  '/dashboard': '/panel',
  '/privacy-policy': '/privacidad',
  '/terms-and-conditions': '/terminos',
};
const FichaVieja = () => <Navigate to={`/barberias/${useParams().id}`} replace />;

function Raiz() {
  const { yo } = useSesion();
  useVivo(!!yo);
  return (
    <>
      <Outlet />
      {/* La primera carga siempre tiene la clave "default": sin esto heredaría el scroll de otra página. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </>
  );
}

function Error() {
  const error = useRouteError();
  // Después de publicar una versión nueva, los archivos de la anterior ya no están.
  if (error instanceof TypeError && /import/i.test(error.message) && !sessionStorage.getItem('cb_recarga')) {
    sessionStorage.setItem('cb_recarga', '1');
    window.location.reload();
    return <Poste />;
  }
  console.error(error);
  return <PantallaRota />;
}

export const rutas = createBrowserRouter([
  {
    element: <Raiz />,
    errorElement: <Error />,
    hydrateFallbackElement: <Poste className="min-h-dvh" />,
    children: [
      {
        element: <Marco />,
        children: [
          pagina('/', () => import('./paginas/inicio')),
          pagina('/para-barberias', () => import('./paginas/para-barberias')),
          pagina('/barberias', () => import('./paginas/buscar')),
          pagina('/barberias/:barberiaId', () => import('./paginas/barberia')),
          pagina('/barberias/:barberiaId/reservar', () => import('./paginas/reservar')),
          pagina('/invitacion/:token', () => import('./paginas/invitacion')),
          pagina('/privacidad', () => import('./paginas/privacidad')),
          pagina('/terminos', () => import('./paginas/terminos')),
          pagina('/eliminar-cuenta', () => import('./paginas/eliminar-cuenta')),
          {
            element: <SinSesion />,
            children: [
              pagina('/ingresar', () => import('./paginas/cuenta/ingresar')),
              pagina('/registro', () => import('./paginas/cuenta/registro')),
              pagina('/recuperar', () => import('./paginas/cuenta/recuperar')),
            ],
          },
          {
            element: <ConSesion />,
            children: [
              pagina('/verificar', () => import('./paginas/cuenta/verificar')),
              pagina('/perfil', () => import('./paginas/cuenta/perfil')),
              pagina('/turnos', () => import('./paginas/cliente/turnos')),
              pagina('/turnos/:id', () => import('./paginas/cliente/turno')),
              pagina('/chats', () => import('./paginas/cliente/chats')),
              pagina('/chats/:chatId', () => import('./paginas/cliente/chats')),
              pagina('/panel', () => import('./paginas/panel/mis-barberias')),
              pagina('/panel/nueva', () => import('./paginas/panel/nueva-barberia')),
              pagina('/panel/plan', () => import('./paginas/panel/plan')),
              pagina('/panel/cobros', () => import('./paginas/panel/mi-cuenta-mp')),
            ],
          },
          ...Object.entries(VIEJAS).map(([path, to]) => ({ path, element: <Navigate to={to} replace /> })),
          { path: '/barbers/:id', element: <FichaVieja /> },
          { path: '*', element: <NoEncontrada /> },
        ],
      },
      {
        path: '/panel/:barberiaId',
        element: <ConSesion />,
        children: [
          {
            lazy: async () => ({ Component: (await import('./marcos/marco-panel')).MarcoPanel }),
            children: [
              pagina(undefined, () => import('./paginas/panel/hoy')),
              pagina('agenda', () => import('./paginas/panel/agenda')),
              {
                element: <ConPermiso de={['chat.responder']} />,
                children: [
                  pagina('mensajes', () => import('./paginas/panel/mensajes')),
                  pagina('mensajes/:chatId', () => import('./paginas/panel/mensajes')),
                ],
              },
              {
                element: <ConPermiso de={['servicios.gestionar']} />,
                children: [pagina('servicios', () => import('./paginas/panel/servicios'))],
              },
              {
                element: <ConPermiso de={['equipo.gestionar']} />,
                children: [pagina('equipo', () => import('./paginas/panel/equipo'))],
              },
              {
                element: <ConPermiso de={['cobros.ver', 'turnos.ver.propios']} />,
                children: [pagina('cobros', () => import('./paginas/panel/cobros'))],
              },
              {
                element: <ConPermiso de={['metricas.ver']} />,
                children: [pagina('resumen', () => import('./paginas/panel/resumen'))],
              },
              {
                element: <ConPermiso de={['resenas.responder']} />,
                children: [pagina('resenas', () => import('./paginas/panel/resenas'))],
              },
              {
                element: <ConPermiso de={['barberia.editar']} />,
                children: [pagina('ajustes', () => import('./paginas/panel/ajustes'))],
              },
              { path: '*', element: <NoEncontrada /> },
            ],
          },
        ],
      },
    ],
  },
]);
