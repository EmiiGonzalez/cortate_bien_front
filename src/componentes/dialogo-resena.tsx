import { Star } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { api, invalidar } from '@/lib/api';
import type { Turno } from '@/lib/turnos';
import { avisarError, cn } from '@/lib/utiles';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

const PALABRAS = ['', 'Para olvidar', 'Flojo', 'Bien', 'Muy bueno', 'Impecable'];

export function DialogoResena({ abierto, alCerrar, turno }: { abierto: boolean; alCerrar: () => void; turno: Turno }) {
  const [calificacion, setCalificacion] = useState(0);
  const [descripcion, setDescripcion] = useState('');
  const enviar = api.useMutation('post', '/turnos/{id}/resena', {
    onSuccess: () => {
      toast.success('¡Gracias! Tu reseña ya está publicada.');
      alCerrar();
      return invalidar('turnos', 'resenas', `barberias/${turno.barberia.id}`);
    },
    onError: avisarError,
  });
  return (
    <Dialogo abierto={abierto} alCerrar={alCerrar} titulo={`¿Cómo te fue en ${turno.barberia.nombre}?`}>
      <div role="radiogroup" aria-label="Puntaje" className="flex justify-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={calificacion === n}
            aria-label={`${n} de 5: ${PALABRAS[n]}`}
            onClick={() => setCalificacion(n)}
            className="grid size-13 place-items-center"
          >
            <Star className={cn('size-9 transition-colors', n <= calificacion ? 'fill-ambar text-ambar' : 'text-tenue')} />
          </button>
        ))}
      </div>
      <p className="mt-1 mb-4 h-6 text-center font-medium">{PALABRAS[calificacion]}</p>
      <Campo etiqueta="Contá un poco más" opcional>
        <AreaTexto value={descripcion} maxLength={400} onChange={(e) => setDescripcion(e.target.value)} />
      </Campo>
      <Boton
        className="mt-5 w-full"
        disabled={!calificacion}
        cargando={enviar.isPending}
        onClick={() =>
          enviar.mutate({
            params: { path: { id: turno.id } },
            body: { calificacion, ...(descripcion.trim() && { descripcion: descripcion.trim() }) },
          })
        }
      >
        Publicar reseña
      </Boton>
    </Dialogo>
  );
}
