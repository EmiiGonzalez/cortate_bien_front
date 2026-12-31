import { Banknote, CalendarPlus, MapPin, MessageCircle, Phone, StickyNote } from 'lucide-react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { api } from '@/lib/api';
import { cuando, duracion, fechaDe, fechaLarga, hora, monto, nombreCompleto, pesos } from '@/lib/formato';
import { descargarCalendario } from '@/lib/calendario';
import { ESTADOS, EVENTOS, PAGOS, serviciosDe, type TurnoDetalle } from '@/lib/turnos';
import { avisarError, cn } from '@/lib/utiles';
import { Avatar, Chip, Tarjeta } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AccionesTurno } from './acciones-turno';
import { Propuesta } from './tarjeta-turno';

/** El turno completo. La misma pantalla para el cliente y para la barbería. */
export function DetalleTurno({
  turno: t,
  barberiaId,
  puedeEscribir = true,
}: {
  turno: TurnoDetalle;
  barberiaId?: string;
  puedeEscribir?: boolean;
}) {
  const navegar = useNavigate();
  const zona = t.barberia.zonaHoraria;
  const estado = ESTADOS[t.estado];
  const vista = barberiaId ? 'barberia' : 'cliente';
  const chat = api.useMutation('post', '/chats', { onSuccess: (c) => void navegar(`/chats/${c.id}`), onError: avisarError });
  const chatEquipo = api.useMutation('post', '/barberias/{barberiaId}/chats', {
    onSuccess: (c) => void navegar(`/panel/${barberiaId}/mensajes/${c.id}`),
    onError: avisarError,
  });
  const activo = t.estado === 'CONFIRMADO' || t.estado === 'PENDIENTE' || t.estado === 'PENDIENTE_PAGO';
  const quien = barberiaId
    ? t.cliente
    : { nombre: t.barberia.nombre, telefono: t.barberia.telefono, foto: t.barberia.imagenPerfil };
  const escribir = () => {
    if (!barberiaId) return chat.mutate({ body: { barberiaId: t.barberia.id } });
    if (t.cliente.id) chatEquipo.mutate({ params: { path: { barberiaId } }, body: { clienteId: t.cliente.id } });
  };

  return (
    <div className="grid gap-4">
      <article className="overflow-hidden rounded-3xl border bg-tarjeta">
        <div className="flex flex-wrap items-start justify-between gap-3 p-5 pb-4 sm:p-7 sm:pb-5">
          <div>
            <p className="text-suave">{fechaLarga(fechaDe(t.inicio, zona))}</p>
            <p className="text-5xl leading-tight font-semibold tracking-tight tabular-nums sm:text-6xl">{hora(t.inicio, zona)}</p>
            <p className="text-suave">
              hasta las {hora(t.fin, zona)} · {duracion(t.duracionMin)}
            </p>
          </div>
          <Chip tono={estado.tono} className="px-3.5 py-2 text-sm">
            {estado.texto}
          </Chip>
        </div>
        <div aria-hidden className="h-2 troquel bg-repeat-x" />
        <div className="grid gap-5 p-5 sm:p-7">
          {t.estado === 'PENDIENTE_PAGO' && t.venceEn && (
            <p className="rounded-2xl bg-ambar/12 px-4 py-3">
              Te guardamos el lugar hasta las {hora(t.venceEn, zona)}. Pagá la seña para asegurarlo.
            </p>
          )}
          {t.estado === 'PENDIENTE' && (
            <p className="rounded-2xl bg-ambar/12 px-4 py-3">
              {barberiaId
                ? 'El cliente espera tu confirmación'
                : 'La barbería tiene que confirmarlo. Te avisamos apenas responda'}
              {t.venceEn && `. Vence ${cuando(t.venceEn, zona).toLowerCase()}`}.
            </p>
          )}
          {t.motivoCancelacion && (
            <p className="rounded-2xl bg-rojo/10 px-4 py-3">
              {t.canceladoPor === 'CLIENTE' ? 'Canceló el cliente' : 'Canceló la barbería'}: “{t.motivoCancelacion}”
            </p>
          )}
          <div className="flex items-center gap-4">
            <Avatar nombre={quien.nombre} foto={quien.foto} className="size-14" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-semibold">{quien.nombre}</p>
              <p className="text-suave">{t.barbero ? `Atiende ${nombreCompleto(t.barbero)}` : 'Falta asignar barbero'}</p>
            </div>
          </div>
          <ul className="grid gap-1.5 border-t pt-5">
            {t.servicios.map((s, i) => (
              <li key={i} className="flex justify-between gap-4">
                <span>{s.nombre}</span>
                <span className="text-suave">{pesos(s.precio)}</span>
              </li>
            ))}
            <li className="mt-1 flex justify-between gap-4 text-lg font-semibold">
              <span>Total</span>
              <span>{pesos(t.precio)}</span>
            </li>
            {t.sena > 0 && (
              <li className="flex items-center justify-between gap-4 text-suave">
                <span className="flex items-center gap-2">
                  <Banknote className="size-4" aria-hidden /> Seña de {monto(t.sena)}
                </span>
                {t.pago && <Chip tono={PAGOS[t.pago.estado].tono}>{PAGOS[t.pago.estado].texto}</Chip>}
              </li>
            )}
            {t.pago?.estado === 'APROBADO' && t.precio > t.sena && activo && (
              <li className="text-sm text-tenue">En la barbería quedan por pagar {monto(t.precio - t.sena)}.</li>
            )}
          </ul>
          {t.notas && (
            <p className="flex gap-3 border-t pt-5 text-suave">
              <StickyNote className="mt-0.5 size-5 shrink-0 text-tenue" aria-hidden /> {t.notas}
            </p>
          )}
        </div>
        <Propuesta turno={t} vista={vista} className="sm:px-7" />
        {t.acciones.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t p-4 sm:px-7">
            <AccionesTurno turno={t} barberiaId={barberiaId} tam="md" />
          </div>
        )}
      </article>

      <div className="flex flex-wrap gap-2">
        {puedeEscribir && (!barberiaId || t.cliente.id) && (
          <Atajo icono={<MessageCircle />} alTocar={escribir} cargando={chat.isPending || chatEquipo.isPending}>
            Escribir
          </Atajo>
        )}
        {quien.telefono && (
          <Boton variante="borde" asChild>
            <a href={`tel:${quien.telefono.replace(/[^\d+]/g, '')}`}>
              <Phone /> Llamar
            </a>
          </Boton>
        )}
        {!barberiaId && activo && (
          <>
            <Boton variante="borde" asChild>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${t.barberia.latitud},${t.barberia.longitud}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin /> Cómo llegar
              </a>
            </Boton>
            <Atajo
              icono={<CalendarPlus />}
              alTocar={() =>
                descargarCalendario({
                  id: t.id,
                  titulo: `${serviciosDe(t)} en ${t.barberia.nombre}`,
                  lugar: t.barberia.direccion,
                  inicio: t.inicio,
                  fin: t.fin,
                })
              }
            >
              Agendar
            </Atajo>
          </>
        )}
      </div>

      <Tarjeta>
        <h2 className="mb-4 font-semibold">Qué fue pasando</h2>
        <ol className="grid">
          {t.historial.map((e, i) => (
            <li key={i} className="grid grid-cols-[auto_1fr] gap-x-4">
              <span aria-hidden className="grid grid-rows-[auto_1fr] justify-items-center">
                <span className={cn('mt-1.5 size-2.5 rotate-45', i === t.historial.length - 1 ? 'bg-azul' : 'bg-tenue')} />
                {i < t.historial.length - 1 && <span className="my-1 w-px bg-linea" />}
              </span>
              <span className="pb-4">
                <span className="block">
                  {EVENTOS[e.tipo] ?? e.tipo}
                  {e.autor && <span className="text-suave"> · {e.autor}</span>}
                </span>
                <span className="block text-sm text-tenue">{cuando(e.fecha, zona)}</span>
              </span>
            </li>
          ))}
        </ol>
      </Tarjeta>
    </div>
  );
}

const Atajo = ({
  icono,
  alTocar,
  cargando,
  children,
}: {
  icono: ReactNode;
  alTocar: () => void;
  cargando?: boolean;
  children: ReactNode;
}) => (
  <Boton variante="borde" cargando={cargando} onClick={alTocar}>
    {icono} {children}
  </Boton>
);
