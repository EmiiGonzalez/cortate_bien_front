import { useMutation } from '@tanstack/react-query';
import { Ban, Check, CreditCard, RotateCcw, Star, UserRoundCog, UserX } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { http, invalidar } from '@/lib/api';
import { cuando } from '@/lib/formato';
import type { Accion, Turno } from '@/lib/turnos';
import { avisarError } from '@/lib/utiles';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';
import { DialogoAsignar } from './dialogo-asignar';
import { DialogoHorario } from './dialogo-horario';
import { DialogoResena } from './dialogo-resena';

type Sufijo =
  | 'confirmar'
  | 'cancelar'
  | 'completar'
  | 'ausente'
  | 'proponer'
  | 'reprogramar'
  | 'propuesta/aceptar'
  | 'propuesta/rechazar'
  | 'barbero';

/** El cliente y la barbería usan las mismas acciones en rutas distintas: esto elige la que corresponde. */
function useAccionTurno(turno: Turno, barberiaId?: string) {
  return useMutation({
    mutationFn: ({ accion, cuerpo }: { accion: Sufijo; cuerpo?: object; aviso?: string }) => {
      const base = barberiaId ? '/barberias/{barberiaId}/turnos/{id}' : '/turnos/{id}';
      return http.POST(`${base}/${accion}` as '/turnos/{id}/cancelar', {
        params: { path: { id: turno.id, barberiaId } as { id: string } },
        body: cuerpo ?? {},
      });
    },
    onSuccess: (_, { aviso }) => {
      if (aviso) toast.success(aviso);
      return invalidar('turnos', 'disponibilidad', 'resumen');
    },
    onError: (e) => {
      avisarError(e);
      // Casi siempre es que la otra parte ya lo cambió: se muestra cómo quedó.
      void invalidar('turnos');
    },
  });
}

export async function pagarSena(turnoId: string) {
  const { data } = await http.POST('/turnos/{id}/pago', { params: { path: { id: turnoId } }, body: { destino: 'WEB' } });
  window.location.assign(data!.url);
}

const enlaceRepetir = (t: Turno) => {
  const p = new URLSearchParams();
  t.servicios.forEach((s) => s.servicioId && p.append('servicio', s.servicioId));
  if (t.barbero && t.barberoElegido) p.set('barbero', t.barbero.id);
  return `/barberias/${t.barberia.id}/reservar?${p}`;
};

/** Botones según `turno.acciones`: la API decide qué se puede hacer, acá sólo se dibuja. */
export function AccionesTurno({ turno, barberiaId, tam = 'sm' }: { turno: Turno; barberiaId?: string; tam?: 'sm' | 'md' }) {
  const accionar = useAccionTurno(turno, barberiaId);
  const pagar = useMutation({ mutationFn: () => pagarSena(turno.id), onError: avisarError });
  const [dialogo, setDialogo] = useState<Accion | null>(null);
  const puede = (a: Accion) => turno.acciones.includes(a);
  const cerrar = () => setDialogo(null);
  const enCurso = (a: Sufijo) => accionar.isPending && accionar.variables.accion === a;
  const otro = barberiaId ? turno.cliente.nombre : turno.barberia.nombre;

  if (!turno.acciones.length) return null;
  return (
    <>
      {puede('PAGAR') && (
        <Boton tam={tam} cargando={pagar.isPending || pagar.isSuccess} onClick={() => pagar.mutate()}>
          <CreditCard /> Pagar la seña
        </Boton>
      )}
      {puede('ACEPTAR_PROPUESTA') && (
        <Boton
          tam={tam}
          cargando={enCurso('propuesta/aceptar')}
          onClick={() => accionar.mutate({ accion: 'propuesta/aceptar', aviso: 'Listo, el turno cambió de horario.' })}
        >
          <Check /> Aceptar el cambio
        </Boton>
      )}
      {puede('RECHAZAR_PROPUESTA') && (
        <Boton
          tam={tam}
          variante="borde"
          cargando={enCurso('propuesta/rechazar')}
          onClick={() => accionar.mutate({ accion: 'propuesta/rechazar', aviso: 'Queda el horario original.' })}
        >
          Mantener el horario
        </Boton>
      )}
      {puede('CONFIRMAR') && (
        <Boton
          tam={tam}
          cargando={enCurso('confirmar')}
          onClick={() => accionar.mutate({ accion: 'confirmar', aviso: 'Turno confirmado. Ya le avisamos al cliente.' })}
        >
          <Check /> Confirmar
        </Boton>
      )}
      {puede('COMPLETAR') && (
        <Boton
          tam={tam}
          cargando={enCurso('completar')}
          onClick={() => accionar.mutate({ accion: 'completar', aviso: 'Turno completado.' })}
        >
          <Check /> Vino
        </Boton>
      )}
      {puede('AUSENTE') && (
        <Boton
          tam={tam}
          variante="sutil"
          cargando={enCurso('ausente')}
          onClick={() => accionar.mutate({ accion: 'ausente', aviso: 'Quedó registrado que no vino.' })}
        >
          <UserX /> No vino
        </Boton>
      )}
      {puede('RESENAR') && (
        <Boton tam={tam} onClick={() => setDialogo('RESENAR')}>
          <Star /> Contar cómo te fue
        </Boton>
      )}
      {puede('REPETIR') && (
        <Boton tam={tam} variante="borde" asChild>
          <Link to={enlaceRepetir(turno)}>
            <RotateCcw /> Volver a reservar
          </Link>
        </Boton>
      )}
      {(puede('REPROGRAMAR') || puede('PROPONER')) && (
        <Boton tam={tam} variante="sutil" onClick={() => setDialogo('PROPONER')}>
          {puede('REPROGRAMAR') ? 'Cambiar horario' : turno.propuesta ? 'Proponer otro distinto' : 'Proponer otro horario'}
        </Boton>
      )}
      {puede('ASIGNAR') && (
        <Boton tam={tam} variante="sutil" onClick={() => setDialogo('ASIGNAR')}>
          <UserRoundCog /> {turno.barbero ? 'Cambiar barbero' : 'Asignar barbero'}
        </Boton>
      )}
      {puede('CANCELAR') && (
        <Boton tam={tam} variante="fantasma" onClick={() => setDialogo('CANCELAR')}>
          <Ban /> {barberiaId && turno.estado === 'PENDIENTE' ? 'Rechazar' : 'Cancelar'}
        </Boton>
      )}

      <DialogoHorario
        abierto={dialogo === 'PROPONER'}
        alCerrar={cerrar}
        turno={turno}
        barberiaId={barberiaId}
        directo={puede('REPROGRAMAR')}
        enviando={accionar.isPending}
        alEnviar={(cuerpo) =>
          accionar.mutate(
            {
              accion: barberiaId ? 'proponer' : 'reprogramar',
              cuerpo,
              aviso: puede('REPROGRAMAR')
                ? 'Listo, cambiaste el horario.'
                : `Le avisamos a ${otro}. El turno sigue en pie mientras tanto.`,
            },
            { onSuccess: cerrar },
          )
        }
      />
      {barberiaId && (
        <DialogoAsignar
          abierto={dialogo === 'ASIGNAR'}
          alCerrar={cerrar}
          turno={turno}
          barberiaId={barberiaId}
          enviando={accionar.isPending}
          alElegir={(barberoId) =>
            accionar.mutate({ accion: 'barbero', cuerpo: { barberoId }, aviso: 'Barbero asignado.' }, { onSuccess: cerrar })
          }
        />
      )}
      <DialogoResena abierto={dialogo === 'RESENAR'} alCerrar={cerrar} turno={turno} />
      <DialogoCancelar
        abierto={dialogo === 'CANCELAR'}
        alCerrar={cerrar}
        turno={turno}
        esBarberia={!!barberiaId}
        enviando={accionar.isPending}
        alEnviar={(motivo) =>
          accionar.mutate(
            { accion: 'cancelar', cuerpo: motivo ? { motivo } : {}, aviso: 'Turno cancelado.' },
            { onSuccess: cerrar },
          )
        }
      />
    </>
  );
}

/** Dice qué pasa con la seña antes de cancelar, no después. */
function destinoSena(t: Turno, esBarberia: boolean): string | null {
  if (t.pago?.estado !== 'APROBADO') return null;
  if (esBarberia) return 'La seña se le devuelve completa al cliente.';
  const aTiempo = new Date() <= new Date(t.cambiosHasta);
  if (t.estado !== 'CONFIRMADO' || aTiempo || t.propuesta?.autor === 'BARBERIA') return 'Te devolvemos la seña completa.';
  return `Podías cancelar con devolución hasta ${cuando(t.cambiosHasta, t.barberia.zonaHoraria).toLowerCase()}. Si cancelás ahora, la seña queda para la barbería.`;
}

function DialogoCancelar({
  abierto,
  alCerrar,
  turno,
  esBarberia,
  enviando,
  alEnviar,
}: {
  abierto: boolean;
  alCerrar: () => void;
  turno: Turno;
  esBarberia: boolean;
  enviando: boolean;
  alEnviar: (motivo: string) => void;
}) {
  const [motivo, setMotivo] = useState('');
  const sena = destinoSena(turno, esBarberia);
  return (
    <Dialogo
      abierto={abierto}
      alCerrar={alCerrar}
      titulo="¿Cancelamos el turno?"
      descripcion={`${cuando(turno.inicio, turno.barberia.zonaHoraria)}, ${esBarberia ? turno.cliente.nombre : turno.barberia.nombre}.`}
    >
      {sena && <p className="mb-4 rounded-2xl bg-alta px-4 py-3">{sena}</p>}
      <Campo etiqueta={esBarberia ? 'Motivo, se lo mostramos al cliente' : 'Motivo'} opcional>
        <AreaTexto value={motivo} maxLength={200} onChange={(e) => setMotivo(e.target.value)} />
      </Campo>
      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Boton variante="sutil" onClick={alCerrar}>
          Mantener el turno
        </Boton>
        <Boton variante="peligro" cargando={enviando} onClick={() => alEnviar(motivo.trim())}>
          Cancelar turno
        </Boton>
      </div>
    </Dialogo>
  );
}
