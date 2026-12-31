import { useState } from 'react';
import { toast } from 'sonner';
import { api, invalidar } from '@/lib/api';
import { hoy, instante, nombreCompleto, sumarDias } from '@/lib/formato';
import { avisarError } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Boton } from '@/ui/boton';
import { Campo, Entrada, Interruptor, Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

interface Props {
  alCerrar: () => void;
  fecha: string;
  zona: string;
  barberos: { id: string; nombre: string; apellido: string }[];
}

/** Franco, vacaciones, un trámite: en ese rato nadie puede reservar. */
export function DialogoBloqueo({ alCerrar, fecha, zona, barberos }: Props) {
  const { barberiaId, membresia, puede } = useMembresia();
  const todos = puede('bloqueos.gestionar.todos');
  const [barberoId, setBarberoId] = useState(todos ? '' : (membresia?.barberoId ?? ''));
  const [entero, setEntero] = useState(true);
  const [desde, setDesde] = useState(fecha);
  const [hasta, setHasta] = useState(fecha);
  const [de, setDe] = useState('13:00');
  const [a, setA] = useState('14:00');
  const [motivo, setMotivo] = useState('');
  const crear = api.useMutation('post', '/barberias/{barberiaId}/bloqueos', {
    onSuccess: () => {
      toast.success('Horario bloqueado');
      alCerrar();
      return invalidar('bloqueos', 'disponibilidad');
    },
    onError: avisarError,
  });
  const inicio = instante(desde, entero ? '00:00' : de, zona);
  const fin = entero ? instante(sumarDias(hasta < desde ? desde : hasta, 1), '00:00', zona) : instante(desde, a, zona);
  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo="Bloquear horario"
      descripcion="Nadie va a poder reservar en ese rato. Los turnos ya tomados no se tocan."
    >
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          crear.mutate({
            params: { path: { barberiaId } },
            body: { inicio, fin, ...(barberoId && { barberoId }), ...(motivo.trim() && { motivo: motivo.trim() }) },
          });
        }}
      >
        {todos && (
          <Campo etiqueta="Para quién">
            <Selector value={barberoId} onChange={(e) => setBarberoId(e.target.value)}>
              <option value="">Toda la barbería</option>
              {barberos.map((b) => (
                <option key={b.id} value={b.id}>
                  {nombreCompleto(b)}
                </option>
              ))}
            </Selector>
          </Campo>
        )}
        <Interruptor titulo="Todo el día" activo={entero} alCambiar={setEntero} />
        <div className="grid grid-cols-2 gap-4">
          <Campo etiqueta={entero ? 'Desde' : 'Día'} className={entero ? '' : 'col-span-2'}>
            <Entrada type="date" required min={hoy(zona)} value={desde} onChange={(e) => setDesde(e.target.value)} />
          </Campo>
          {entero ? (
            <Campo etiqueta="Hasta, inclusive">
              <Entrada
                type="date"
                required
                min={desde}
                value={hasta < desde ? desde : hasta}
                onChange={(e) => setHasta(e.target.value)}
              />
            </Campo>
          ) : (
            <>
              <Campo etiqueta="Desde las">
                <Entrada type="time" required value={de} onChange={(e) => setDe(e.target.value)} />
              </Campo>
              <Campo etiqueta="Hasta las" error={a <= de ? 'Tiene que ser más tarde' : undefined}>
                <Entrada type="time" required value={a} onChange={(e) => setA(e.target.value)} />
              </Campo>
            </>
          )}
        </div>
        <Campo etiqueta="Motivo" opcional ayuda="Lo ve sólo tu equipo.">
          <Entrada value={motivo} maxLength={100} onChange={(e) => setMotivo(e.target.value)} placeholder="Vacaciones" />
        </Campo>
        <Boton type="submit" disabled={fin <= inicio} cargando={crear.isPending}>
          Bloquear
        </Boton>
      </form>
    </Dialogo>
  );
}
