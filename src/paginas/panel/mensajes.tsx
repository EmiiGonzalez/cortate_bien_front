import { useParams } from 'react-router';
import { Mensajes } from '@/componentes/conversacion';
import { api } from '@/lib/api';
import { cn, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Consulta, Titulo } from '@/ui/basicos';

export default function MensajesPanel() {
  useTitulo('Mensajes');
  const { barberiaId } = useMembresia();
  const { chatId } = useParams();
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/chats', { params: { path: { barberiaId } } });
  return (
    <div className={cn('flex flex-col lg:h-[calc(100dvh-7.75rem)]', chatId && 'h-[calc(100dvh-10.5rem)]')}>
      <div className={cn(chatId && 'hidden lg:block')}>
        <Titulo destacado="mensajes">Los</Titulo>
      </div>
      <div className="min-h-0 flex-1">
        <Consulta de={consulta}>
          {(chats) => (
            <Mensajes
              chats={chats}
              chatId={chatId}
              base={`/panel/${barberiaId}/mensajes`}
              vacio="Cuando un cliente les escriba, lo ve todo el equipo que puede responder."
            />
          )}
        </Consulta>
      </div>
    </div>
  );
}
