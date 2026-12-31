import { api } from '@/lib/api';
import { cuando, fechaDe, nombreCompleto } from '@/lib/formato';
import { hace, type Turno } from '@/lib/turnos';
import { Avatar, Chip, Consulta, Esqueleto } from '@/ui/basicos';
import { Dialogo } from '@/ui/dialogo';

interface Props {
  abierto: boolean;
  alCerrar: () => void;
  turno: Turno;
  barberiaId: string;
  enviando: boolean;
  alElegir: (barberoId: string) => void;
}

export function DialogoAsignar({ abierto, alCerrar, turno, ...p }: Props) {
  return (
    <Dialogo
      abierto={abierto}
      alCerrar={alCerrar}
      titulo="¿Quién lo atiende?"
      descripcion={`${turno.cliente.nombre}, ${cuando(turno.inicio, turno.barberia.zonaHoraria).toLowerCase()}. ${turno.barberoElegido ? 'El cliente había pedido a este barbero: le avisamos del cambio.' : ''}`}
    >
      <Lista turno={turno} {...p} />
    </Dialogo>
  );
}

function Lista({ turno, barberiaId, enviando, alElegir }: Omit<Props, 'abierto' | 'alCerrar'>) {
  const servicioIds = turno.servicios.flatMap((s) => s.servicioId ?? []);
  const equipo = api.useQuery('get', '/barberias/{barberiaId}/equipo', { params: { path: { barberiaId } } });
  const { data: dia } = api.useQuery(
    'get',
    '/barberias/{barberiaId}/turnos/disponibilidad',
    { params: { path: { barberiaId }, query: { fecha: fechaDe(turno.inicio, turno.barberia.zonaHoraria), servicioIds } } },
    { enabled: servicioIds.length > 0 },
  );
  const libres = dia?.horarios.find((h) => Date.parse(h.inicio) === Date.parse(turno.inicio))?.barberoIds;
  return (
    <Consulta de={equipo} esqueleto={<Esqueleto className="h-40" />}>
      {({ barberos }) => (
        <ul className="grid gap-2">
          {barberos.map((b) => {
            const actual = b.id === turno.barbero?.id;
            const puede = hace(b, servicioIds);
            return (
              <li key={b.id}>
                <button
                  type="button"
                  disabled={actual || enviando || !puede}
                  onClick={() => alElegir(b.id)}
                  className="flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors hover:border-azul disabled:opacity-60 disabled:hover:border-linea"
                >
                  <Avatar nombre={nombreCompleto(b)} foto={b.foto} />
                  <span className="min-w-0 flex-1 truncate font-medium">{nombreCompleto(b)}</span>
                  {actual ? (
                    <Chip>Ahora</Chip>
                  ) : !puede ? (
                    <Chip>No hace este servicio</Chip>
                  ) : libres?.includes(b.id) ? (
                    <Chip tono="verde">Libre</Chip>
                  ) : (
                    libres && <Chip tono="ambar">Ocupado</Chip>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Consulta>
  );
}
