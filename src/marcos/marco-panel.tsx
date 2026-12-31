import {
  ArrowLeft,
  Banknote,
  CalendarRange,
  ChartColumn,
  ChevronsUpDown,
  Ellipsis,
  ExternalLink,
  LayoutList,
  type LucideIcon,
  MessageCircle,
  Scissors,
  Settings,
  Star,
  Users,
} from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { DialogoTurno } from '@/componentes/dialogo-turno';
import { Foto } from '@/componentes/tarjeta-barberia';
import { api } from '@/lib/api';
import { ROLES } from '@/lib/roles';
import { useYo } from '@/lib/sesion';
import { cn } from '@/lib/utiles';
import { NoEncontrada } from '@/paginas/no-encontrada';
import { Dialogo } from '@/ui/dialogo';
import { Sello } from '@/ui/logo';
import { Avisos, Punto } from './avisos';
import { useMembresia } from './guardas';
import { MenuCuenta } from './menu-cuenta';

interface Seccion {
  a: string;
  texto: string;
  icono: LucideIcon;
  permisos?: string[];
}

const SECCIONES: Seccion[] = [
  { a: '', texto: 'Hoy', icono: LayoutList },
  { a: 'agenda', texto: 'Agenda', icono: CalendarRange },
  { a: 'mensajes', texto: 'Mensajes', icono: MessageCircle, permisos: ['chat.responder'] },
  { a: 'servicios', texto: 'Servicios', icono: Scissors, permisos: ['servicios.gestionar'] },
  { a: 'equipo', texto: 'Equipo', icono: Users, permisos: ['equipo.gestionar'] },
  { a: 'cobros', texto: 'Cobros', icono: Banknote, permisos: ['cobros.ver', 'turnos.ver.propios'] },
  { a: 'resumen', texto: 'Números', icono: ChartColumn, permisos: ['metricas.ver'] },
  { a: 'resenas', texto: 'Reseñas', icono: Star, permisos: ['resenas.responder'] },
  { a: 'ajustes', texto: 'Ajustes', icono: Settings, permisos: ['barberia.editar'] },
];

const itemLateral = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex min-h-11 items-center gap-3 rounded-2xl px-3.5 font-medium transition-colors [&_svg]:size-5',
    isActive ? 'bg-accion text-white' : 'text-suave hover:bg-alta hover:text-texto',
  );

/** Marco del panel: elige barbería arriba y muestra sólo las secciones que el rol permite. */
export function MarcoPanel() {
  const { membresia, barberiaId, puede } = useMembresia();
  const { pathname } = useLocation();
  const [mas, setMas] = useState(false);
  const veChats = puede('chat.responder');
  const { data: pendientes = [] } = api.useQuery(
    'get',
    '/barberias/{barberiaId}/turnos/pendientes',
    { params: { path: { barberiaId } } },
    { enabled: !!membresia, refetchInterval: 120_000 },
  );
  const { data: chats = [] } = api.useQuery(
    'get',
    '/barberias/{barberiaId}/chats',
    { params: { path: { barberiaId } } },
    { enabled: veChats },
  );
  if (!membresia) return <NoEncontrada />;

  const base = `/panel/${barberiaId}`;
  const secciones = SECCIONES.filter((s) => !s.permisos || puede(...s.permisos));
  const avisos: Record<string, number> = { '': pendientes.length, mensajes: chats.reduce((n, c) => n + c.sinLeer, 0) };
  const enBarra = secciones.slice(0, secciones.length > 4 ? 3 : 4);
  const resto = secciones.slice(enBarra.length);
  const enResto = resto.some((s) => pathname.startsWith(`${base}/${s.a}`));
  const itemBarra = (activo: boolean) =>
    cn(
      'relative grid min-h-14 content-center justify-items-center gap-0.5 text-xs [&_svg]:size-6',
      activo ? 'text-celeste' : 'text-suave',
    );

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col gap-4 overflow-y-auto border-r bg-hondo p-4 lg:flex">
        <Elegir />
        <nav aria-label="Panel" className="grid gap-1">
          {secciones.map(({ a, texto, icono: Icono }) => (
            <NavLink key={a} to={a ? `${base}/${a}` : base} end={!a} className={itemLateral}>
              <Icono aria-hidden /> <span className="flex-1">{texto}</span>{' '}
              <Punto n={avisos[a] ?? 0} className="bg-celeste text-hondo" />
            </NavLink>
          ))}
        </nav>
        <Link
          to={`/barberias/${barberiaId}`}
          className="mt-auto flex min-h-11 items-center gap-3 px-3.5 text-sm text-suave hover:text-texto"
        >
          <ExternalLink className="size-4" aria-hidden /> Ver como la ven tus clientes
        </Link>
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-fondo/90 px-4 backdrop-blur-md sm:px-6">
          <div className="mr-auto min-w-0 lg:hidden">
            <Elegir compacto />
          </div>
          <Link
            to="/barberias"
            className="mr-auto hidden min-h-11 items-center gap-2 text-sm text-suave hover:text-texto lg:flex"
          >
            <ArrowLeft className="size-4" aria-hidden /> Volver a Cortate Bien
          </Link>
          <Avisos />
          <MenuCuenta />
        </header>
        <main id="contenido" className="w-full max-w-[90rem] flex-1 px-4 pt-5 pb-24 sm:px-6 lg:pb-10">
          <Outlet />
        </main>
      </div>
      <nav
        aria-label="Panel"
        className="fixed inset-x-0 bottom-0 z-40 grid auto-cols-fr grid-flow-col rounded-t-3xl border-t bg-tarjeta pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {enBarra.map(({ a, texto, icono: Icono }) => (
          <NavLink key={a} to={a ? `${base}/${a}` : base} end={!a} className={({ isActive }) => itemBarra(isActive)}>
            <Icono aria-hidden /> {texto}
            <Punto n={avisos[a] ?? 0} className="absolute top-1 left-1/2 ml-2" />
          </NavLink>
        ))}
        {resto.length > 0 && (
          <button type="button" className={itemBarra(enResto)} onClick={() => setMas(true)}>
            <Ellipsis aria-hidden /> Más
          </button>
        )}
      </nav>
      <Dialogo abierto={mas} alCerrar={() => setMas(false)} titulo={membresia.barberia.nombre}>
        <nav aria-label="Más secciones" className="grid gap-1" onClick={() => setMas(false)}>
          {resto.map(({ a, texto, icono: Icono }) => (
            <NavLink key={a} to={`${base}/${a}`} className={itemLateral}>
              <Icono aria-hidden /> {texto}
            </NavLink>
          ))}
          <Link to={`/barberias/${barberiaId}`} className={itemLateral({ isActive: false })}>
            <ExternalLink aria-hidden /> Ver como la ven tus clientes
          </Link>
        </nav>
      </Dialogo>
      <DialogoTurno />
    </div>
  );
}

function Elegir({ compacto }: { compacto?: boolean }) {
  const { membresias } = useYo();
  const { membresia } = useMembresia();
  if (!membresia) return null;
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        className={cn(
          'flex w-full min-w-0 items-center gap-3 rounded-2xl text-left hover:bg-alta',
          compacto ? 'p-1' : 'border bg-tarjeta p-2.5',
        )}
      >
        {membresia.barberia.imagenPerfil ? (
          <Foto src={membresia.barberia.imagenPerfil} className="size-10 shrink-0 rounded-xl" />
        ) : (
          <Sello className="size-10 shrink-0" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold">{membresia.barberia.nombre}</span>
          <span className="block text-sm text-tenue">{ROLES[membresia.rol].nombre}</span>
        </span>
        <ChevronsUpDown className="size-4 shrink-0 text-tenue" aria-label="Cambiar de barbería" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={6}
          className="z-50 w-64 animate-entrar rounded-tarjeta border bg-tarjeta p-1.5 shadow-flotante"
        >
          {membresias.map((m) => (
            <DropdownMenu.Item key={m.barberia.id} asChild>
              <Link
                to={`/panel/${m.barberia.id}`}
                className="flex min-h-11 flex-col justify-center rounded-xl px-3 outline-none data-[highlighted]:bg-alta"
              >
                <span className="truncate">{m.barberia.nombre}</span>
                <span className="text-sm text-tenue">{ROLES[m.rol].nombre}</span>
              </Link>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1.5 h-px bg-linea" />
          <DropdownMenu.Item asChild>
            <Link
              to="/panel"
              className="flex min-h-11 items-center rounded-xl px-3 text-suave outline-none data-[highlighted]:bg-alta"
            >
              Todas mis barberías
            </Link>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
