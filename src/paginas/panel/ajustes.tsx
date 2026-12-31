import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { EditorHorarios, type Horario, problemaDe } from '@/componentes/editor-horarios';
import { type Direccion, SelectorUbicacion } from '@/componentes/selector-ubicacion';
import { Fotos } from '@/componentes/subir-imagen';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import { avisarError, useFiltros, useTitulo } from '@/lib/utiles';
import { oNulo, v } from '@/lib/validar';
import { useMembresia } from '@/marcos/guardas';
import { Consulta, Tarjeta, Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Entrada, Interruptor, Selector } from '@/ui/campos';
import { ConConfirmacion } from '@/ui/dialogo';
import { Pestanas } from '@/ui/pestanas';

type Barberia = Esquemas['BarberiaAjustes'];
const VISTAS = [
  { valor: 'datos', texto: 'Datos y fotos' },
  { valor: 'horarios', texto: 'Horarios' },
  { valor: 'reservas', texto: 'Reservas' },
] as const;
type Vista = (typeof VISTAS)[number]['valor'];

export default function Ajustes() {
  useTitulo('Ajustes');
  const { barberiaId, puede } = useMembresia();
  const [f, fijar] = useFiltros();
  const vista = VISTAS.find((x) => x.valor === f.get('ver'))?.valor ?? 'datos';
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/ajustes', { params: { path: { barberiaId } } });
  return (
    <div className="max-w-4xl">
      <Titulo destacado="barbería">Tu</Titulo>
      <Pestanas<Vista> etiqueta="Ajustes" valor={vista} opciones={VISTAS} alCambiar={(x) => fijar({ ver: x !== 'datos' && x })} />
      <Consulta de={consulta}>
        {(b) => (
          <div className="grid gap-4">
            {vista === 'datos' && (
              <>
                <Datos b={b} />
                <Publicacion b={b} />
                {puede('barberia.eliminar') && <DarDeBaja b={b} />}
              </>
            )}
            {vista === 'horarios' && <Horarios b={b} />}
            {vista === 'reservas' && <Reglas b={b} />}
          </div>
        )}
      </Consulta>
    </div>
  );
}

function useGuardar(aviso: string) {
  const { barberiaId } = useMembresia();
  const m = api.useMutation('patch', '/barberias/{barberiaId}', {
    onSuccess: () => {
      toast.success(aviso);
      return invalidar('/barberias', '/yo');
    },
    onError: avisarError,
  });
  return {
    guardando: m.isPending,
    guardar: (body: Esquemas['ActualizarBarberiaDto'], luego?: () => void) =>
      m.mutate({ params: { path: { barberiaId } }, body }, { onSuccess: luego }),
  };
}

const esquema = z.object({
  nombre: v.texto(3, 60, 'Al menos 3 letras'),
  descripcion: v.texto(10, 1000, 'Contá un poco más, al menos 10 letras'),
  telefono: v.telefono,
});

function Datos({ b }: { b: Barberia }) {
  const { guardar, guardando } = useGuardar('Datos guardados');
  const [fotos, setFotos] = useState([...new Set([b.imagenPerfil, ...b.imagenes].filter((x): x is string => !!x))]);
  const [lugar, setLugar] = useState<Direccion>({ direccion: b.direccion, latitud: b.latitud, longitud: b.longitud });
  const f = useForm({
    resolver: zodResolver(esquema),
    defaultValues: { nombre: b.nombre, descripcion: b.descripcion, telefono: b.telefono ?? '' },
  });
  const { errors } = f.formState;
  return (
    <Tarjeta className="sm:p-6">
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(e) =>
          void f.handleSubmit(({ telefono, ...d }) =>
            guardar({ ...d, ...lugar, telefono: oNulo(telefono), imagenPerfil: fotos[0] ?? null, imagenes: fotos }),
          )(e)
        }
      >
        <Fotos valor={fotos} alCambiar={setFotos} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre" error={errors.nombre?.message}>
            <Entrada {...f.register('nombre')} />
          </Campo>
          <Campo etiqueta="Teléfono" opcional error={errors.telefono?.message} ayuda="Lo ven tus clientes.">
            <Entrada type="tel" {...f.register('telefono')} />
          </Campo>
        </div>
        <Campo etiqueta="Descripción" error={errors.descripcion?.message}>
          <AreaTexto maxLength={1000} {...f.register('descripcion')} />
        </Campo>
        <SelectorUbicacion
          valor={lugar}
          alCambiar={setLugar}
          error={lugar.direccion.trim().length < 5 ? 'Escribí la dirección' : undefined}
        />
        <Boton type="submit" className="justify-self-start" disabled={lugar.direccion.trim().length < 5} cargando={guardando}>
          Guardar
        </Boton>
      </form>
    </Tarjeta>
  );
}

function Publicacion({ b }: { b: Barberia }) {
  const { guardar, guardando } = useGuardar('Listo');
  if (b.estado !== 'ACTIVO' && b.estado !== 'INACTIVO') return null;
  return (
    <Tarjeta className="sm:p-6">
      <Interruptor
        titulo="Visible para reservar"
        detalle="Apagalo si cerrás por un tiempo. Los turnos ya tomados siguen en pie."
        activo={b.estado === 'ACTIVO'}
        disabled={guardando}
        alCambiar={(visible) => guardar({ visible })}
      />
    </Tarjeta>
  );
}

function DarDeBaja({ b }: { b: Barberia }) {
  const navegar = useNavigate();
  return (
    <Tarjeta className="grid justify-items-start gap-3 sm:p-6">
      <h2 className="text-lg font-semibold">Dar de baja la barbería</h2>
      <p className="text-suave">Deja de existir para tus clientes y tu equipo. Si es por un tiempo, te conviene ocultarla.</p>
      <ConConfirmacion
        titulo={`¿Damos de baja ${b.nombre}?`}
        descripcion="Se cancelan los turnos pendientes, se devuelven las señas y tu equipo pierde el acceso. No se puede deshacer."
        accion="Dar de baja"
        alConfirmar={async () => {
          await http.DELETE('/barberias/{barberiaId}', { params: { path: { barberiaId: b.id } } }).catch((e: unknown) => {
            avisarError(e);
            throw e;
          });
          await navegar('/panel');
          await invalidar('/yo', '/barberias');
        }}
        disparador={(abrir) => (
          <Boton variante="borde" className="border-rojo text-rojo hover:bg-rojo/10" onClick={abrir}>
            Dar de baja
          </Boton>
        )}
      />
    </Tarjeta>
  );
}

function Horarios({ b }: { b: Barberia }) {
  const [horarios, setHorarios] = useState<Horario[]>(b.horarios);
  const guardar = api.useMutation('put', '/barberias/{barberiaId}/horarios', {
    onSuccess: () => {
      toast.success('Horarios guardados');
      return invalidar('/barberias');
    },
    onError: avisarError,
  });
  return (
    <Tarjeta className="grid gap-4 sm:p-6">
      <p className="text-suave">
        Los turnos se ofrecen dentro de estos horarios. Para un feriado o vacaciones usá “Bloquear” en la agenda.
      </p>
      <EditorHorarios valor={horarios} alCambiar={setHorarios} />
      <Boton
        className="justify-self-start"
        disabled={horarios.some(problemaDe)}
        cargando={guardar.isPending}
        onClick={() => guardar.mutate({ params: { path: { barberiaId: b.id } }, body: { horarios } })}
      >
        Guardar horarios
      </Boton>
    </Tarjeta>
  );
}

const INTERVALOS = [10, 15, 20, 30, 45, 60];
const MINIMAS = [
  [0, 'Hasta último momento'],
  [30, '30 minutos antes'],
  [60, '1 hora antes'],
  [120, '2 horas antes'],
  [360, '6 horas antes'],
  [1440, 'Un día antes'],
] as const;
const MAXIMAS = [
  [7, 'Una semana'],
  [15, '15 días'],
  [30, 'Un mes'],
  [60, 'Dos meses'],
  [90, 'Tres meses'],
] as const;
const VENTANAS = [
  [0, 'Hasta la hora del turno'],
  [2, 'Hasta 2 horas antes'],
  [4, 'Hasta 4 horas antes'],
  [6, 'Hasta 6 horas antes'],
  [12, 'Hasta 12 horas antes'],
  [24, 'Hasta un día antes'],
  [48, 'Hasta dos días antes'],
] as const;

function Reglas({ b }: { b: Barberia }) {
  const { guardar, guardando } = useGuardar('Reglas guardadas');
  const [r, setR] = useState(b.reglas);
  const elegir = (
    campo: 'anticipacionMinimaMin' | 'anticipacionMaximaDias' | 'ventanaCambiosHoras',
    unidad: string,
    opciones: readonly (readonly [number, string])[],
  ) => (
    <Selector value={r[campo]} onChange={(e) => setR({ ...r, [campo]: Number(e.target.value) })}>
      {/* Un valor guardado fuera de la lista se respeta. */}
      {!opciones.some(([n]) => n === r[campo]) && <option value={r[campo]}>{`${r[campo]} ${unidad}`}</option>}
      {opciones.map(([n, texto]) => (
        <option key={n} value={n}>
          {texto}
        </option>
      ))}
    </Selector>
  );
  return (
    <Tarjeta className="grid gap-6 sm:p-6">
      <Interruptor
        titulo="Confirmar los turnos solos"
        detalle="Prendido, quien reserva ya tiene su turno. Apagado, cada pedido espera tu respuesta."
        activo={r.confirmacionAutomatica}
        alCambiar={(confirmacionAutomatica) => setR({ ...r, confirmacionAutomatica })}
      />
      <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">
        <Campo etiqueta="Ofrecer un horario cada" ayuda="Más seguido llena mejor los huecos; menos seguido ordena más la agenda.">
          <Selector value={r.intervaloMinutos} onChange={(e) => setR({ ...r, intervaloMinutos: Number(e.target.value) })}>
            {[...new Set([...INTERVALOS, r.intervaloMinutos])]
              .toSorted((x, y) => x - y)
              .map((n) => (
                <option key={n} value={n}>
                  {n} minutos
                </option>
              ))}
          </Selector>
        </Campo>
        <Campo etiqueta="Pueden reservar">{elegir('anticipacionMinimaMin', 'minutos antes', MINIMAS)}</Campo>
        <Campo etiqueta="Agenda abierta para">{elegir('anticipacionMaximaDias', 'días', MAXIMAS)}</Campo>
        <Campo etiqueta="Cambiar o cancelar sin costo" ayuda="Después de ese límite, la seña te queda.">
          {elegir('ventanaCambiosHoras', 'horas antes', VENTANAS)}
        </Campo>
      </div>
      <Boton
        className="justify-self-start"
        cargando={guardando}
        onClick={() =>
          guardar({
            confirmacionAutomatica: r.confirmacionAutomatica,
            intervaloMinutos: r.intervaloMinutos,
            anticipacionMinimaMin: r.anticipacionMinimaMin,
            anticipacionMaximaDias: r.anticipacionMaximaDias,
            ventanaCambiosHoras: r.ventanaCambiosHoras,
          })
        }
      >
        Guardar reglas
      </Boton>
    </Tarjeta>
  );
}
