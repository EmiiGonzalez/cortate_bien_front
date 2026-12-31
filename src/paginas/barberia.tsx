import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Share2,
  Store,
  Check,
  TriangleAlert,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { Favorita } from '@/componentes/favorita';
import { Mapa } from '@/componentes/mapa-diferido';
import { ListaResenas } from '@/componentes/resenas';
import { Foto } from '@/componentes/tarjeta-barberia';
import { api, type Esquemas, noExiste } from '@/lib/api';
import { diaDeHoy, DIAS, duracion, NOMBRE_DIA, nombreCompleto, pesos, plural } from '@/lib/formato';
import { useSesion } from '@/lib/sesion';
import { avisarError, cn, useTitulo } from '@/lib/utiles';
import { volverA } from '@/marcos/guardas';
import { Aviso, Avatar, Chip, Consulta, Puntaje, Tarjeta } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { NoEncontrada } from './no-encontrada';

type Ficha = Esquemas['BarberiaFicha'];

export default function Barberia() {
  const { barberiaId } = useParams();
  const consulta = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId: barberiaId! } } });
  if (noExiste(consulta.error)) return <NoEncontrada />;
  return <Consulta de={consulta}>{(b) => <Contenido b={b} />}</Consulta>;
}

function Contenido({ b }: { b: Ficha }) {
  useTitulo(b.nombre);
  const { yo } = useSesion();
  const navegar = useNavigate();
  const lugar = useLocation();
  const [params] = useSearchParams();
  const [elegidos, setElegidos] = useState<string[]>([]);
  const esEquipo = yo?.membresias.some((m) => m.barberia.id === b.id);
  const chat = api.useMutation('post', '/chats', { onSuccess: (c) => void navegar(`/chats/${c.id}`), onError: avisarError });
  const servicios = b.servicios.filter((s) => elegidos.includes(s.id));
  const total = servicios.reduce((n, s) => n + s.precio, 0);
  const minutos = servicios.reduce((n, s) => n + s.duracionMin, 0);
  const reserva = `/barberias/${b.id}/reservar?${new URLSearchParams([...elegidos.map((s) => ['servicio', s]), ...(params.get('fecha') ? [['fecha', params.get('fecha')!]] : [])] as string[][])}`;

  const compartir = async () => {
    const datos = { title: b.nombre, text: `Sacá turno en ${b.nombre}`, url: window.location.origin + lugar.pathname };
    if (navigator.share) return navigator.share(datos).catch(() => undefined);
    await navigator.clipboard.writeText(datos.url);
    toast.success('Enlace copiado');
  };

  return (
    <div className="contenedor py-4 pb-28 sm:py-6">
      {b.estado !== 'ACTIVO' && (
        <div className="mb-4">
          <Aviso tono="ambar" icono={TriangleAlert}>
            Tu barbería todavía no está publicada: esta vista previa sólo la ve tu equipo.
          </Aviso>
        </div>
      )}
      <Galeria b={b} />
      <header className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{b.nombre}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Puntaje valor={b.puntaje} cantidad={b.cantidadDeResenas} />
            <Chip tono={b.abiertaAhora ? 'verde' : 'gris'}>
              <Clock /> {b.abiertaAhora ? 'Abierta ahora' : 'Cerrada'}
            </Chip>
            <a href="#ubicacion" className="flex items-center gap-1.5 text-suave hover:text-texto">
              <MapPin className="size-4" aria-hidden /> {b.direccion}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {esEquipo ? (
            <Boton variante="borde" asChild>
              <Link to={`/panel/${b.id}`}>
                <Store /> Ir al panel
              </Link>
            </Boton>
          ) : (
            <Boton
              variante="borde"
              cargando={chat.isPending}
              onClick={() => (yo ? chat.mutate({ body: { barberiaId: b.id } }) : void navegar(volverA(lugar)))}
            >
              <MessageCircle /> Escribirles
            </Boton>
          )}
          <Boton variante="sutil" tam="icono" aria-label="Compartir" onClick={() => void compartir()}>
            <Share2 />
          </Boton>
          <Favorita id={b.id} activa={b.favorita} className="bg-alta" />
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid min-w-0 content-start gap-12">
          <section aria-labelledby="servicios">
            <h2 id="servicios" className="text-2xl font-semibold">
              ¿Qué te hacés?
            </h2>
            <p className="mt-1 text-suave">Elegí uno o varios y te mostramos los horarios donde entra todo.</p>
            <ul className="mt-4 grid gap-2.5">
              {b.servicios.map((s) => {
                const si = elegidos.includes(s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      aria-pressed={si}
                      onClick={() => setElegidos((e) => (si ? e.filter((x) => x !== s.id) : [...e, s.id]))}
                      className="flex w-full items-center gap-4 rounded-tarjeta border bg-tarjeta p-4 text-left transition-colors hover:border-tenue aria-pressed:border-azul aria-pressed:bg-azul/12"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{s.nombre}</span>
                        {s.descripcion && <span className="block text-sm text-suave">{s.descripcion}</span>}
                        <span className="mt-0.5 block text-sm text-tenue">{duracion(s.duracionMin)}</span>
                      </span>
                      <span className="font-semibold">{pesos(s.precio)}</span>
                      <span
                        aria-hidden
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full border',
                          si && 'border-azul bg-accion',
                        )}
                      >
                        {si ? <Check className="size-4" /> : <Plus className="size-4 text-suave" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {!b.servicios.length && (
              <p className="mt-4 text-suave">Todavía no cargaron sus servicios. Escribiles para consultar.</p>
            )}
          </section>

          {b.barberos.length > 0 && (
            <section aria-labelledby="equipo">
              <h2 id="equipo" className="text-2xl font-semibold">
                Quiénes atienden
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {b.barberos.map((p) => (
                  <li key={p.id} className="flex items-center gap-4 rounded-tarjeta border bg-tarjeta p-4">
                    <Avatar nombre={nombreCompleto(p)} foto={p.foto} className="size-16 text-lg" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{nombreCompleto(p)}</p>
                      {p.bio && <p className="line-clamp-2 text-sm text-suave">{p.bio}</p>}
                      <Link
                        to={`/barberias/${b.id}/reservar?barbero=${p.id}`}
                        className="mt-1 inline-block py-1 text-sm font-medium text-celeste hover:underline"
                      >
                        Reservar con {p.nombre}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="resenas">
            <h2 id="resenas" className="mb-4 text-2xl font-semibold">
              Reseñas
            </h2>
            <ListaResenas
              barberiaId={b.id}
              vacio={<p className="text-suave">Todavía no tiene reseñas. Las escriben sólo quienes se atendieron acá.</p>}
            />
          </section>
        </div>

        <aside className="grid min-w-0 content-start gap-4">
          <Tarjeta>
            <h2 className="font-semibold">Sobre la barbería</h2>
            <p className="mt-2 whitespace-pre-line text-suave">{b.descripcion}</p>
            {b.telefono && (
              <a
                href={`tel:${b.telefono.replace(/[^\d+]/g, '')}`}
                className="mt-3 flex min-h-11 items-center gap-2 font-medium text-celeste"
              >
                <Phone className="size-4" aria-hidden /> {b.telefono}
              </a>
            )}
          </Tarjeta>
          <Horario b={b} />
          <Tarjeta id="ubicacion" className="overflow-hidden p-0 sm:p-0">
            <Mapa centro={{ lat: b.latitud, lng: b.longitud }} className="h-52 rounded-none border-0" />
            <div className="p-4">
              <p>{b.direccion}</p>
              {b.ciudad && !b.direccion.includes(b.ciudad.nombre) && (
                <p className="text-sm text-suave">{`${b.ciudad.nombre}, ${b.ciudad.provincia.nombre}`}</p>
              )}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${b.latitud},${b.longitud}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex min-h-11 items-center font-medium text-celeste hover:underline"
              >
                Cómo llegar
              </a>
            </div>
          </Tarjeta>
        </aside>
      </div>

      {b.servicios.length > 0 && (
        <div
          className={cn(
            'fixed inset-x-0 z-30 border-t bg-tarjeta/95 backdrop-blur-md',
            yo ? 'bottom-[calc(3.5rem+env(safe-area-inset-bottom))] md:bottom-0' : 'bottom-0',
          )}
        >
          <div className="contenedor flex min-h-18 items-center justify-between gap-4 py-3">
            <p aria-live="polite" className="min-w-0">
              {servicios.length ? (
                <>
                  <span className="block font-semibold">{pesos(total)}</span>
                  <span className="block truncate text-sm text-suave">
                    {plural(servicios.length, 'servicio')} · {duracion(minutos)}
                  </span>
                </>
              ) : (
                <span className="text-suave">Elegí qué te hacés</span>
              )}
            </p>
            <Boton asChild>
              <Link to={reserva}>{servicios.length ? 'Ver horarios' : 'Reservar'}</Link>
            </Boton>
          </div>
        </div>
      )}
    </div>
  );
}

function Galeria({ b }: { b: Ficha }) {
  const fotos = [...new Set([b.imagenPerfil, ...b.imagenes].filter((x): x is string => !!x))];
  const tira = useRef<HTMLDivElement>(null);
  const mover = (n: number) => tira.current?.scrollBy({ left: n * tira.current.clientWidth * 0.8, behavior: 'smooth' });
  if (fotos.length < 2) return fotos[0] ? <Foto src={fotos[0]} className="h-56 w-full rounded-3xl sm:h-80" /> : null;
  return (
    <div className="relative">
      <div
        ref={tira}
        tabIndex={0}
        role="group"
        aria-label={`Fotos de ${b.nombre}`}
        className="sin-barra flex snap-x gap-2 overflow-x-auto rounded-3xl"
      >
        {fotos.map((f, i) => (
          <img
            key={f}
            src={f}
            alt={`${b.nombre}, foto ${i + 1}`}
            loading={i ? 'lazy' : 'eager'}
            className="h-56 w-[85%] shrink-0 snap-start rounded-3xl object-cover sm:h-80 sm:w-[60%]"
          />
        ))}
      </div>
      <div className="absolute right-3 bottom-3 hidden gap-2 sm:flex">
        <Boton variante="sutil" tam="icono" aria-label="Foto anterior" onClick={() => mover(-1)}>
          <ChevronLeft />
        </Boton>
        <Boton variante="sutil" tam="icono" aria-label="Foto siguiente" onClick={() => mover(1)}>
          <ChevronRight />
        </Boton>
      </div>
    </div>
  );
}

function Horario({ b }: { b: Ficha }) {
  const hoy = diaDeHoy(b.zonaHoraria);
  return (
    <Tarjeta>
      <h2 className="font-semibold">Horarios</h2>
      <dl className="mt-3 grid gap-1.5 text-[15px]">
        {DIAS.map((d) => {
          const h = b.horarios.find((x) => x.dia === d);
          return (
            <div key={d} className={cn('flex justify-between gap-3', d === hoy ? 'font-medium text-texto' : 'text-suave')}>
              <dt>{NOMBRE_DIA[d]}</dt>
              <dd className="text-right tabular-nums">
                {!h
                  ? 'Cerrado'
                  : h.pausaInicio
                    ? `${h.horaApertura}–${h.pausaInicio} · ${h.pausaFin}–${h.horaCierre}`
                    : `${h.horaApertura}–${h.horaCierre}`}
              </dd>
            </div>
          );
        })}
      </dl>
    </Tarjeta>
  );
}
