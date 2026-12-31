import type { UseQueryResult } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, type LucideIcon, Star } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { numero } from '@/lib/formato';
import type { Tono } from '@/lib/turnos';
import { cn } from '@/lib/utiles';
import { Boton } from './boton';

export const Tarjeta = ({ className, ...p }: ComponentProps<'div'>) => (
  <div className={cn('min-w-0 rounded-tarjeta border bg-tarjeta p-4 sm:p-5', className)} {...p} />
);

/** Título de pantalla. La palabra destacada usa la letra de "Bien" del logo. */
export function Titulo({
  children,
  destacado,
  detalle,
  acciones,
}: {
  children?: ReactNode;
  destacado?: string;
  detalle?: ReactNode;
  acciones?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight sm:text-4xl">
          {children} {destacado && <Marca>{destacado}</Marca>}
        </h1>
        {detalle && <p className="mt-1.5 max-w-2xl text-suave">{detalle}</p>}
      </div>
      {acciones && <div className="flex flex-wrap gap-2">{acciones}</div>}
    </header>
  );
}
export const Marca = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cn('font-marca text-[1.14em] leading-none font-extrabold text-celeste', className)}>{children}</span>
);

const TONOS: Record<Tono, string> = {
  azul: 'bg-azul/18 text-celeste',
  verde: 'bg-verde/15 text-verde',
  ambar: 'bg-ambar/15 text-ambar',
  rojo: 'bg-rojo/15 text-rojo',
  gris: 'bg-alta text-suave',
};
export const Chip = ({ tono = 'gris', className, ...p }: ComponentProps<'span'> & { tono?: Tono }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] leading-none font-medium whitespace-nowrap [&_svg]:size-3.5',
      TONOS[tono],
      className,
    )}
    {...p}
  />
);

export function Avatar({ nombre, foto, className }: { nombre: string; foto?: string | null; className?: string }) {
  const iniciales = nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
  return foto ? (
    <img src={foto} alt="" loading="lazy" className={cn('size-11 shrink-0 rounded-full bg-alta object-cover', className)} />
  ) : (
    <span
      aria-hidden
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-full bg-azul/20 text-sm font-semibold text-celeste',
        className,
      )}
    >
      {iniciales}
    </span>
  );
}

export function Puntaje({ valor, cantidad, className }: { valor: number; cantidad?: number; className?: string }) {
  if (cantidad === 0) return <span className={cn('text-sm text-tenue', className)}>Sin reseñas</span>;
  return (
    <span className={cn('inline-flex items-center gap-1 text-sm font-medium', className)}>
      <Star className="size-4 fill-ambar text-ambar" aria-hidden />
      <span className="sr-only">Puntaje:</span>
      {valor.toFixed(1).replace('.', ',')}
      {cantidad !== undefined && <span className="font-normal text-tenue">({numero(cantidad)})</span>}
    </span>
  );
}

export const Esqueleto = ({ className }: { className?: string }) => (
  <div aria-hidden className={cn('animate-pulse rounded-tarjeta bg-tarjeta', className)} />
);

/** El poste girando: única señal de "cargando" a pantalla completa. */
export const Poste = ({ className }: { className?: string }) => (
  <div role="status" className={cn('grid min-h-[50vh] place-items-center', className)}>
    <div className="flex flex-col items-center">
      <span className="h-2 w-8 rounded-full bg-suave" />
      <span className="my-0.5 h-16 w-6 animate-poste rounded-sm rayas" />
      <span className="h-2 w-8 rounded-full bg-suave" />
    </div>
    <span className="sr-only">Cargando…</span>
  </div>
);

export function Vacio({
  icono: Icono,
  titulo,
  children,
  accion,
}: {
  icono: LucideIcon;
  titulo: string;
  children?: ReactNode;
  accion?: ReactNode;
}) {
  return (
    <div className="grid justify-items-center gap-3 rounded-tarjeta border border-dashed border-tenue/50 px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-azul/15 text-celeste">
        <Icono className="size-6" aria-hidden />
      </span>
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {children && <p className="max-w-md text-suave">{children}</p>}
      {accion && <div className="mt-2 flex flex-wrap justify-center gap-2">{accion}</div>}
    </div>
  );
}

/** Resuelve cargando y error de una consulta, y muestra los datos cuando llegan. */
export function Consulta<T>({
  de,
  children,
  esqueleto,
}: {
  de: UseQueryResult<T, unknown>;
  children: (datos: T) => ReactNode;
  esqueleto?: ReactNode;
}) {
  if (de.data !== undefined) return children(de.data);
  if (de.isError)
    return (
      <div
        role="alert"
        className="grid justify-items-center gap-3 rounded-tarjeta border border-dashed border-tenue/50 px-6 py-12 text-center"
      >
        <p className="text-suave">{de.error instanceof Error ? de.error.message : 'No pudimos cargar esto.'}</p>
        <Boton variante="borde" tam="sm" onClick={() => void de.refetch()}>
          Reintentar
        </Boton>
      </div>
    );
  return esqueleto ?? <Poste />;
}

export function Paginador({ pagina, paginas, alCambiar }: { pagina: number; paginas: number; alCambiar: (p: number) => void }) {
  if (paginas <= 1) return null;
  return (
    <nav aria-label="Páginas" className="mt-6 flex items-center justify-center gap-3">
      <Boton variante="sutil" tam="icono" aria-label="Anterior" disabled={pagina <= 1} onClick={() => alCambiar(pagina - 1)}>
        <ChevronLeft />
      </Boton>
      <span className="text-sm text-suave">
        {pagina} de {paginas}
      </span>
      <Boton
        variante="sutil"
        tam="icono"
        aria-label="Siguiente"
        disabled={pagina >= paginas}
        onClick={() => alCambiar(pagina + 1)}
      >
        <ChevronRight />
      </Boton>
    </nav>
  );
}

export function Aviso({
  tono = 'azul',
  icono: Icono,
  children,
  accion,
}: {
  tono?: Tono;
  icono: LucideIcon;
  children: ReactNode;
  accion?: ReactNode;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl px-4 py-3', TONOS[tono])}>
      <Icono className="size-5 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1 basis-56 text-[15px] text-texto">{children}</div>
      {accion}
    </div>
  );
}
