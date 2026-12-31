import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { api, invalidar } from '@/lib/api';
import { duracion, fechaLarga, hora as horaDe, hoy, instante, nombreCompleto, pesos } from '@/lib/formato';
import { hace } from '@/lib/turnos';
import { avisarError, cn } from '@/lib/utiles';
import { v } from '@/lib/validar';
import { useMembresia } from '@/marcos/guardas';
import { Consulta, Esqueleto } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Entrada, Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

const esquema = z.object({
  servicioIds: z.array(z.string()).min(1, 'Elegí al menos un servicio').max(5, 'Hasta 5 servicios por turno'),
  barberoId: z.string().min(1, 'Elegí quién atiende'),
  fecha: z.string().min(1, 'Elegí el día'),
  hora: z.string().min(1, 'Elegí la hora'),
  clienteNombre: v.texto(2, 100, 'Escribí el nombre'),
  clienteTelefono: v.telefono,
  notas: z.string().max(300, 'Hasta 300 caracteres'),
});

interface Props {
  alCerrar: () => void;
  fecha: string;
  hora?: string;
  barberoId?: string;
}

/** Turno que pide alguien por teléfono o en el local. Lo carga el equipo y queda confirmado. */
export function DialogoNuevoTurno(p: Props) {
  const { barberiaId } = useMembresia();
  const ficha = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId } } });
  return (
    <Dialogo
      abierto
      alCerrar={p.alCerrar}
      titulo="Nuevo turno"
      descripcion="Para quien te lo pide por teléfono o en el local. Queda confirmado."
      ancho="sm:max-w-2xl"
    >
      <Consulta de={ficha} esqueleto={<Esqueleto className="h-80" />}>
        {(b) => <Formulario {...p} b={b} />}
      </Consulta>
    </Dialogo>
  );
}

function Formulario({
  b,
  alCerrar,
  fecha,
  hora,
  barberoId,
}: Props & {
  b: {
    zonaHoraria: string;
    servicios: { id: string; nombre: string; precio: number; duracionMin: number }[];
    barberos: { id: string; nombre: string; apellido: string; servicioIds: string[] }[];
  };
}) {
  const { barberiaId, membresia, puede } = useMembresia();
  // Quien sólo gestiona su agenda no puede cargarle turnos a otro.
  const barberos = puede('turnos.gestionar.todos') ? b.barberos : b.barberos.filter((x) => x.id === membresia?.barberoId);
  const f = useForm({
    resolver: zodResolver(esquema),
    defaultValues: {
      servicioIds: [] as string[],
      barberoId: barberoId ?? (barberos.length === 1 ? barberos[0]!.id : ''),
      fecha,
      hora: hora ?? '',
      clienteNombre: '',
      clienteTelefono: '',
      notas: '',
    },
  });
  const { errors } = f.formState;
  const [servicioIds, elegido, dia, horaElegida] = useWatch({
    control: f.control,
    name: ['servicioIds', 'barberoId', 'fecha', 'hora'],
  });
  const { data: libres } = api.useQuery(
    'get',
    '/barberias/{barberiaId}/turnos/disponibilidad',
    { params: { path: { barberiaId }, query: { fecha: dia, servicioIds, ...(elegido && { barberoId: elegido }) } } },
    { enabled: servicioIds.length > 0 && !!dia },
  );
  const crear = api.useMutation('post', '/barberias/{barberiaId}/turnos', {
    onSuccess: () => {
      toast.success('Turno cargado');
      alCerrar();
      return invalidar('turnos', 'disponibilidad', 'resumen');
    },
    onError: avisarError,
  });
  const servicios = b.servicios.filter((s) => servicioIds.includes(s.id));
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(e) =>
        void f.handleSubmit(({ fecha: d, hora: h, clienteTelefono, notas, ...resto }) =>
          crear.mutate({
            params: { path: { barberiaId } },
            body: {
              ...resto,
              inicio: instante(d, h, b.zonaHoraria),
              ...(clienteTelefono && { clienteTelefono }),
              ...(notas.trim() && { notas: notas.trim() }),
            },
          }),
        )(e)
      }
    >
      <Controller
        control={f.control}
        name="servicioIds"
        render={({ field }) => (
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm font-medium">Servicios</legend>
            <div className="flex flex-wrap gap-2">
              {b.servicios.map((s) => {
                const si = field.value.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={si}
                    onClick={() => field.onChange(si ? field.value.filter((x) => x !== s.id) : [...field.value, s.id])}
                    className="min-h-10 rounded-full border px-4 text-[15px] transition-colors hover:border-tenue aria-pressed:border-azul aria-pressed:bg-accion"
                  >
                    {s.nombre}
                  </button>
                );
              })}
            </div>
            {errors.servicioIds && (
              <p role="alert" className="text-sm text-rojo">
                {errors.servicioIds.message}
              </p>
            )}
          </fieldset>
        )}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Campo etiqueta="Barbero" error={errors.barberoId?.message}>
          <Selector {...f.register('barberoId')}>
            <option value="">Elegí</option>
            {barberos.map((x) => {
              const puedeHacerlo = hace(x, servicioIds);
              return (
                <option key={x.id} value={x.id} disabled={!puedeHacerlo}>
                  {nombreCompleto(x)}
                  {!puedeHacerlo && ' (no hace ese servicio)'}
                </option>
              );
            })}
          </Selector>
        </Campo>
        <Campo etiqueta="Día" error={errors.fecha?.message}>
          <Entrada type="date" min={hoy(b.zonaHoraria)} {...f.register('fecha')} />
        </Campo>
        <Campo etiqueta="Hora" error={errors.hora?.message}>
          <Entrada type="time" step={300} {...f.register('hora')} />
        </Campo>
      </div>
      {libres && libres.horarios.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-suave">Horarios libres, {fechaLarga(dia).toLowerCase()}</p>
          <div className="sin-barra flex gap-2 overflow-x-auto pb-1">
            {libres.horarios.map((h) => (
              <button
                key={h.inicio}
                type="button"
                aria-pressed={h.hora === horaElegida}
                onClick={() => {
                  f.setValue('hora', horaDe(h.inicio, b.zonaHoraria), { shouldValidate: true });
                  if (!elegido)
                    f.setValue('barberoId', barberos.find((x) => h.barberoIds.includes(x.id))?.id ?? '', {
                      shouldValidate: true,
                    });
                }}
                className="min-h-10 shrink-0 rounded-full border px-3.5 text-sm font-medium tabular-nums hover:border-azul aria-pressed:border-azul aria-pressed:bg-accion"
              >
                {h.hora}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre del cliente" error={errors.clienteNombre?.message}>
          <Entrada autoComplete="off" {...f.register('clienteNombre')} />
        </Campo>
        <Campo etiqueta="Teléfono" opcional error={errors.clienteTelefono?.message}>
          <Entrada type="tel" autoComplete="off" {...f.register('clienteTelefono')} />
        </Campo>
      </div>
      <Campo etiqueta="Notas" opcional error={errors.notas?.message}>
        <AreaTexto {...f.register('notas')} />
      </Campo>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={cn('text-suave', !servicios.length && 'invisible')}>
          {pesos(servicios.reduce((n, s) => n + s.precio, 0))} · {duracion(servicios.reduce((n, s) => n + s.duracionMin, 0))}
        </p>
        <Boton type="submit" cargando={crear.isPending}>
          Cargar turno
        </Boton>
      </div>
    </form>
  );
}
