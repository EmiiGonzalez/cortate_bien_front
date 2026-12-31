import { useMutation } from '@tanstack/react-query';
import { ImagePlus, X } from 'lucide-react';
import { type ReactNode, useId } from 'react';
import { subirImagen } from '@/lib/api';
import { avisarError, cn } from '@/lib/utiles';
import { Avatar } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

const ACEPTA = 'image/jpeg,image/png,image/webp';
const MAX_MB = 8;

function useSubida(alSubir: (url: string) => void) {
  return useMutation({
    mutationFn: async (archivos: File[]) => {
      if (archivos.some((a) => a.size > MAX_MB * 1024 * 1024)) throw new Error(`Cada foto puede pesar hasta ${MAX_MB} MB.`);
      for (const a of archivos) alSubir(await subirImagen(a));
    },
    onError: avisarError,
  });
}

function BotonArchivo({
  multiple,
  cargando,
  alElegir,
  children,
  className,
}: {
  multiple?: boolean;
  cargando: boolean;
  alElegir: (a: File[]) => void;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <>
      <input
        id={id}
        type="file"
        accept={ACEPTA}
        multiple={multiple}
        disabled={cargando}
        className="peer sr-only"
        onChange={(e) => {
          if (e.target.files?.length) alElegir([...e.target.files]);
          e.target.value = '';
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          'relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-alta px-4 text-sm font-medium transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-celeste hover:bg-linea',
          cargando && 'opacity-60',
          className,
        )}
      >
        {children}
        {cargando && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 animate-poste rayas" />}
      </label>
    </>
  );
}

export function FotoPersona({
  nombre,
  valor,
  alCambiar,
}: {
  nombre: string;
  valor: string | null;
  alCambiar: (url: string | null) => void;
}) {
  const { mutate, isPending } = useSubida(alCambiar);
  return (
    <div className="flex items-center gap-4">
      <Avatar nombre={nombre || '?'} foto={valor} className="size-20 text-xl" />
      <div className="flex flex-wrap gap-2">
        <BotonArchivo cargando={isPending} alElegir={(a) => mutate(a.slice(0, 1))} className="min-h-10">
          {valor ? 'Cambiar foto' : 'Subir foto'}
        </BotonArchivo>
        {valor && (
          <Boton variante="fantasma" tam="sm" onClick={() => alCambiar(null)}>
            Quitar
          </Boton>
        )}
      </div>
    </div>
  );
}

/** La primera foto es la portada. */
export function Fotos({
  valor,
  alCambiar,
  max = 8,
}: {
  valor: string[];
  alCambiar: (f: (antes: string[]) => string[]) => void;
  max?: number;
}) {
  const { mutate, isPending } = useSubida((url) => alCambiar((antes) => [...antes, url].slice(0, max)));
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {valor.map((url, i) => (
        <li key={url} className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
          <img src={url} alt={`Foto ${i + 1}`} className="size-full object-cover" />
          {i === 0 ? (
            <span className="absolute bottom-2 left-2 rounded-full bg-fondo/80 px-2.5 py-1 text-xs font-medium">Portada</span>
          ) : (
            <button
              type="button"
              onClick={() => alCambiar((antes) => [url, ...antes.filter((x) => x !== url)])}
              className="absolute bottom-2 left-2 rounded-full bg-fondo/80 px-2.5 py-1 text-xs font-medium hover:bg-accion"
            >
              Usar de portada
            </button>
          )}
          <button
            type="button"
            aria-label={`Quitar foto ${i + 1}`}
            onClick={() => alCambiar((antes) => antes.filter((x) => x !== url))}
            className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-fondo/80 hover:bg-peligro"
          >
            <X className="size-4" />
          </button>
        </li>
      ))}
      {valor.length < max && (
        <li className="aspect-[4/3]">
          <BotonArchivo
            multiple
            cargando={isPending}
            alElegir={(a) => mutate(a.slice(0, max - valor.length))}
            className="size-full flex-col rounded-2xl border border-dashed border-tenue/50 bg-transparent"
          >
            <ImagePlus className="size-6 text-celeste" aria-hidden /> Agregar fotos
          </BotonArchivo>
        </li>
      )}
    </ul>
  );
}
