import { useInfiniteQuery, useMutation } from '@tanstack/react-query';
import { ArrowLeft, Ban, EllipsisVertical, MessageCircle, SendHorizontal, Trash2 } from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, consultas, type Esquemas, http, invalidar } from '@/lib/api';
import { diaRelativo, fechaDe, hora, relativo } from '@/lib/formato';
import { avisarError, cn } from '@/lib/utiles';
import { Avatar, Consulta, Esqueleto, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Punto } from '@/marcos/avisos';

type Chat = Esquemas['ChatVista'];

const ITEM =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-[15px] outline-none data-[highlighted]:bg-alta [&_svg]:size-4 [&_svg]:text-tenue';

/** Lista a la izquierda y conversación a la derecha; en el celular, una por vez. */
export function Mensajes({ chats, chatId, base, vacio }: { chats: Chat[]; chatId?: string; base: string; vacio: string }) {
  const elegido = chats.find((c) => c.id === chatId);
  if (!chats.length)
    return (
      <Vacio icono={MessageCircle} titulo="Todavía no hay mensajes">
        {vacio}
      </Vacio>
    );
  return (
    <div className="grid h-full min-h-0 overflow-hidden rounded-tarjeta border bg-tarjeta md:grid-cols-[19rem_minmax(0,1fr)]">
      <ul className={cn('min-h-0 divide-y overflow-y-auto md:border-r', elegido && 'hidden md:block')}>
        {chats.map((c) => (
          <li key={c.id}>
            <Link
              to={`${base}/${c.id}`}
              replace={!!chatId}
              aria-current={c.id === chatId || undefined}
              className="flex items-center gap-3 p-3.5 hover:bg-alta focus-visible:outline-offset-[-3px] aria-[current]:bg-alta"
            >
              <Avatar nombre={c.nombre} foto={c.foto} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-medium">{c.nombre}</span>
                  <span className="shrink-0 text-xs text-tenue">{relativo(c.ultimaActividad)}</span>
                </span>
                <span className="flex items-center justify-between gap-2">
                  <span className={cn('truncate text-sm', c.sinLeer ? 'text-texto' : 'text-tenue')}>
                    {c.ultimoMensaje ?? 'Sin mensajes'}
                  </span>
                  <Punto n={c.sinLeer} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {elegido ? (
        <Conversacion key={elegido.id} chat={elegido} base={base} />
      ) : (
        <p className="hidden place-self-center text-suave md:block">Elegí una conversación</p>
      )}
    </div>
  );
}

function Conversacion({ chat, base }: { chat: Chat; base: string }) {
  const [texto, setTexto] = useState('');
  const caja = useRef<HTMLDivElement>(null);
  const ruta = { params: { path: { id: chat.id } } };
  const clave = ['get', '/chats/{id}/mensajes', chat.id];
  const consulta = useInfiniteQuery({
    queryKey: clave,
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) =>
      (await http.GET('/chats/{id}/mensajes', { params: { ...ruta.params, query: pageParam ? { antesDe: pageParam } : {} } }))
        .data!,
    getNextPageParam: (p) => (p.hayMas ? p.items[0]?.fecha : undefined),
    select: ({ pages }) => pages.toReversed().flatMap((p) => p.items),
  });
  const enviar = useMutation({
    mutationFn: (contenido: string) => http.POST('/chats/{id}/mensajes', { ...ruta, body: { contenido } }),
    onSuccess: () => invalidar('chats'),
    onError: (e, contenido) => {
      avisarError(e);
      setTexto((t) => t || contenido);
    },
  });
  const mensajes = consulta.data;
  const ultimo = mensajes?.at(-1)?.id;
  useEffect(() => {
    if (caja.current) caja.current.scrollTop = caja.current.scrollHeight;
  }, [ultimo]);
  // Abierto = leído, también cuando llega uno nuevo con la conversación a la vista.
  useEffect(() => {
    if (chat.sinLeer)
      void http.POST('/chats/{id}/leer', { params: { path: { id: chat.id } } }).then(() => invalidar('contador', '/chats'));
  }, [chat.sinLeer, chat.id]);

  const mandar = () => {
    const t = texto.trim();
    if (!t || enviar.isPending) return;
    setTexto('');
    enviar.mutate(t);
  };
  return (
    <section aria-label={`Conversación con ${chat.nombre}`} className="flex min-h-0 min-w-0 flex-col">
      <header className="flex items-center gap-3 border-b p-3">
        <Boton variante="fantasma" tam="icono" className="md:hidden" asChild>
          <Link to={base} aria-label="Volver a los mensajes">
            <ArrowLeft />
          </Link>
        </Boton>
        <Avatar nombre={chat.nombre} foto={chat.foto} />
        <h2 className="min-w-0 flex-1 truncate font-semibold">{chat.nombre}</h2>
        <Menu chat={chat} base={base} />
      </header>
      <div ref={caja} className="min-h-0 flex-1 overflow-y-auto p-4" role="log" aria-live="polite">
        <Consulta de={consulta} esqueleto={<Esqueleto className="h-40" />}>
          {(lista) => (
            <>
              {consulta.hasNextPage && (
                <div className="mb-3 text-center">
                  <Boton
                    variante="fantasma"
                    tam="sm"
                    cargando={consulta.isFetchingNextPage}
                    onClick={() => void consulta.fetchNextPage()}
                  >
                    Ver anteriores
                  </Boton>
                </div>
              )}
              {!lista.length && <p className="py-10 text-center text-suave">Mandá el primer mensaje.</p>}
              <ol className="grid gap-1.5">
                {lista.map((m, i) => {
                  const dia = fechaDe(m.fecha);
                  return (
                    <Fragment key={m.id}>
                      {(i === 0 || fechaDe(lista[i - 1]!.fecha) !== dia) && (
                        <li className="py-3 text-center text-[13px] text-tenue">{diaRelativo(dia)}</li>
                      )}
                      <li
                        className={cn(
                          'max-w-[80%] rounded-2xl px-3.5 py-2',
                          m.mio ? 'justify-self-end rounded-br-md bg-accion' : 'justify-self-start rounded-bl-md bg-alta',
                        )}
                      >
                        <p className="break-words whitespace-pre-wrap">{m.contenido}</p>
                        <p className={cn('text-right text-[11px]', m.mio ? 'text-white/80' : 'text-tenue')}>
                          {hora(m.fecha)}
                          {m.mio && m.leido && ' · Leído'}
                        </p>
                      </li>
                    </Fragment>
                  );
                })}
              </ol>
            </>
          )}
        </Consulta>
      </div>
      {chat.bloqueado || chat.bloqueadoPorMi ? (
        <p className="border-t p-4 text-center text-suave">
          {chat.bloqueadoPorMi ? 'Bloqueaste esta conversación.' : 'No podés escribir en esta conversación.'}
        </p>
      ) : (
        <form
          className="flex items-end gap-2 border-t p-3"
          onSubmit={(e) => {
            e.preventDefault();
            mandar();
          }}
        >
          <textarea
            value={texto}
            rows={1}
            maxLength={1000}
            aria-label="Mensaje"
            placeholder="Escribí un mensaje"
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              mandar();
            }}
            className="field-sizing-content max-h-36 min-h-11 flex-1 resize-none rounded-3xl border bg-hondo/60 px-4 py-2.5 text-base outline-none placeholder:text-tenue focus:border-azul"
          />
          <Boton type="submit" tam="icono" aria-label="Enviar" disabled={!texto.trim()} cargando={enviar.isPending}>
            <SendHorizontal />
          </Boton>
        </form>
      )}
    </section>
  );
}

function Menu({ chat, base }: { chat: Chat; base: string }) {
  const navegar = useNavigate();
  const ruta = { params: { path: { id: chat.id } } };
  const bloqueo = useMutation({
    mutationFn: () => (chat.bloqueadoPorMi ? http.DELETE('/chats/{id}/bloqueo', ruta) : http.POST('/chats/{id}/bloqueo', ruta)),
    onSuccess: () => invalidar('/chats'),
    onError: avisarError,
  });
  const borrar = api.useMutation('delete', '/chats/{id}', {
    onSuccess: () => {
      consultas.removeQueries({ queryKey: ['get', '/chats/{id}/mensajes', chat.id] });
      void navegar(base, { replace: true });
      return invalidar('/chats');
    },
    onError: avisarError,
  });
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Boton variante="fantasma" tam="icono" aria-label="Opciones de la conversación">
          <EllipsisVertical />
        </Boton>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 min-w-52 animate-entrar rounded-tarjeta border bg-tarjeta p-1.5 shadow-flotante"
        >
          <DropdownMenu.Item className={ITEM} onSelect={() => bloqueo.mutate()}>
            <Ban /> {chat.bloqueadoPorMi ? 'Desbloquear' : 'Bloquear'}
          </DropdownMenu.Item>
          <DropdownMenu.Item className={ITEM} onSelect={() => borrar.mutate(ruta)}>
            <Trash2 /> Borrar para mí
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
