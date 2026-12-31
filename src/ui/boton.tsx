import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utiles';

const VARIANTES = {
  solido: 'bg-accion text-white hover:bg-accion-fuerte',
  borde: 'border border-azul text-texto hover:bg-azul/15',
  sutil: 'bg-alta text-texto hover:bg-linea',
  fantasma: 'text-suave hover:bg-alta hover:text-texto',
  peligro: 'bg-peligro text-white hover:brightness-110',
};
const TAMANOS = {
  sm: 'min-h-9 px-4 text-sm',
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-13 px-7 text-base',
  icono: 'size-11 shrink-0',
};

interface Props extends ComponentProps<'button'> {
  variante?: keyof typeof VARIANTES;
  tam?: keyof typeof TAMANOS;
  cargando?: boolean;
  /** Aplica el estilo al hijo, por ejemplo un <Link>. */
  asChild?: boolean;
}

export function Boton({ variante = 'solido', tam = 'md', cargando, asChild, className, children, disabled, ...props }: Props) {
  const clases = cn(
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-colors select-none disabled:cursor-not-allowed disabled:opacity-55 [&_svg]:size-[1.15em] [&_svg]:shrink-0',
    VARIANTES[variante],
    TAMANOS[tam],
    className,
  );
  if (asChild)
    return (
      <Slot.Root className={clases} {...props}>
        {children}
      </Slot.Root>
    );
  return (
    <button type="button" className={clases} disabled={disabled || cargando} aria-busy={cargando || undefined} {...props}>
      {children}
      {cargando && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 animate-poste rayas" />}
    </button>
  );
}
