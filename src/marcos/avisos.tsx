import { Bell } from 'lucide-react';
import { Popover } from 'radix-ui';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import { relativo } from '@/lib/formato';
import { useYo } from '@/lib/sesion';
import { cn } from '@/lib/utiles';
import { Consulta, Esqueleto } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

type Notificacion = Esquemas['NotificacionVista'];

export const Punto = ({ n, className }: { n: number; className?: string }) =>
  n > 0 && (
    <span
      className={cn('grid h-5 min-w-5 place-items-center rounded-full bg-azul px-1 text-xs font-semibold text-white', className)}
    >
      {n > 9 ? '9+' : n}
      <span className="sr-only"> sin leer</span>
    </span>
  );

export const useContador = () =>
  api.useQuery('get', '/notificaciones/contador', {}, { refetchInterval: 120_000 }).data ?? { notificaciones: 0, mensajes: 0 };

/** A dónde lleva cada aviso. */
function destino(n: Notificacion, esEquipo: boolean): string | null {
  if (n.tipo === 'EQUIPO') return '/panel';
  if (n.tipo === 'PLAN') return '/panel/plan';
  if (n.tipo === 'RESENA' && n.barberiaId) return `/panel/${n.barberiaId}/resenas`;
  if (n.turnoId) return esEquipo ? `/panel/${n.barberiaId}/agenda?turno=${n.turnoId}` : `/turnos/${n.turnoId}`;
  if (n.barberiaId) return esEquipo ? `/panel/${n.barberiaId}` : `/barberias/${n.barberiaId}`;
  return null;
}

export function Avisos() {
  const [abierto, setAbierto] = useState(false);
  const { notificaciones } = useContador();
  return (
    <Popover.Root open={abierto} onOpenChange={setAbierto}>
      <Popover.Trigger asChild>
        <Boton variante="fantasma" tam="icono" aria-label="Avisos" className="overflow-visible">
          <Bell />
          <Punto n={notificaciones} className="absolute top-0.5 right-0.5" />
        </Boton>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="z-50 w-[min(24rem,calc(100vw-1.5rem))] animate-entrar overflow-hidden rounded-tarjeta border bg-tarjeta shadow-flotante"
        >
          <Lista alCerrar={() => setAbierto(false)} hayNuevas={notificaciones > 0} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function Lista({ alCerrar, hayNuevas }: { alCerrar: () => void; hayNuevas: boolean }) {
  const yo = useYo();
  const navegar = useNavigate();
  const consulta = api.useQuery('get', '/notificaciones', { params: { query: { pagina: 1, porPagina: 20 } } });
  const leerTodas = api.useMutation('post', '/notificaciones/leer', { onSuccess: () => invalidar('notificaciones') });
  const abrir = (n: Notificacion) => {
    const a = destino(
      n,
      yo.membresias.some((m) => m.barberia.id === n.barberiaId),
    );
    if (!n.leido)
      void http.POST('/notificaciones/{id}/leer', { params: { path: { id: n.id } } }).then(() => invalidar('notificaciones'));
    if (a) void navegar(a);
    alCerrar();
  };
  return (
    <>
      <div className="flex min-h-14 items-center justify-between border-b px-4">
        <h2 className="font-semibold">Avisos</h2>
        {hayNuevas && (
          <Boton variante="fantasma" tam="sm" className="-mr-2" onClick={() => leerTodas.mutate({})}>
            Marcar como leídos
          </Boton>
        )}
      </div>
      <div className="max-h-[60dvh] overflow-y-auto">
        <Consulta de={consulta} esqueleto={<Esqueleto className="m-4 h-40" />}>
          {({ items }) =>
            items.length ? (
              <ul className="divide-y">
                {items.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => abrir(n)}
                      className="flex w-full gap-3 px-4 py-3 text-left hover:bg-alta focus-visible:bg-alta"
                    >
                      <span aria-hidden className={cn('mt-2 size-2 shrink-0 rotate-45', n.leido ? 'bg-linea' : 'bg-azul')} />
                      <span className="min-w-0">
                        <span className="block font-medium">{n.titulo}</span>
                        <span className="block text-sm text-suave">{n.mensaje}</span>
                        <span className="block pt-0.5 text-[13px] text-tenue">{relativo(n.fecha)}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-10 text-center text-suave">Acá te avisamos de tus turnos y mensajes.</p>
            )
          }
        </Consulta>
      </div>
    </>
  );
}
