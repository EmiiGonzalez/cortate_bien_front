import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import { DIAS, NOMBRE_DIA } from '@/lib/formato';
import { avisarError } from '@/lib/utiles';
import { oNulo, v } from '@/lib/validar';
import { useMembresia } from '@/marcos/guardas';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Entrada, Interruptor } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';
import { FotoPersona } from './subir-imagen';

type Barbero = Esquemas['BarberoVista'];
type Tramo = Esquemas['TramoDto'];

const esquema = z.object({
  nombre: v.texto(2, 50, 'Escribí el nombre'),
  apellido: z.string().trim().max(50, 'Hasta 50 caracteres'),
  bio: z.string().trim().max(280, 'Hasta 280 caracteres'),
  email: z.union([z.literal(''), v.email]),
});

export function DialogoBarbero({ barbero, alCerrar }: { barbero: Barbero | null; alCerrar: () => void }) {
  const { barberiaId } = useMembresia();
  const [foto, setFoto] = useState(barbero?.foto ?? null);
  const [servicioIds, setServicioIds] = useState(barbero?.servicioIds ?? []);
  const [horarios, setHorarios] = useState<Tramo[]>(barbero?.horarios ?? []);
  const { data: servicios = [] } = api.useQuery('get', '/barberias/{barberiaId}/servicios', { params: { path: { barberiaId } } });
  const f = useForm({
    resolver: zodResolver(esquema),
    defaultValues: { nombre: barbero?.nombre ?? '', apellido: barbero?.apellido ?? '', bio: barbero?.bio ?? '', email: '' },
  });
  const nombre = useWatch({ control: f.control, name: 'nombre' });
  const { errors, isSubmitting } = f.formState;
  const guardar = async ({ bio, email, ...d }: z.infer<typeof esquema>) => {
    const body = { ...d, bio: oNulo(bio), foto, servicioIds, horarios };
    try {
      if (barbero)
        await http.PATCH('/barberias/{barberiaId}/barberos/{id}', { params: { path: { barberiaId, id: barbero.id } }, body });
      else
        await http.POST('/barberias/{barberiaId}/barberos', {
          params: { path: { barberiaId } },
          body: { ...body, ...(email && { email }) },
        });
      toast.success(barbero ? 'Cambios guardados' : `${d.nombre} ya aparece para reservar`);
      void invalidar('/barberias', '/yo');
      alCerrar();
    } catch (e) {
      avisarError(e);
    }
  };
  return (
    <Dialogo abierto alCerrar={alCerrar} titulo={barbero ? 'Editar barbero' : 'Nuevo barbero'} ancho="sm:max-w-2xl">
      <form noValidate className="grid gap-6" onSubmit={(e) => void f.handleSubmit(guardar)(e)}>
        <FotoPersona nombre={nombre} valor={foto} alCambiar={setFoto} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre" error={errors.nombre?.message}>
            <Entrada {...f.register('nombre')} />
          </Campo>
          <Campo etiqueta="Apellido" opcional error={errors.apellido?.message}>
            <Entrada {...f.register('apellido')} />
          </Campo>
        </div>
        <Campo etiqueta="Presentación" opcional error={errors.bio?.message}>
          <AreaTexto maxLength={280} placeholder="Degradados y barba a navaja" {...f.register('bio')} />
        </Campo>
        {!barbero && (
          <Campo
            etiqueta="Email"
            opcional
            error={errors.email?.message}
            ayuda="Si lo cargás, lo invitamos a ver su propia agenda."
          >
            <Entrada type="email" autoComplete="off" {...f.register('email')} />
          </Campo>
        )}
        <div className="grid gap-4 border-t pt-5">
          <Interruptor
            titulo="Hace todos los servicios"
            activo={!servicioIds.length}
            alCambiar={(si) => setServicioIds(si ? [] : servicios.map((s) => s.id))}
          />
          {servicioIds.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {servicios.map((s) => {
                const si = servicioIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={si}
                    disabled={si && servicioIds.length === 1}
                    onClick={() => setServicioIds(si ? servicioIds.filter((x) => x !== s.id) : [...servicioIds, s.id])}
                    className="min-h-10 rounded-full border px-4 text-[15px] hover:border-tenue aria-pressed:border-azul aria-pressed:bg-accion"
                  >
                    {s.nombre}
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="grid gap-3 border-t pt-5">
          <Interruptor
            titulo="Atiende en el horario del local"
            detalle={horarios.length ? 'Apagado: atiende sólo en los horarios de abajo.' : undefined}
            activo={!horarios.length}
            alCambiar={(si) => setHorarios(si ? [] : DIAS.slice(1, 6).map((dia) => ({ dia, desde: '10:00', hasta: '18:00' })))}
          />
          {horarios.length > 0 && <Tramos valor={horarios} alCambiar={setHorarios} />}
        </div>
        <Boton type="submit" cargando={isSubmitting}>
          Guardar
        </Boton>
      </form>
    </Dialogo>
  );
}

function Tramos({ valor, alCambiar }: { valor: Tramo[]; alCambiar: (t: Tramo[]) => void }) {
  const cambiar = (i: number, c: Partial<Tramo>) => alCambiar(valor.map((t, n) => (n === i ? { ...t, ...c } : t)));
  return (
    <ul className="divide-y">
      {DIAS.map((dia) => (
        <li key={dia} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
          <span className="w-24 shrink-0 font-medium">{NOMBRE_DIA[dia]}</span>
          <div className="grid gap-2">
            {valor.map(
              (t, i) =>
                t.dia === dia && (
                  <span key={i} className="flex items-center gap-2">
                    <Entrada
                      type="time"
                      required
                      aria-label={`Desde, ${NOMBRE_DIA[dia].toLowerCase()}`}
                      value={t.desde}
                      onChange={(e) => e.target.value && cambiar(i, { desde: e.target.value })}
                      className="h-11 w-[7.5rem] px-3"
                    />
                    <span className="text-tenue">a</span>
                    <Entrada
                      type="time"
                      required
                      aria-label={`Hasta, ${NOMBRE_DIA[dia].toLowerCase()}`}
                      value={t.hasta}
                      onChange={(e) => e.target.value && cambiar(i, { hasta: e.target.value })}
                      className="h-11 w-[7.5rem] px-3"
                    />
                    <Boton
                      variante="fantasma"
                      tam="icono"
                      aria-label="Quitar horario"
                      onClick={() => alCambiar(valor.filter((_, n) => n !== i))}
                    >
                      <X />
                    </Boton>
                  </span>
                ),
            )}
          </div>
          <Boton
            variante="fantasma"
            tam="sm"
            className="ml-auto"
            onClick={() =>
              alCambiar([...valor, { dia, desde: valor.some((t) => t.dia === dia) ? '16:00' : '10:00', hasta: '20:00' }])
            }
          >
            <Plus /> Horario
          </Boton>
        </li>
      ))}
    </ul>
  );
}
