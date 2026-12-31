import { Switch } from 'radix-ui';
import { cloneElement, type ComponentProps, type ReactElement, type ReactNode, useId } from 'react';
import { cn } from '@/lib/utiles';

const BASE =
  'w-full rounded-2xl border bg-hondo/60 px-4 text-base text-texto placeholder:text-tenue transition-colors hover:border-tenue/60 focus:border-azul focus:outline-none aria-invalid:border-rojo disabled:opacity-60';

export const Entrada = ({ className, ...p }: ComponentProps<'input'>) => <input className={cn(BASE, 'h-12', className)} {...p} />;

export const AreaTexto = ({ className, ...p }: ComponentProps<'textarea'>) => (
  <textarea className={cn(BASE, 'min-h-24 resize-y py-3', className)} {...p} />
);

export const Selector = ({ className, children, ...p }: ComponentProps<'select'>) => (
  <select
    className={cn(
      BASE,
      "h-12 appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23aab6c9%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:1.1rem] bg-[position:right_0.9rem_center] bg-no-repeat pr-10 [&>option]:bg-tarjeta",
      className,
    )}
    {...p}
  >
    {children}
  </select>
);

/** Etiqueta, control, ayuda y error, enlazados para lectores de pantalla. */
export function Campo({
  etiqueta,
  error,
  ayuda,
  opcional,
  children,
  className,
}: {
  etiqueta: ReactNode;
  error?: string;
  ayuda?: ReactNode;
  opcional?: boolean;
  children: ReactElement<ComponentProps<'input'>>;
  className?: string;
}) {
  const id = useId();
  const nota = error ?? ayuda;
  return (
    <div className={cn('grid min-w-0 content-start gap-1.5', className)}>
      <label htmlFor={children.props.id ?? id} className="text-sm font-medium">
        {etiqueta}
        {opcional && <span className="font-normal text-tenue"> (opcional)</span>}
      </label>
      {cloneElement(children, {
        id: children.props.id ?? id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': nota ? `${id}-nota` : undefined,
      })}
      {nota && (
        <p id={`${id}-nota`} role={error ? 'alert' : undefined} className={cn('text-sm', error ? 'text-rojo' : 'text-tenue')}>
          {nota}
        </p>
      )}
    </div>
  );
}

export function Interruptor({
  activo,
  alCambiar,
  titulo,
  detalle,
  disabled,
}: {
  activo: boolean;
  alCambiar: (v: boolean) => void;
  titulo: string;
  detalle?: ReactNode;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <label htmlFor={id} className="min-w-0">
        <span className="block font-medium">{titulo}</span>
        {detalle && <span className="block text-sm text-tenue">{detalle}</span>}
      </label>
      <Switch.Root
        id={id}
        checked={activo}
        onCheckedChange={alCambiar}
        disabled={disabled}
        className="h-7 w-12 shrink-0 rounded-full bg-linea p-0.5 transition-colors disabled:opacity-50 data-[state=checked]:bg-azul"
      >
        <Switch.Thumb className="block size-6 rounded-full bg-white transition-transform data-[state=checked]:translate-x-5" />
      </Switch.Root>
    </div>
  );
}

/** Opciones a la vista, para elegir una. */
export function Opciones<T extends string>({
  valor,
  alCambiar,
  opciones,
  etiqueta,
  className,
}: {
  valor: T;
  alCambiar: (v: T) => void;
  opciones: readonly { valor: T; texto: ReactNode; detalle?: ReactNode }[];
  etiqueta: string;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={etiqueta} className={cn('grid gap-2', className)}>
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          role="radio"
          aria-checked={valor === o.valor}
          onClick={() => alCambiar(o.valor)}
          className="min-h-11 rounded-2xl border px-4 py-2.5 text-left transition-colors hover:border-tenue/60 aria-checked:border-azul aria-checked:bg-azul/12"
        >
          <span className="block text-[15px] font-medium">{o.texto}</span>
          {o.detalle && <span className="block text-sm text-tenue">{o.detalle}</span>}
        </button>
      ))}
    </div>
  );
}
