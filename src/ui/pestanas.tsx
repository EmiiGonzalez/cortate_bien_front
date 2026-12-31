import type { ReactNode } from 'react';
import { cn } from '@/lib/utiles';

/** Cambia de vista dentro de la misma pantalla. */
export function Pestanas<T extends string>({
  valor,
  alCambiar,
  opciones,
  etiqueta,
  className,
}: {
  valor: T;
  alCambiar: (v: T) => void;
  opciones: readonly { valor: T; texto: ReactNode }[];
  etiqueta: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={etiqueta}
      className={cn('mb-5 sin-barra flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-tarjeta p-1', className)}
    >
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          aria-pressed={valor === o.valor}
          onClick={() => alCambiar(o.valor)}
          className="flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-suave transition-colors hover:text-texto aria-pressed:bg-accion aria-pressed:text-white"
        >
          {o.texto}
        </button>
      ))}
    </div>
  );
}
