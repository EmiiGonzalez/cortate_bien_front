import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Esquemas } from '@/lib/api';
import { monto, plural } from '@/lib/formato';
import { cn } from '@/lib/utiles';

type Plan = Esquemas['PlanVista'];

export function TarjetaPlan({
  plan: p,
  destacado,
  accion,
  children,
}: {
  plan: Plan;
  destacado?: boolean;
  accion?: ReactNode;
  children?: ReactNode;
}) {
  const incluye = [
    p.maxBarberos === null ? 'Barberos sin límite' : `Hasta ${plural(p.maxBarberos, 'barbero')}`,
    `${plural(p.turnosMaximos, 'reserva')} online por día en cada barbería`,
    'Turnos cargados por tu equipo sin límite',
    'Señas con tu Mercado Pago',
    p.soportePrioritario && 'Soporte prioritario',
  ].filter(Boolean);
  return (
    <article className={cn('flex flex-col rounded-3xl border bg-tarjeta p-6', destacado && 'border-azul')}>
      <h3 className="text-xl font-semibold">{p.nombre}</h3>
      <p className="mt-1 text-suave">{p.descripcion}</p>
      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight">{p.precio ? monto(p.precio) : 'Gratis'}</span>
        {p.precio > 0 && <span className="text-suave">cada {p.cantDias} días</span>}
      </p>
      <ul className="my-6 grid gap-2.5 text-[15px]">
        {incluye.map((t) => (
          <li key={String(t)} className="flex gap-2.5">
            <Check className="mt-0.5 size-4.5 shrink-0 text-celeste" aria-hidden /> {t}
          </li>
        ))}
      </ul>
      {children}
      {accion && <div className="mt-auto grid">{accion}</div>}
    </article>
  );
}
