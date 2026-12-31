import { MapPin, Scissors } from 'lucide-react';
import { Link } from 'react-router';
import type { Esquemas } from '@/lib/api';
import { distancia, monto } from '@/lib/formato';
import { cn } from '@/lib/utiles';
import { Chip, Puntaje } from '@/ui/basicos';
import { Favorita } from './favorita';

export type Barberia = Esquemas['BarberiaTarjeta'];

/** Foto o, si no hay, un fondo con las rayas de la casa. */
export const Foto = ({ src, className }: { src: string | null | undefined; className?: string }) =>
  src ? (
    <img src={src} alt="" loading="lazy" className={cn('object-cover', className)} />
  ) : (
    <span aria-hidden className={cn('grid place-items-center bg-linear-to-br from-[#143a75] to-alta text-celeste/70', className)}>
      <Scissors className="size-9" />
    </span>
  );

export function TarjetaBarberia({
  barberia: b,
  activa,
  alPasar,
}: {
  barberia: Barberia;
  activa?: boolean;
  alPasar?: (id: string | null) => void;
}) {
  return (
    <article
      id={`b-${b.id}`}
      className={cn(
        'relative overflow-hidden rounded-tarjeta border bg-tarjeta transition-colors hover:border-azul',
        activa && 'border-azul',
      )}
      onMouseEnter={() => alPasar?.(b.id)}
      onMouseLeave={() => alPasar?.(null)}
    >
      <Link to={`/barberias/${b.id}`} className="flex min-h-36 focus-visible:outline-offset-[-3px]">
        <Foto src={b.imagen} className="w-32 shrink-0 sm:w-44" />
        <div className="flex min-w-0 flex-1 flex-col p-4">
          <h3 className="truncate pr-9 text-lg font-semibold">{b.nombre}</h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <Puntaje valor={b.puntaje} cantidad={b.cantidadDeResenas} />
            <Chip tono={b.abiertaAhora ? 'verde' : 'gris'}>{b.abiertaAhora ? 'Abierta' : 'Cerrada'}</Chip>
          </div>
          <p className="mt-2 flex min-w-0 items-center gap-1.5 text-sm text-suave">
            <MapPin className="size-4 shrink-0 text-tenue" aria-hidden />
            <span className="truncate">{b.direccion}</span>
          </p>
          <p className="mt-auto flex justify-between gap-2 pt-2 text-sm">
            <span className="text-suave">{b.precioDesde !== null && <>Desde {monto(b.precioDesde)}</>}</span>
            {b.distanciaKm !== null && <span className="font-medium text-celeste">a {distancia(b.distanciaKm)}</span>}
          </p>
        </div>
      </Link>
      <Favorita id={b.id} activa={b.favorita} className="absolute top-2 right-2" />
    </article>
  );
}
