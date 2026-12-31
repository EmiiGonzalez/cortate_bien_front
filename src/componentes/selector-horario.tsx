import { BellRing, CalendarX2 } from 'lucide-react';
import { type ReactNode, useEffect, useRef } from 'react';
import { diaMes, diaRelativo, diaSemana, mes } from '@/lib/formato';
import { cn } from '@/lib/utiles';
import { Esqueleto } from '@/ui/basicos';

/** Tira de días. `libres` null = todavía no se sabe. */
export function TiraDias({
  dias,
  elegido,
  alElegir,
}: {
  dias: { fecha: string; libres: number | null }[];
  elegido: string;
  alElegir: (f: string) => void;
}) {
  const activo = useRef<HTMLButtonElement>(null);
  // Mueve sólo la tira: scrollIntoView también movería la página.
  useEffect(() => {
    const dia = activo.current;
    const tira = dia?.parentElement;
    if (dia && tira) tira.scrollLeft = dia.offsetLeft - tira.offsetLeft - (tira.clientWidth - dia.clientWidth) / 2;
  }, [elegido, dias.length]);
  return (
    <div
      role="radiogroup"
      aria-label="Día"
      className="-mx-4 sin-barra flex snap-x gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:px-0"
    >
      {dias.map(({ fecha, libres }) => (
        <button
          key={fecha}
          ref={fecha === elegido ? activo : undefined}
          type="button"
          role="radio"
          aria-checked={fecha === elegido}
          aria-label={`${diaRelativo(fecha)}${libres === 0 ? ', sin lugar' : ''}`}
          onClick={() => alElegir(fecha)}
          className={cn(
            'grid w-16 shrink-0 snap-center justify-items-center gap-0.5 rounded-2xl border py-2.5 transition-colors hover:border-tenue aria-checked:border-azul aria-checked:bg-accion aria-checked:text-white',
            libres === 0 && 'text-tenue',
          )}
        >
          <span className="text-[13px]">{diaSemana(fecha)}</span>
          <span className={cn('text-xl leading-tight font-semibold', libres === 0 && 'line-through decoration-2')}>
            {diaMes(fecha)}
          </span>
          <span className="text-[13px] opacity-80">{mes(fecha)}</span>
        </button>
      ))}
    </div>
  );
}

export interface Hora {
  inicio: string;
  hora: string;
  barberoIds: string[];
}

export function Horas({
  horas,
  elegida,
  alElegir,
  cargando,
  vacio,
}: {
  horas: Hora[] | undefined;
  elegida: string | null;
  alElegir: (h: Hora) => void;
  cargando?: boolean;
  vacio?: ReactNode;
}) {
  if (cargando || !horas)
    return (
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="status" aria-label="Buscando horarios">
        {Array.from({ length: 10 }, (_, i) => (
          <Esqueleto key={i} className="h-12 rounded-2xl" />
        ))}
      </div>
    );
  if (!horas.length) return vacio;
  const tramos = [
    { nombre: 'A la mañana', horas: horas.filter((h) => h.hora < '13:00') },
    { nombre: 'A la tarde', horas: horas.filter((h) => h.hora >= '13:00' && h.hora < '19:00') },
    { nombre: 'A la noche', horas: horas.filter((h) => h.hora >= '19:00') },
  ].filter((t) => t.horas.length);
  return (
    <div className="grid gap-4">
      {tramos.map((t) => (
        <div key={t.nombre} role="radiogroup" aria-label={t.nombre}>
          <p className="mb-2 text-sm text-suave">{t.nombre}</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {t.horas.map((h) => (
              <button
                key={h.inicio}
                type="button"
                role="radio"
                aria-checked={h.inicio === elegida}
                onClick={() => alElegir(h)}
                className="h-12 rounded-2xl border font-medium tabular-nums transition-colors hover:border-azul aria-checked:border-azul aria-checked:bg-accion aria-checked:text-white"
              >
                {h.hora}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SinHoras({ agotado, accion }: { agotado?: boolean; accion?: ReactNode }) {
  const Icono = accion ? BellRing : CalendarX2;
  return (
    <div className="grid justify-items-center gap-3 rounded-tarjeta border border-dashed border-tenue/50 px-5 py-8 text-center">
      <Icono className="size-6 text-celeste" aria-hidden />
      <p className="max-w-sm text-suave">
        {agotado ? 'La barbería ya completó sus reservas online para este día.' : 'No quedan horarios para este día.'}
      </p>
      {accion}
    </div>
  );
}
