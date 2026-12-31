import { useParams } from 'react-router';
import { Mensajes } from '@/componentes/conversacion';
import { api } from '@/lib/api';
import { cn, useTitulo } from '@/lib/utiles';
import { Consulta, Titulo } from '@/ui/basicos';

export default function Chats() {
  useTitulo('Mensajes');
  const { chatId } = useParams();
  const consulta = api.useQuery('get', '/chats');
  return (
    <div
      className={cn(
        'contenedor flex flex-col py-6',
        chatId ? 'h-[calc(100dvh-8rem)] py-3 md:h-[calc(100dvh-4rem)] md:py-6' : 'md:h-[calc(100dvh-4rem)]',
      )}
    >
      <div className={cn(chatId && 'hidden md:block')}>
        <Titulo destacado="mensajes">Tus</Titulo>
      </div>
      <div className="min-h-0 flex-1">
        <Consulta de={consulta}>
          {(chats) => (
            <Mensajes
              chats={chats}
              chatId={chatId}
              base="/chats"
              vacio="Escribile a una barbería desde su ficha o desde tu turno para consultar lo que necesites."
            />
          )}
        </Consulta>
      </div>
    </div>
  );
}
