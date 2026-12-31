import { CalendarClock, Lock } from 'lucide-react';
import { type ReactNode, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { aHora, aMinutos, type Bloque, carriles, minutoDelDia, rangoVisible } from '@/lib/agenda';
import type { Esquemas } from '@/lib/api';
import { DIAS, enZona, hora, hoy } from '@/lib/formato';
import { ESTADOS, serviciosDe, type Turno } from '@/lib/turnos';
import { cn, useAhora } from '@/lib/utiles';

type Bloqueo = Esquemas['BloqueoVista'];
type Horario = Esquemas['HorarioVista'];

export interface Columna {
  clave: string;
  titulo: ReactNode;
  fecha: string;
  barberoId?: string;
  turnos: Turno[];
  bloqueos: Bloqueo[];
}

const PX = 1.5;
const PASO = 15;
const COLOR = {
  azul: 'border-azul bg-[#13315c]',
  verde: 'border-verde bg-[#143a35]',
  ambar: 'border-ambar bg-[#40341f]',
  rojo: 'border-rojo bg-[#43242f]',
  gris: 'border-tenue bg-alta',
};

interface Props {
  columnas: Columna[];
  horarios: Horario[];
  zona: string;
  alTocarHueco?: (c: Columna, hora: string) => void;
  alTocarBloqueo?: (b: Bloqueo) => void;
}

/** Grilla horaria: una columna por barbero (día) o por día (semana). */
export function GrillaAgenda({ columnas, horarios, zona, alTocarHueco, alTocarBloqueo }: Props) {
  const horarioDe = (fecha: string) => horarios.find((h) => h.dia === DIAS[enZona(fecha, zona).weekday - 1]);
  const enColumna = columnas.map((c) => ({
    ...c,
    horario: horarioDe(c.fecha),
    items: carriles(
      c.turnos.map((t) => ({ t, desde: minutoDelDia(t.inicio, c.fecha, zona), hasta: minutoDelDia(t.fin, c.fecha, zona) })),
    ),
  }));
  const rango = rangoVisible(
    enColumna.flatMap((c) => c.horario ?? []),
    enColumna.flatMap((c) => c.items),
  );
  const horas = Array.from({ length: (rango.hasta - rango.desde) / 60 }, (_, i) => rango.desde + i * 60);
  const alto = (rango.hasta - rango.desde) * PX;
  const lugar = (b: Bloque) => ({
    top: Math.max(0, b.desde - rango.desde) * PX,
    height: (Math.min(b.hasta, rango.hasta) - Math.max(b.desde, rango.desde)) * PX,
  });
  const ahora = enZona(new Date(useAhora()).toISOString(), zona);
  const minutoAhora = ahora.hour * 60 + ahora.minute;

  // Arranca en lo que importa: la hora actual si es hoy, si no el primer turno.
  const caja = useRef<HTMLDivElement>(null);
  const foco = columnas.some((c) => c.fecha === hoy(zona))
    ? minutoAhora
    : Math.min(...enColumna.flatMap((c) => c.items.map((i) => i.desde)));
  const clave = columnas.map((c) => c.fecha).join();
  useEffect(() => {
    if (caja.current && Number.isFinite(foco)) caja.current.scrollTop = (foco - rango.desde - 60) * PX;
    // Sólo al cambiar de fecha: no se le mueve la agenda a quien la está mirando.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  return (
    <div ref={caja} className="overflow-auto rounded-tarjeta border bg-tarjeta lg:max-h-[calc(100dvh-13rem)]">
      <div className="grid min-w-max" style={{ gridTemplateColumns: `3.5rem repeat(${columnas.length}, minmax(9.5rem, 1fr))` }}>
        <span className="sticky top-0 left-0 z-20 border-b bg-tarjeta" />
        {enColumna.map((c) => (
          <div
            key={c.clave}
            className="sticky top-0 z-10 flex min-h-14 items-center justify-center gap-2 border-b border-l bg-tarjeta px-2 text-center font-medium"
          >
            {c.titulo}
          </div>
        ))}
        <div className="sticky left-0 z-10 bg-tarjeta" style={{ height: alto }}>
          {horas.map((h) => (
            <span
              key={h}
              className="absolute right-2 -translate-y-1/2 text-xs text-tenue tabular-nums first:translate-y-1"
              style={{ top: (h - rango.desde) * PX }}
            >
              {aHora(h)}
            </span>
          ))}
        </div>
        {enColumna.map((c) => (
          <div
            key={c.clave}
            className={cn('relative border-l', alTocarHueco && 'cursor-copy')}
            style={{
              height: alto,
              backgroundImage: `repeating-linear-gradient(to bottom, var(--color-linea) 0 1px, transparent 1px ${60 * PX}px)`,
            }}
            onClick={(e) => {
              if (e.target !== e.currentTarget || !alTocarHueco) return;
              const y = e.clientY - e.currentTarget.getBoundingClientRect().top;
              alTocarHueco(c, aHora(rango.desde + Math.floor(y / PX / PASO) * PASO));
            }}
          >
            {cerrado(c.horario, rango).map((x) => (
              <span key={x.desde} aria-hidden className="pointer-events-none absolute inset-x-0 bg-hondo/70" style={lugar(x)} />
            ))}
            {c.bloqueos.map((b) => {
              const x = { desde: minutoDelDia(b.inicio, c.fecha, zona), hasta: minutoDelDia(b.fin, c.fecha, zona) };
              if (x.hasta <= rango.desde || x.desde >= rango.hasta) return null;
              return (
                <button
                  key={b.id}
                  type="button"
                  disabled={!alTocarBloqueo}
                  onClick={() => alTocarBloqueo?.(b)}
                  className="absolute inset-x-1 flex items-start gap-1.5 overflow-hidden rounded-xl border border-dashed border-tenue bg-[repeating-linear-gradient(-45deg,#1a2336_0_8px,#222d44_8px_16px)] p-2 text-left text-sm text-suave enabled:hover:text-texto"
                  style={lugar(x)}
                >
                  <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />{' '}
                  <span className="truncate">{b.motivo ?? 'Bloqueado'}</span>
                </button>
              );
            })}
            {c.fecha === hoy(zona) && minutoAhora > rango.desde && minutoAhora < rango.hasta && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 z-[5] h-0.5 bg-rojo"
                style={{ top: (minutoAhora - rango.desde) * PX }}
              >
                <span className="absolute -top-1 -left-1 size-2.5 rotate-45 bg-rojo" />
              </span>
            )}
            {c.items.map(({ t, carril, de, ...x }) => (
              <Link
                key={t.id}
                to={`?${conTurno(t.id)}`}
                className={cn(
                  'absolute z-[1] overflow-hidden rounded-xl border-l-4 px-2 py-1 text-[13px] leading-tight hover:brightness-125',
                  COLOR[ESTADOS[t.estado].tono],
                )}
                style={{ ...lugar(x), left: `calc(${(carril / de) * 100}% + 3px)`, width: `calc(${100 / de}% - 6px)` }}
              >
                <span className="flex items-center gap-1 font-semibold">
                  <span className="tabular-nums">{hora(t.inicio, zona)}</span>
                  {t.propuesta?.estado === 'PENDIENTE' && (
                    <CalendarClock className="size-3.5 text-celeste" aria-label="Hay otro horario propuesto" />
                  )}
                </span>
                <span className="block truncate font-medium">{t.cliente.nombre}</span>
                {t.duracionMin >= 40 && <span className="block truncate text-suave">{serviciosDe(t)}</span>}
                <span className="sr-only">{ESTADOS[t.estado].texto}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const conTurno = (id: string) => {
  const p = new URLSearchParams(window.location.search);
  p.set('turno', id);
  return p;
};

/** Los ratos en que el local no atiende, para sombrearlos. */
function cerrado(h: Horario | undefined, r: Bloque): Bloque[] {
  if (!h) return [r];
  return [
    { desde: r.desde, hasta: aMinutos(h.horaApertura) },
    ...(h.pausaInicio && h.pausaFin ? [{ desde: aMinutos(h.pausaInicio), hasta: aMinutos(h.pausaFin) }] : []),
    { desde: aMinutos(h.horaCierre), hasta: r.hasta },
  ].filter((x) => x.hasta > x.desde);
}
