import { keepPreviousData } from '@tanstack/react-query';
import { CalendarPlus, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { DialogoBloqueo } from '@/componentes/dialogo-bloqueo';
import { DialogoNuevoTurno } from '@/componentes/dialogo-nuevo-turno';
import { type Columna, GrillaAgenda } from '@/componentes/grilla-agenda';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import {
  cuando,
  diaMes,
  diaRelativo,
  diaSemana,
  enZona,
  fechaDe,
  fechaLarga,
  hoy,
  nombreCompleto,
  sumarDias,
} from '@/lib/formato';
import type { Turno } from '@/lib/turnos';
import { avisarError, cn, useFiltros, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Avatar, Consulta, Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Entrada, Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';
import { Pestanas } from '@/ui/pestanas';

type Bloqueo = Esquemas['BloqueoVista'];

export default function Agenda() {
  useTitulo('Agenda');
  const { barberiaId } = useMembresia();
  const ficha = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId } } });
  return <Consulta de={ficha}>{(b) => <Contenido b={b} />}</Consulta>;
}

const lunesDe = (fecha: string, zona: string) => sumarDias(fecha, 1 - enZona(fecha, zona).weekday);

function Contenido({ b }: { b: Esquemas['BarberiaFicha'] }) {
  const { barberiaId, membresia, puede } = useMembresia();
  const zona = b.zonaHoraria;
  const [f, fijar] = useFiltros();
  const [nuevo, setNuevo] = useState<{ fecha: string; hora?: string; barberoId?: string } | null>(null);
  const [bloquear, setBloquear] = useState(false);
  const [bloqueo, setBloqueo] = useState<Bloqueo | null>(null);

  const verTodos = puede('turnos.ver.todos');
  const equipo = verTodos ? b.barberos : b.barberos.filter((x) => x.id === membresia?.barberoId);
  const fecha = /^\d{4}-\d\d-\d\d$/.test(f.get('fecha') ?? '') ? f.get('fecha')! : hoy(zona);
  const semana = f.get('vista') === 'semana';
  const barberoId = equipo.length === 1 ? equipo[0]!.id : (f.get('barbero') ?? '');
  const [desde, hasta] = semana ? [lunesDe(fecha, zona), sumarDias(lunesDe(fecha, zona), 6)] : [fecha, fecha];
  const rango = { params: { path: { barberiaId }, query: { desde, hasta, ...(barberoId && { barberoId }) } } };
  const { data: turnos = [], isPlaceholderData } = api.useQuery('get', '/barberias/{barberiaId}/turnos', rango, {
    placeholderData: keepPreviousData,
  });
  const { data: bloqueos = [] } = api.useQuery('get', '/barberias/{barberiaId}/bloqueos', rango, {
    placeholderData: keepPreviousData,
  });
  const vigentes = turnos.filter((t) => t.estado !== 'CANCELADO' && t.estado !== 'VENCIDO');
  const gestiona = puede('turnos.gestionar.todos', 'turnos.gestionar.propios');
  const bloquea = puede('bloqueos.gestionar.todos', 'bloqueos.gestionar.propios');

  const delDia = (dia: string) => {
    const inicio = enZona(dia, zona).toMillis();
    const fin = enZona(sumarDias(dia, 1), zona).toMillis();
    return bloqueos.filter((x) => Date.parse(x.inicio) < fin && Date.parse(x.fin) > inicio);
  };
  const columnas: Columna[] = semana
    ? Array.from({ length: 7 }, (_, i) => sumarDias(desde, i)).map((dia) => ({
        clave: dia,
        fecha: dia,
        barberoId: barberoId || undefined,
        titulo: (
          <button
            type="button"
            onClick={() => fijar({ fecha: dia, vista: null })}
            className={cn('rounded-full px-3 py-1.5 hover:bg-alta', dia === hoy(zona) && 'bg-accion hover:bg-accion')}
          >
            {diaSemana(dia)} {diaMes(dia)}
          </button>
        ),
        turnos: vigentes.filter((t) => fechaDe(t.inicio, zona) === dia),
        bloqueos: delDia(dia),
      }))
    : columnasDelDia(barberoId ? equipo.filter((x) => x.id === barberoId) : equipo, vigentes, fecha, delDia(fecha));

  return (
    <>
      <Titulo
        destacado="agenda"
        acciones={
          <>
            {bloquea && (
              <Boton variante="sutil" onClick={() => setBloquear(true)}>
                <Lock /> Bloquear
              </Boton>
            )}
            {gestiona && (
              <Boton
                onClick={() => setNuevo({ fecha: fecha < hoy(zona) ? hoy(zona) : fecha, barberoId: barberoId || undefined })}
              >
                <CalendarPlus /> Nuevo turno
              </Boton>
            )}
          </>
        }
      >
        La
      </Titulo>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Boton
          variante="sutil"
          tam="icono"
          aria-label={semana ? 'Semana anterior' : 'Día anterior'}
          onClick={() => fijar({ fecha: sumarDias(fecha, semana ? -7 : -1) })}
        >
          <ChevronLeft />
        </Boton>
        <Entrada
          type="date"
          aria-label="Fecha"
          value={fecha}
          onChange={(e) => e.target.value && fijar({ fecha: e.target.value })}
          className="h-11 w-40"
        />
        <Boton
          variante="sutil"
          tam="icono"
          aria-label={semana ? 'Semana siguiente' : 'Día siguiente'}
          onClick={() => fijar({ fecha: sumarDias(fecha, semana ? 7 : 1) })}
        >
          <ChevronRight />
        </Boton>
        {fecha !== hoy(zona) && (
          <Boton variante="fantasma" onClick={() => fijar({ fecha: null })}>
            Hoy
          </Boton>
        )}
        <p aria-live="polite" className="mr-auto hidden px-2 text-lg font-medium xl:block">
          {semana ? `${fechaLarga(desde)} al ${fechaLarga(hasta).toLowerCase()}` : fechaLarga(fecha)}
        </p>
        {equipo.length > 1 && (
          <Selector
            aria-label="Barbero"
            value={barberoId}
            onChange={(e) => fijar({ barbero: e.target.value })}
            className="h-11 w-auto"
          >
            <option value="">Todo el equipo</option>
            {equipo.map((x) => (
              <option key={x.id} value={x.id}>
                {nombreCompleto(x)}
              </option>
            ))}
          </Selector>
        )}
        <Pestanas
          etiqueta="Vista"
          className="mb-0"
          valor={semana ? 'semana' : 'dia'}
          alCambiar={(v) => fijar({ vista: v === 'semana' && v })}
          opciones={[
            { valor: 'dia', texto: 'Día' },
            { valor: 'semana', texto: 'Semana' },
          ]}
        />
      </div>
      <div className={cn(isPlaceholderData && 'opacity-60')}>
        <GrillaAgenda
          columnas={columnas}
          horarios={b.horarios}
          zona={zona}
          alTocarHueco={gestiona ? (c, hora) => setNuevo({ fecha: c.fecha, hora, barberoId: c.barberoId }) : undefined}
          alTocarBloqueo={bloquea ? setBloqueo : undefined}
        />
      </div>
      {nuevo && <DialogoNuevoTurno {...nuevo} alCerrar={() => setNuevo(null)} />}
      {bloquear && <DialogoBloqueo fecha={fecha} zona={zona} barberos={equipo} alCerrar={() => setBloquear(false)} />}
      {bloqueo && (
        <VerBloqueo
          bloqueo={bloqueo}
          zona={zona}
          quien={
            bloqueo.barberoId
              ? nombreCompleto(equipo.find((x) => x.id === bloqueo.barberoId) ?? { nombre: 'Un barbero' })
              : 'Toda la barbería'
          }
          alCerrar={() => setBloqueo(null)}
        />
      )}
    </>
  );
}

function columnasDelDia(barberos: Esquemas['BarberoPublico'][], turnos: Turno[], fecha: string, bloqueos: Bloqueo[]): Columna[] {
  const columnas: Columna[] = barberos.map((x) => ({
    clave: x.id,
    fecha,
    barberoId: x.id,
    titulo: (
      <>
        <Avatar nombre={nombreCompleto(x)} foto={x.foto} className="size-8 text-xs" />{' '}
        <span className="truncate">{x.nombre}</span>
      </>
    ),
    turnos: turnos.filter((t) => t.barbero?.id === x.id),
    bloqueos: bloqueos.filter((q) => !q.barberoId || q.barberoId === x.id),
  }));
  // Turnos de alguien que ya no está en el equipo, o que quedaron sin barbero.
  const sueltos = turnos.filter((t) => !barberos.some((x) => x.id === t.barbero?.id));
  if (sueltos.length || !columnas.length)
    columnas.push({
      clave: 'sin',
      fecha,
      titulo: <span className="text-ambar">Sin asignar</span>,
      turnos: sueltos,
      bloqueos: bloqueos.filter((q) => !q.barberoId),
    });
  return columnas;
}

function VerBloqueo({
  bloqueo: q,
  zona,
  quien,
  alCerrar,
}: {
  bloqueo: Bloqueo;
  zona: string;
  quien: string;
  alCerrar: () => void;
}) {
  const { barberiaId } = useMembresia();
  const [borrando, setBorrando] = useState(false);
  const quitar = async () => {
    setBorrando(true);
    try {
      await http.DELETE('/barberias/{barberiaId}/bloqueos/{id}', { params: { path: { barberiaId, id: q.id } } });
      toast.success('Ya se puede reservar en ese horario');
      void invalidar('bloqueos', 'disponibilidad');
      alCerrar();
    } catch (e) {
      avisarError(e);
      setBorrando(false);
    }
  };
  const largo = diaRelativo(fechaDe(q.inicio, zona), zona) !== diaRelativo(fechaDe(q.fin, zona), zona);
  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={q.motivo ?? 'Horario bloqueado'}
      descripcion={`${quien}. ${cuando(q.inicio, zona)} a ${largo ? cuando(q.fin, zona).toLowerCase() : enZona(q.fin, zona).toFormat('HH:mm')}.`}
    >
      <Boton variante="borde" cargando={borrando} onClick={() => void quitar()}>
        Desbloquear
      </Boton>
    </Dialogo>
  );
}
