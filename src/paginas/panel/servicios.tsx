import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowDown, ArrowUp, Pencil, Plus, Scissors, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import { duracion, pesos } from '@/lib/formato';
import { avisarError, cn, useTitulo } from '@/lib/utiles';
import { oNulo, v } from '@/lib/validar';
import { useMembresia } from '@/marcos/guardas';
import { Chip, Consulta, Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Entrada } from '@/ui/campos';
import { ConConfirmacion, Dialogo } from '@/ui/dialogo';

type Servicio = Esquemas['ServicioVista'];

export default function Servicios() {
  useTitulo('Servicios');
  const { barberiaId } = useMembresia();
  const [editando, setEditando] = useState<Servicio | 'nuevo' | null>(null);
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/servicios', { params: { path: { barberiaId } } });
  const cambiar = api.useMutation('patch', '/barberias/{barberiaId}/servicios/{id}', {
    onSuccess: () => invalidar('/barberias'),
    onError: avisarError,
  });
  const de = (id: string) => ({ params: { path: { barberiaId, id } } });

  const mover = async (lista: Servicio[], i: number, paso: number) => {
    const orden = [...lista];
    const [s] = orden.splice(i, 1);
    orden.splice(i + paso, 0, s!);
    try {
      await Promise.all(
        orden.map(
          (x, n) => x.orden !== n && http.PATCH('/barberias/{barberiaId}/servicios/{id}', { ...de(x.id), body: { orden: n } }),
        ),
      );
    } catch (e) {
      avisarError(e);
    }
    void invalidar('/barberias');
  };

  return (
    <>
      <Titulo
        destacado="servicios"
        detalle="Lo que cobra cada turno y cuánto ocupa en la agenda sale de acá."
        acciones={
          <Boton onClick={() => setEditando('nuevo')}>
            <Plus /> Agregar servicio
          </Boton>
        }
      >
        Tus
      </Titulo>
      <Consulta de={consulta}>
        {(lista) =>
          lista.length ? (
            <ul className="grid gap-2.5">
              {lista.map((s, i) => (
                <li
                  key={s.id}
                  className={cn(
                    'flex flex-wrap items-center gap-x-4 gap-y-2 rounded-tarjeta border bg-tarjeta p-4',
                    !s.activo && 'opacity-70',
                  )}
                >
                  <div className="min-w-0 flex-1 basis-52">
                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                      {s.nombre} {!s.activo && <Chip>Oculto</Chip>}
                    </p>
                    {s.descripcion && <p className="text-sm text-suave">{s.descripcion}</p>}
                    <p className="mt-0.5 text-suave">
                      <strong className="font-semibold text-texto">{pesos(s.precio)}</strong> · {duracion(s.duracionMin)}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <Boton
                      variante="fantasma"
                      tam="icono"
                      aria-label={`Subir ${s.nombre}`}
                      disabled={!i}
                      onClick={() => void mover(lista, i, -1)}
                    >
                      <ArrowUp />
                    </Boton>
                    <Boton
                      variante="fantasma"
                      tam="icono"
                      aria-label={`Bajar ${s.nombre}`}
                      disabled={i === lista.length - 1}
                      onClick={() => void mover(lista, i, 1)}
                    >
                      <ArrowDown />
                    </Boton>
                    <Boton
                      variante="fantasma"
                      tam="sm"
                      onClick={() => cambiar.mutate({ ...de(s.id), body: { activo: !s.activo } })}
                    >
                      {s.activo ? 'Ocultar' : 'Mostrar'}
                    </Boton>
                    <Boton variante="fantasma" tam="icono" aria-label={`Editar ${s.nombre}`} onClick={() => setEditando(s)}>
                      <Pencil />
                    </Boton>
                    <ConConfirmacion
                      titulo={`¿Borramos ${s.nombre}?`}
                      descripcion="Los turnos ya reservados lo conservan. Si es por un tiempo, te conviene ocultarlo."
                      accion="Borrar"
                      alConfirmar={async () => {
                        await http.DELETE('/barberias/{barberiaId}/servicios/{id}', de(s.id)).catch((e: unknown) => {
                          avisarError(e);
                          throw e;
                        });
                        await invalidar('/barberias');
                      }}
                      disparador={(abrir) => (
                        <Boton variante="fantasma" tam="icono" aria-label={`Borrar ${s.nombre}`} onClick={abrir}>
                          <Trash2 />
                        </Boton>
                      )}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Vacio
              icono={Scissors}
              titulo="Cargá tu primer servicio"
              accion={<Boton onClick={() => setEditando('nuevo')}>Agregar servicio</Boton>}
            >
              Sin servicios nadie puede reservar: de ellos salen el precio y la duración del turno.
            </Vacio>
          )
        }
      </Consulta>
      {editando && <Formulario servicio={editando === 'nuevo' ? null : editando} alCerrar={() => setEditando(null)} />}
    </>
  );
}

const esquema = z.object({
  nombre: v.texto(2, 50, 'Ponele un nombre'),
  descripcion: z.string().trim().max(200, 'Hasta 200 caracteres'),
  precio: v.precio,
  duracionMin: v.entero(5, 480),
});
export type DatosServicio = z.infer<typeof esquema>;

function Formulario({ servicio, alCerrar }: { servicio: Servicio | null; alCerrar: () => void }) {
  const { barberiaId } = useMembresia();
  const f = useForm({
    resolver: zodResolver(esquema),
    defaultValues: {
      nombre: servicio?.nombre ?? '',
      descripcion: servicio?.descripcion ?? '',
      precio: servicio?.precio ?? NaN,
      duracionMin: servicio?.duracionMin ?? 30,
    },
  });
  const { errors, isSubmitting } = f.formState;
  const guardar = async ({ descripcion, ...d }: DatosServicio) => {
    const body = { ...d, descripcion: oNulo(descripcion) };
    try {
      if (servicio)
        await http.PATCH('/barberias/{barberiaId}/servicios/{id}', { params: { path: { barberiaId, id: servicio.id } }, body });
      else await http.POST('/barberias/{barberiaId}/servicios', { params: { path: { barberiaId } }, body });
      toast.success(servicio ? 'Servicio actualizado' : 'Servicio agregado');
      void invalidar('/barberias', '/yo');
      alCerrar();
    } catch (e) {
      avisarError(e);
    }
  };
  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={servicio ? 'Editar servicio' : 'Nuevo servicio'}
      descripcion={servicio ? 'Los turnos ya reservados mantienen su precio y duración.' : undefined}
    >
      <form noValidate className="grid gap-4" onSubmit={(e) => void f.handleSubmit(guardar)(e)}>
        <Campo etiqueta="Nombre" error={errors.nombre?.message}>
          <Entrada placeholder="Corte + barba" {...f.register('nombre')} />
        </Campo>
        <div className="grid grid-cols-2 gap-4">
          <Campo etiqueta="Precio en pesos" error={errors.precio?.message}>
            <Entrada type="number" min={0} step="any" inputMode="decimal" {...f.register('precio', { valueAsNumber: true })} />
          </Campo>
          <Campo etiqueta="Duración en minutos" error={errors.duracionMin?.message}>
            <Entrada
              type="number"
              min={5}
              max={480}
              step={5}
              inputMode="numeric"
              {...f.register('duracionMin', { valueAsNumber: true })}
            />
          </Campo>
        </div>
        <Campo etiqueta="Qué incluye" opcional error={errors.descripcion?.message}>
          <AreaTexto maxLength={200} {...f.register('descripcion')} />
        </Campo>
        <Boton type="submit" cargando={isSubmitting}>
          Guardar
        </Boton>
      </form>
    </Dialogo>
  );
}
