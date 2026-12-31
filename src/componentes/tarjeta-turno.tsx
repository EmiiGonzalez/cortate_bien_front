import { ArrowRight, CalendarClock, Clock, MapPin, Scissors, User } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { cuando, diaMes, diaRelativo, duracion, fechaDe, hora, mes, nombreCompleto, pesos } from '@/lib/formato';
import { ESTADOS, serviciosDe, type Turno } from '@/lib/turnos';
import { cn } from '@/lib/utiles';
import { Chip } from '@/ui/basicos';

const BANDA = { azul: 'bg-azul', verde: 'bg-verde', ambar: 'bg-ambar', rojo: 'bg-rojo', gris: 'bg-tenue' };

/** El turno como un talón: fecha a la izquierda, detalle a la derecha y el troquel en el medio. */
export function TarjetaTurno({
  turno: t,
  a,
  vista,
  pie,
}: {
  turno: Turno;
  a: string;
  vista: 'cliente' | 'barberia';
  pie?: ReactNode;
}) {
  const zona = t.barberia.zonaHoraria;
  const estado = ESTADOS[t.estado];
  const fecha = fechaDe(t.inicio, zona);
  const titulo = vista === 'cliente' ? t.barberia.nombre : t.cliente.nombre;
  const apagado = t.estado === 'CANCELADO' || t.estado === 'VENCIDO';
  return (
    <article className={cn('relative overflow-hidden rounded-tarjeta border bg-tarjeta', apagado && 'opacity-75')}>
      <span aria-hidden className={cn('absolute inset-y-0 left-0 w-1.5', BANDA[estado.tono])} />
      <Link to={a} className="flex focus-visible:outline-offset-[-3px]">
        <div className="grid w-24 shrink-0 content-center justify-items-center py-4 pl-1.5 sm:w-28">
          <span className="text-sm text-suave">{diaRelativo(fecha, zona).split(' ')[0]}</span>
          <span className="text-3xl leading-none font-semibold">{diaMes(fecha)}</span>
          <span className="text-sm text-suave">{mes(fecha)}</span>
        </div>
        <span aria-hidden className="w-2 shrink-0 troquel bg-repeat-y" />
        <div className="min-w-0 flex-1 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-semibold tabular-nums">{hora(t.inicio, zona)}</span>
            <Chip tono={estado.tono}>{estado.texto}</Chip>
          </div>
          <h3 className="mt-1 truncate font-semibold">{titulo}</h3>
          <ul className="mt-1.5 grid gap-1 text-sm text-suave [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-tenue [&>li]:flex [&>li]:min-w-0 [&>li]:items-center [&>li]:gap-2">
            <li>
              <Scissors aria-hidden />
              <span className="truncate">
                {serviciosDe(t)} · {duracion(t.duracionMin)}
              </span>
            </li>
            <li>
              <User aria-hidden />
              <span className="truncate">{t.barbero ? nombreCompleto(t.barbero) : 'Sin barbero asignado'}</span>
            </li>
            {vista === 'cliente' && (
              <li>
                <MapPin aria-hidden />
                <span className="truncate">{t.barberia.direccion}</span>
              </li>
            )}
          </ul>
        </div>
        <span className="hidden self-center pr-4 text-suave sm:block">{pesos(t.precio)}</span>
      </Link>
      {t.propuesta?.estado === 'PENDIENTE' && <Propuesta turno={t} vista={vista} />}
      {pie && <div className="flex flex-wrap gap-2 border-t p-3 pl-4.5">{pie}</div>}
    </article>
  );
}

/** Los dos horarios lado a lado: el que está firme y el que se propone. */
export function Propuesta({ turno: t, vista, className }: { turno: Turno; vista: 'cliente' | 'barberia'; className?: string }) {
  const p = t.propuesta;
  if (!p || p.estado !== 'PENDIENTE') return null;
  const zona = t.barberia.zonaHoraria;
  const mia = (p.autor === 'CLIENTE') === (vista === 'cliente');
  const otro = vista === 'cliente' ? t.barberia.nombre : t.cliente.nombre;
  return (
    <div className={cn('grid gap-2 border-t bg-azul/10 p-4 pl-5', className)}>
      <p className="flex items-center gap-2 text-[15px] font-medium">
        <CalendarClock className="size-4 shrink-0 text-celeste" aria-hidden />
        {mia ? `Le propusiste otro horario a ${otro}` : `${otro} te propone otro horario`}
      </p>
      <p className="flex flex-wrap items-center gap-2 text-[15px]">
        <span className="text-suave">{cuando(t.inicio, zona)}</span>
        <ArrowRight className="size-4 text-celeste" aria-label="pasaría a" />
        <strong>{cuando(p.inicio, zona)}</strong>
        {p.barbero && p.barbero.id !== t.barbero?.id && <span>con {nombreCompleto(p.barbero)}</span>}
      </p>
      {p.mensaje && <p className="text-[15px] text-suave">“{p.mensaje}”</p>}
      <p className="flex items-center gap-1.5 text-sm text-tenue">
        <Clock className="size-3.5 shrink-0" aria-hidden />
        El turno sigue en pie hasta que {mia ? 'respondan' : 'aceptes'}. Vence {cuando(p.venceEn, zona).toLowerCase()}.
      </p>
    </div>
  );
}
