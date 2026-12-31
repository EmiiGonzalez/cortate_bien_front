import { api } from '@/lib/api';
import { useFiltros } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Consulta } from '@/ui/basicos';
import { Dialogo } from '@/ui/dialogo';
import { DetalleTurno } from './detalle-turno';

/** Abre el turno de `?turno=` sobre cualquier pantalla del panel: los avisos enlazan así. */
export function DialogoTurno() {
  const { barberiaId, puede } = useMembresia();
  const [f, fijar] = useFiltros();
  const id = f.get('turno');
  const consulta = api.useQuery(
    'get',
    '/barberias/{barberiaId}/turnos/{id}',
    { params: { path: { barberiaId, id: id ?? '' } } },
    { enabled: !!id },
  );
  return (
    <Dialogo
      abierto={!!id}
      alCerrar={() => fijar({ turno: null })}
      titulo={consulta.data?.cliente.nombre ?? 'Turno'}
      ancho="sm:max-w-2xl"
    >
      <Consulta de={consulta}>
        {(t) => <DetalleTurno turno={t} barberiaId={barberiaId} puedeEscribir={puede('chat.responder')} />}
      </Consulta>
    </Dialogo>
  );
}
