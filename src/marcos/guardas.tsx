import { Navigate, Outlet, useLocation, useParams } from 'react-router';
import { useSesion, useYo } from '@/lib/sesion';
import { Poste } from '@/ui/basicos';
import { NoEncontrada } from '@/paginas/no-encontrada';

export const volverA = (l: { pathname: string; search: string }) =>
  `/ingresar?volver=${encodeURIComponent(l.pathname + l.search)}`;

export function ConSesion() {
  const { yo, cargando } = useSesion();
  const lugar = useLocation();
  if (cargando) return <Poste />;
  return yo ? <Outlet /> : <Navigate to={volverA(lugar)} replace />;
}

/** Sólo para quien todavía no entró. */
export function SinSesion() {
  const { yo, cargando } = useSesion();
  const volver = new URLSearchParams(useLocation().search).get('volver');
  if (cargando) return <Poste />;
  // Sólo rutas propias: `//otro-sitio` también empieza con barra.
  if (yo)
    return <Navigate to={volver && /^\/(?!\/)/.test(volver) ? volver : yo.membresias.length ? '/panel' : '/barberias'} replace />;
  return <Outlet />;
}

/** Membresía de la barbería de la URL. Los permisos vienen de la API; esto sólo decide qué se muestra. */
export function useMembresia() {
  const { barberiaId } = useParams();
  const m = useYo().membresias.find((x) => x.barberia.id === barberiaId);
  return {
    membresia: m,
    barberiaId: barberiaId!,
    puede: (...permisos: string[]) => permisos.some((p) => m?.permisos.includes(p)),
  };
}

export function ConPermiso({ de }: { de: string[] }) {
  const { membresia, puede } = useMembresia();
  if (!membresia) return <NoEncontrada />;
  return puede(...de) ? <Outlet /> : <Navigate to={`/panel/${membresia.barberia.id}/agenda`} replace />;
}
