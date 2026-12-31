import { keepPreviousData } from '@tanstack/react-query';
import { List, LocateFixed, MapIcon, MapPinned, Search, SearchX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Mapa } from '@/componentes/mapa-diferido';
import { SelectorCiudad } from '@/componentes/selector-ciudad';
import { TarjetaBarberia } from '@/componentes/tarjeta-barberia';
import { api } from '@/lib/api';
import { plural } from '@/lib/formato';
import { useSesion } from '@/lib/sesion';
import { avisarError, cn, ubicarme, useDemorado, useFiltros, useTitulo } from '@/lib/utiles';
import { Consulta, Esqueleto, Marca, Paginador, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

const RADIOS = [2, 5, 10, 25, 50];
const ORDENES = { CERCANIA: 'Más cerca', PUNTAJE: 'Mejor puntaje', RESENAS: 'Más reseñas', NOMBRE: 'Nombre' } as const;
type Orden = keyof typeof ORDENES;

export default function Buscar() {
  useTitulo('Barberías');
  const { yo } = useSesion();
  const [f, fijar] = useFiltros();
  const [texto, setTexto] = useState(f.get('q') ?? '');
  const [activa, setActiva] = useState<string | null>(null);
  const [verMapa, setVerMapa] = useState(false);
  const [eligiendo, setEligiendo] = useState(false);
  const [ubicando, setUbicando] = useState(false);
  const demorado = useDemorado(texto.trim(), 350);
  useEffect(() => {
    if (demorado !== (f.get('q') ?? '')) fijar({ q: demorado });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sólo reacciona a lo que se escribe
  }, [demorado]);

  const n = (k: string) => (f.has(k) && !Number.isNaN(Number(f.get(k))) ? Number(f.get(k)) : undefined);
  const lat = n('lat');
  const lng = n('lng');
  const persona = lat !== undefined && lng !== undefined ? { lat, lng } : undefined;
  const radioKm = persona ? (n('radio') ?? 10) : undefined;
  const orden = (f.get('orden') as Orden | null) ?? (persona ? 'CERCANIA' : 'PUNTAJE');
  const abierta = f.has('abierta');
  const favoritas = f.has('favoritas') && !!yo;
  const consulta = api.useQuery(
    'get',
    '/barberias',
    {
      params: {
        query: {
          pagina: n('pagina') ?? 1,
          porPagina: 12,
          orden,
          ...(f.get('q') && { q: f.get('q')! }),
          ...(persona && { lat, lng, radioKm }),
          ...(!persona && n('ciudad') && { ciudadId: n('ciudad') }),
          ...(abierta && { abiertaAhora: true }),
          ...(favoritas && { favoritas: true }),
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const cerca = async () => {
    setUbicando(true);
    try {
      const p = await ubicarme();
      fijar({ lat: p.lat, lng: p.lng, ciudad: null, enCiudad: null, orden: null });
      setEligiendo(false);
    } catch (e) {
      avisarError(e);
      setEligiendo(true);
    } finally {
      setUbicando(false);
    }
  };
  const lugar = persona ? 'Cerca mío' : (f.get('enCiudad') ?? 'Todo el país');
  const conFiltros = ['q', 'lat', 'ciudad', 'abierta', 'favoritas'].some((k) => f.has(k));

  return (
    <div className="contenedor py-6 sm:py-8">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Encontrá tu <Marca>barbería</Marca>
      </h1>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <label className="flex h-12 min-w-0 flex-1 basis-64 items-center gap-2 rounded-full border bg-tarjeta px-4 focus-within:border-azul">
          <Search className="size-5 shrink-0 text-tenue" aria-hidden />
          <span className="sr-only">Barbería, servicio o calle</span>
          <input
            type="search"
            value={texto}
            maxLength={60}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Barbería, servicio o calle"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-tenue"
          />
        </label>
        <Boton variante="borde" className="h-12" onClick={() => setEligiendo(true)}>
          <MapPinned /> {lugar}
        </Boton>
      </div>
      <div className="-mx-4 mt-3 sin-barra flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        <Filtro activo={abierta} alTocar={() => fijar({ abierta: !abierta })}>
          Abierta ahora
        </Filtro>
        {yo && (
          <Filtro activo={favoritas} alTocar={() => fijar({ favoritas: !favoritas })}>
            Favoritas
          </Filtro>
        )}
        {persona && (
          <Selector
            aria-label="Distancia"
            value={radioKm}
            onChange={(e) => fijar({ radio: e.target.value })}
            className="h-10 w-auto shrink-0 rounded-full py-0 text-sm"
          >
            {RADIOS.map((r) => (
              <option key={r} value={r}>
                Hasta {r} km
              </option>
            ))}
          </Selector>
        )}
        <Selector
          aria-label="Orden"
          value={orden}
          onChange={(e) => fijar({ orden: e.target.value })}
          className="h-10 w-auto shrink-0 rounded-full py-0 text-sm"
        >
          {(Object.keys(ORDENES) as Orden[])
            .filter((o) => persona || o !== 'CERCANIA')
            .map((o) => (
              <option key={o} value={o}>
                {ORDENES[o]}
              </option>
            ))}
        </Selector>
        {conFiltros && (
          <Boton
            variante="fantasma"
            tam="sm"
            className="shrink-0"
            onClick={() => {
              setTexto('');
              fijar({
                q: null,
                lat: null,
                lng: null,
                radio: null,
                ciudad: null,
                enCiudad: null,
                abierta: null,
                favoritas: null,
                orden: null,
              });
            }}
          >
            <X /> Limpiar
          </Boton>
        )}
      </div>

      <div className="mt-6">
        <Consulta de={consulta} esqueleto={<ListaCargando />}>
          {({ items, total, pagina, paginas }) =>
            items.length ? (
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
                <section
                  aria-label="Resultados"
                  className={cn(verMapa && 'hidden lg:block', consulta.isPlaceholderData && 'opacity-60')}
                >
                  <p aria-live="polite" className="mb-3 text-sm text-suave">
                    {plural(total, 'barbería')}
                  </p>
                  <div className="grid gap-3">
                    {items.map((b) => (
                      <TarjetaBarberia key={b.id} barberia={b} activa={activa === b.id} alPasar={setActiva} />
                    ))}
                  </div>
                  <Paginador
                    pagina={pagina}
                    paginas={paginas}
                    alCambiar={(p) => {
                      fijar({ pagina: p });
                      window.scrollTo({ top: 0 });
                    }}
                  />
                </section>
                <div
                  className={cn(
                    'lg:sticky lg:top-20 lg:block lg:h-[calc(100dvh-6.5rem)]',
                    verMapa ? 'h-[calc(100dvh-19rem)]' : 'hidden',
                  )}
                >
                  <Mapa
                    centro={persona ?? { lat: items[0]!.latitud, lng: items[0]!.longitud }}
                    persona={persona}
                    radioKm={radioKm}
                    marcas={items.map((b) => ({ id: b.id, nombre: b.nombre, punto: { lat: b.latitud, lng: b.longitud } }))}
                    activa={activa}
                    alTocar={(id) => {
                      setActiva(id);
                      document.getElementById(`b-${id}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
                    }}
                    className="h-full"
                  >
                    {verMapa && activa && (
                      <div className="absolute inset-x-3 bottom-6 z-[1000] lg:hidden">
                        <TarjetaBarberia barberia={items.find((b) => b.id === activa)!} />
                      </div>
                    )}
                  </Mapa>
                </div>
                <Boton
                  className="fixed bottom-20 left-1/2 z-30 -translate-x-1/2 shadow-flotante md:bottom-6 lg:hidden"
                  onClick={() => setVerMapa((v) => !v)}
                >
                  {verMapa ? <List /> : <MapIcon />} {verMapa ? 'Ver lista' : 'Ver mapa'}
                </Boton>
              </div>
            ) : (
              <Vacio
                icono={SearchX}
                titulo={favoritas ? 'Todavía no guardaste ninguna' : 'No encontramos barberías'}
                accion={
                  persona && radioKm! < 50 ? (
                    <Boton onClick={() => fijar({ radio: 50 })}>Buscar hasta 50 km</Boton>
                  ) : (
                    <Boton variante="borde" onClick={() => setEligiendo(true)}>
                      Buscar en otro lugar
                    </Boton>
                  )
                }
              >
                {favoritas
                  ? 'Tocá el corazón de una barbería para tenerla siempre a mano.'
                  : 'Probá con otra palabra, más distancia o sin filtros.'}
              </Vacio>
            )
          }
        </Consulta>
      </div>

      <Dialogo abierto={eligiendo} alCerrar={() => setEligiendo(false)} titulo="¿Dónde buscás?" ancho="sm:max-w-2xl">
        <div className="grid gap-5">
          <Boton cargando={ubicando} onClick={() => void cerca()}>
            <LocateFixed /> Usar mi ubicación
          </Boton>
          <p className="flex items-center gap-3 text-sm text-tenue before:h-px before:flex-1 before:bg-linea after:h-px after:flex-1 after:bg-linea">
            o elegí una ciudad
          </p>
          <SelectorCiudad
            alElegir={(id, nombre) => {
              if (!id) return;
              fijar({ ciudad: id, enCiudad: nombre, lat: null, lng: null, radio: null, orden: null });
              setEligiendo(false);
            }}
          />
        </div>
      </Dialogo>
    </div>
  );
}

const Filtro = ({ activo, alTocar, children }: { activo: boolean; alTocar: () => void; children: string }) => (
  <button
    type="button"
    aria-pressed={activo}
    onClick={alTocar}
    className="h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors hover:border-tenue aria-pressed:border-azul aria-pressed:bg-accion"
  >
    {children}
  </button>
);

const ListaCargando = () => (
  <div className="grid gap-3 lg:w-1/2">
    {[0, 1, 2, 3].map((i) => (
      <Esqueleto key={i} className="h-36" />
    ))}
  </div>
);
