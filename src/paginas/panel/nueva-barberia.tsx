import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { type FieldPath, useFieldArray, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { EditorHorarios, HORARIO_TIPICO, problemaDe } from '@/componentes/editor-horarios';
import { type Direccion, SelectorUbicacion } from '@/componentes/selector-ubicacion';
import { Fotos } from '@/componentes/subir-imagen';
import { api, codigoDe, invalidar } from '@/lib/api';
import { useYo } from '@/lib/sesion';
import { avisarError, cn, useTitulo } from '@/lib/utiles';
import { oNulo, v } from '@/lib/validar';
import { Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo, Entrada, Interruptor } from '@/ui/campos';

const esquema = z.object({
  nombre: v.texto(3, 60, 'Al menos 3 letras'),
  descripcion: v.texto(10, 1000, 'Contá un poco más, al menos 10 letras'),
  telefono: v.telefono,
  servicios: z
    .array(z.object({ nombre: v.texto(2, 50, 'Ponele un nombre'), precio: v.precio, duracionMin: v.entero(5, 480) }))
    .min(1, 'Cargá al menos un servicio'),
});
type Datos = z.infer<typeof esquema>;

const PASOS: { titulo: string; campos: FieldPath<Datos>[] }[] = [
  { titulo: 'Presentala', campos: ['nombre', 'descripcion', 'telefono'] },
  { titulo: 'Dónde queda', campos: [] },
  { titulo: 'Qué hacen', campos: ['servicios'] },
  { titulo: 'Cuándo abren', campos: [] },
];

/** Alta en cuatro pasos: al terminar ya se puede reservar. */
export default function NuevaBarberia() {
  useTitulo('Sumar barbería');
  const yo = useYo();
  const navegar = useNavigate();
  const [paso, setPaso] = useState(0);
  const [fotos, setFotos] = useState<string[]>([]);
  const [lugar, setLugar] = useState<Direccion | null>(null);
  const [faltaLugar, setFaltaLugar] = useState(false);
  const [horarios, setHorarios] = useState(HORARIO_TIPICO);
  const [atiendo, setAtiendo] = useState(true);
  const [fallo, setFallo] = useState(false);
  const f = useForm({
    // Se avanza por pasos, sin enviar: así el error se va mientras se corrige.
    mode: fallo ? 'onChange' : 'onTouched',
    resolver: zodResolver(esquema),
    defaultValues: {
      nombre: '',
      descripcion: '',
      telefono: yo.telefono ?? '',
      servicios: [
        { nombre: 'Corte', precio: NaN, duracionMin: 30 },
        { nombre: 'Corte + barba', precio: NaN, duracionMin: 60 },
      ],
    },
  });
  const servicios = useFieldArray({ control: f.control, name: 'servicios' });
  const { errors } = f.formState;
  const crear = api.useMutation('post', '/barberias', {
    onSuccess: async (b) => {
      await invalidar('/yo');
      toast.success(b.estado === 'ACTIVO' ? 'Tu barbería ya está publicada' : 'Barbería creada. La revisamos y te avisamos.');
      void navegar(`/panel/${b.id}`, { replace: true });
    },
    onError: (e: unknown) => {
      avisarError(e);
      if (codigoDe(e) === 'EMAIL_SIN_VERIFICAR') void navegar('/verificar?volver=/panel/nueva');
    },
  });

  const seguir = async () => {
    if (paso === 1 && (!lugar || lugar.direccion.trim().length < 5)) return setFaltaLugar(true);
    const bien = await f.trigger(PASOS[paso]!.campos);
    setFallo(!bien);
    if (!bien) return;
    if (paso < PASOS.length - 1) {
      setPaso(paso + 1);
      return window.scrollTo({ top: 0 });
    }
    const { telefono, ...d } = f.getValues();
    crear.mutate({
      body: { ...d, ...lugar!, telefono: oNulo(telefono), imagenPerfil: fotos[0] ?? null, imagenes: fotos, horarios, atiendo },
    });
  };

  return (
    <div className="contenedor max-w-3xl py-6 sm:py-8">
      <Titulo destacado="barbería" detalle={`Paso ${paso + 1} de ${PASOS.length}: ${PASOS[paso]!.titulo.toLowerCase()}`}>
        Sumá tu
      </Titulo>
      <div aria-hidden className="mb-8 grid grid-cols-4 gap-2">
        {PASOS.map((p, i) => (
          <span key={p.titulo} className={cn('h-1.5 rounded-full', i <= paso ? 'bg-azul' : 'bg-alta')} />
        ))}
      </div>
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          void seguir();
        }}
      >
        {paso === 0 && (
          <>
            <Campo etiqueta="Nombre" error={errors.nombre?.message}>
              <Entrada autoFocus placeholder="La Navaja de Oro" {...f.register('nombre')} />
            </Campo>
            <Campo etiqueta="Contá cómo es" error={errors.descripcion?.message}>
              <AreaTexto
                maxLength={1000}
                placeholder="Barbería de barrio, cortes clásicos y mate mientras esperás."
                {...f.register('descripcion')}
              />
            </Campo>
            <Campo etiqueta="Teléfono" opcional error={errors.telefono?.message} ayuda="Lo ven tus clientes.">
              <Entrada type="tel" {...f.register('telefono')} />
            </Campo>
            <div className="grid gap-2">
              <p className="text-sm font-medium">
                Fotos <span className="font-normal text-tenue">(opcional)</span>
              </p>
              <Fotos valor={fotos} alCambiar={setFotos} />
            </div>
          </>
        )}
        {paso === 1 && (
          <SelectorUbicacion
            valor={lugar}
            alCambiar={setLugar}
            error={faltaLugar && !lugar ? 'Elegí una dirección de la lista o marcá el lugar en el mapa' : undefined}
          />
        )}
        {paso === 2 && (
          <>
            <p className="text-suave">Con esto se arman los turnos. Después podés sumar más o cambiarlos.</p>
            <ul className="grid gap-3">
              {servicios.fields.map((s, i) => {
                const e = errors.servicios?.[i];
                return (
                  <li
                    key={s.id}
                    className="grid grid-cols-2 gap-3 rounded-tarjeta border bg-tarjeta p-4 sm:grid-cols-[1.6fr_1fr_1fr_auto]"
                  >
                    <Campo etiqueta="Servicio" error={e?.nombre?.message} className="col-span-2 sm:col-span-1">
                      <Entrada {...f.register(`servicios.${i}.nombre`)} />
                    </Campo>
                    <Campo etiqueta="Precio" error={e?.precio?.message}>
                      <Entrada
                        type="number"
                        min={0}
                        step="any"
                        inputMode="decimal"
                        placeholder="12000"
                        {...f.register(`servicios.${i}.precio`, { valueAsNumber: true })}
                      />
                    </Campo>
                    <Campo etiqueta="Minutos" error={e?.duracionMin?.message}>
                      <Entrada
                        type="number"
                        min={5}
                        max={480}
                        step={5}
                        inputMode="numeric"
                        {...f.register(`servicios.${i}.duracionMin`, { valueAsNumber: true })}
                      />
                    </Campo>
                    <Boton
                      variante="fantasma"
                      tam="icono"
                      aria-label="Quitar servicio"
                      disabled={servicios.fields.length === 1}
                      className="col-span-2 mt-0 justify-self-end sm:col-span-1 sm:mt-6.5"
                      onClick={() => servicios.remove(i)}
                    >
                      <Trash2 />
                    </Boton>
                  </li>
                );
              })}
            </ul>
            <Boton
              variante="borde"
              className="justify-self-start"
              onClick={() => servicios.append({ nombre: '', precio: NaN, duracionMin: 30 })}
            >
              <Plus /> Otro servicio
            </Boton>
          </>
        )}
        {paso === 3 && (
          <>
            <EditorHorarios valor={horarios} alCambiar={setHorarios} />
            <div className="border-t pt-5">
              <Interruptor
                titulo="Yo también corto"
                detalle="Te sumamos como barbero para que puedan elegirte. A tu equipo lo agregás después."
                activo={atiendo}
                alCambiar={setAtiendo}
              />
            </div>
          </>
        )}
        <div className="flex justify-between gap-3 border-t pt-5">
          <Boton variante="fantasma" className={cn(!paso && 'invisible')} onClick={() => setPaso(paso - 1)}>
            <ArrowLeft /> Atrás
          </Boton>
          <Boton
            type="submit"
            disabled={paso === 3 && (horarios.length === 0 || horarios.some((h) => !!problemaDe(h)))}
            cargando={crear.isPending}
          >
            {paso === PASOS.length - 1 ? 'Crear barbería' : 'Seguir'}
          </Boton>
        </div>
      </form>
    </div>
  );
}
