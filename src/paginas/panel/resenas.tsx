import { MessageSquareQuote } from 'lucide-react';
import { useState } from 'react';
import { ListaResenas, type Resena } from '@/componentes/resenas';
import { api, invalidar } from '@/lib/api';
import { avisarError, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo } from '@/ui/campos';

export default function Resenas() {
  useTitulo('Reseñas');
  const { barberiaId } = useMembresia();
  return (
    <div className="max-w-3xl">
      <Titulo destacado="reseñas" detalle="Las escriben sólo quienes se atendieron. Responder también suma.">
        Tus
      </Titulo>
      <ListaResenas
        barberiaId={barberiaId}
        vacio={
          <Vacio icono={MessageSquareQuote} titulo="Todavía no hay reseñas">
            Se piden solas cuando marcás un turno como completado.
          </Vacio>
        }
        pie={(r) => <Responder resena={r} />}
      />
    </div>
  );
}

function Responder({ resena: r }: { resena: Resena }) {
  const { barberiaId } = useMembresia();
  const [abierto, setAbierto] = useState(false);
  const [texto, setTexto] = useState(r.respuesta ?? '');
  const responder = api.useMutation('post', '/barberias/{barberiaId}/resenas/{id}/respuesta', {
    onSuccess: () => {
      setAbierto(false);
      return invalidar('resenas');
    },
    onError: avisarError,
  });
  if (!abierto)
    return (
      <Boton variante="fantasma" tam="sm" className="mt-2 -ml-4" onClick={() => setAbierto(true)}>
        {r.respuesta ? 'Editar respuesta' : 'Responder'}
      </Boton>
    );
  return (
    <form
      className="mt-3 grid gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        responder.mutate({ params: { path: { barberiaId, id: r.id } }, body: { respuesta: texto.trim() } });
      }}
    >
      <Campo etiqueta="Tu respuesta, la ve todo el mundo">
        <AreaTexto autoFocus value={texto} maxLength={400} onChange={(e) => setTexto(e.target.value)} />
      </Campo>
      <div className="flex gap-2">
        <Boton type="submit" tam="sm" disabled={texto.trim().length < 2} cargando={responder.isPending}>
          Publicar
        </Boton>
        <Boton variante="fantasma" tam="sm" onClick={() => setAbierto(false)}>
          Cancelar
        </Boton>
      </div>
    </form>
  );
}
