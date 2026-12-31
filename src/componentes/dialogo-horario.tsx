import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { api } from '@/lib/api';
import { cuando, hoy, nombreCompleto, sumarDias } from '@/lib/formato';
import { hace, type Turno } from '@/lib/turnos';
import { Consulta, Esqueleto } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';
import { type Hora, Horas, SinHoras, TiraDias } from './selector-horario';

interface Props {
  abierto: boolean;
  alCerrar: () => void;
  turno: Turno;
  barberiaId?: string;
  /** El cambio se aplica al instante; si no, es una propuesta. */
  directo: boolean;
  enviando: boolean;
  alEnviar: (cuerpo: { inicio: string; barberoId?: string; mensaje?: string }) => void;
}

export function DialogoHorario(p: Props) {
  const otro = p.barberiaId ? p.turno.cliente.nombre : p.turno.barberia.nombre;
  return (
    <Dialogo
      abierto={p.abierto}
      alCerrar={p.alCerrar}
      ancho="sm:max-w-2xl"
      titulo={p.directo ? 'Cambiar el horario' : 'Proponer otro horario'}
      descripcion={
        p.directo
          ? `Horario actual: ${cuando(p.turno.inicio, p.turno.barberia.zonaHoraria).toLowerCase()}.`
          : `${otro} tiene que aceptarlo. Mientras tanto, el turno sigue ${cuando(p.turno.inicio, p.turno.barberia.zonaHoraria).toLowerCase()}.`
      }
    >
      <Contenido {...p} />
    </Dialogo>
  );
}

const DIAS_POR_VEZ = 7;

function Contenido({ turno, barberiaId, directo, enviando, alEnviar }: Props) {
  const zona = turno.barberia.zonaHoraria;
  const [desde, setDesde] = useState(() => hoy(zona));
  const [dia, setDia] = useState<string | null>(null);
  const [hora, setHora] = useState<Hora | null>(null);
  const [barberoId, setBarberoId] = useState('');
  const [mensaje, setMensaje] = useState('');
  const query = { desde, dias: DIAS_POR_VEZ, ...(barberoId && { barberoId }) };
  const cliente = api.useQuery(
    'get',
    '/turnos/{id}/disponibilidad',
    { params: { path: { id: turno.id }, query } },
    { enabled: !barberiaId },
  );
  const barberia = api.useQuery(
    'get',
    '/barberias/{barberiaId}/turnos/{id}/disponibilidad',
    { params: { path: { id: turno.id, barberiaId: barberiaId ?? '' }, query } },
    { enabled: !!barberiaId },
  );
  const { data: ficha } = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId: turno.barberia.id } } });
  const ids = turno.servicios.map((s) => s.servicioId);
  const barberos = ficha?.barberos.filter((b) => hace(b, ids)) ?? [];
  const mover = (n: number) => {
    setDesde((d) => sumarDias(d, n));
    setDia(null);
    setHora(null);
  };

  return (
    <div className="grid gap-5">
      {barberos.length > 1 && (
        <Campo etiqueta="Barbero">
          <Selector
            value={barberoId}
            onChange={(e) => {
              setBarberoId(e.target.value);
              setHora(null);
            }}
          >
            <option value="">{turno.barbero ? `${nombreCompleto(turno.barbero)} (el de ahora)` : 'El primero disponible'}</option>
            {barberos
              .filter((b) => b.id !== turno.barbero?.id)
              .map((b) => (
                <option key={b.id} value={b.id}>
                  {nombreCompleto(b)}
                </option>
              ))}
          </Selector>
        </Campo>
      )}
      <Consulta de={barberiaId ? barberia : cliente} esqueleto={<Esqueleto className="h-56" />}>
        {(todos) => {
          // El horario que ya tiene no es un cambio, salvo que sea con otro barbero.
          const dias = barberoId
            ? todos
            : todos.map((d) => ({ ...d, horarios: d.horarios.filter((h) => h.inicio !== turno.inicio) }));
          const elegido = dias.find((d) => d.fecha === dia) ?? dias.find((d) => d.horarios.length) ?? dias[0];
          if (!elegido) return null;
          return (
            <div className="grid min-w-0 gap-4">
              <div className="flex items-center gap-1">
                <Boton
                  variante="fantasma"
                  tam="icono"
                  aria-label="Semana anterior"
                  disabled={desde <= hoy(zona)}
                  onClick={() => mover(-DIAS_POR_VEZ)}
                >
                  <ChevronLeft />
                </Boton>
                <div className="min-w-0 flex-1">
                  <TiraDias
                    dias={dias.map((d) => ({ fecha: d.fecha, libres: d.horarios.length }))}
                    elegido={elegido.fecha}
                    alElegir={(f) => {
                      setDia(f);
                      setHora(null);
                    }}
                  />
                </div>
                <Boton variante="fantasma" tam="icono" aria-label="Semana siguiente" onClick={() => mover(DIAS_POR_VEZ)}>
                  <ChevronRight />
                </Boton>
              </div>
              <Horas
                horas={elegido.horarios}
                elegida={hora?.inicio ?? null}
                alElegir={setHora}
                vacio={<SinHoras agotado={elegido.cupoAgotado} />}
              />
            </div>
          );
        }}
      </Consulta>
      {!directo && (
        <Campo etiqueta="Mensaje" opcional>
          <AreaTexto
            value={mensaje}
            maxLength={200}
            placeholder="Se me complicó, ¿podrá ser más tarde?"
            onChange={(e) => setMensaje(e.target.value)}
          />
        </Campo>
      )}
      <Boton
        disabled={!hora}
        cargando={enviando}
        onClick={() =>
          hora &&
          alEnviar({ inicio: hora.inicio, ...(barberoId && { barberoId }), ...(mensaje.trim() && { mensaje: mensaje.trim() }) })
        }
      >
        {hora ? `${directo ? 'Cambiar a' : 'Proponer'} ${cuando(hora.inicio, zona).toLowerCase()}` : 'Elegí un horario'}
      </Boton>
    </div>
  );
}
