import { LocateFixed, MapPin } from 'lucide-react';
import { useState } from 'react';
import { api, http } from '@/lib/api';
import { avisarError, type Punto, ubicarme, useDemorado } from '@/lib/utiles';
import { Boton } from '@/ui/boton';
import { Campo, Entrada } from '@/ui/campos';
import { Mapa } from './mapa-diferido';

export interface Direccion {
  direccion: string;
  latitud: number;
  longitud: number;
}

const OBELISCO: Punto = { lat: -34.6037, lng: -58.3816 };

/** Dirección con autocompletado y pin para corregir. La ciudad la deduce la API de las coordenadas. */
export function SelectorUbicacion({
  valor,
  alCambiar,
  error,
}: {
  valor: Direccion | null;
  alCambiar: (d: Direccion) => void;
  error?: string;
}) {
  const [texto, setTexto] = useState(valor?.direccion ?? '');
  const [abierto, setAbierto] = useState(false);
  const [ubicando, setUbicando] = useState(false);
  const [ciudad, setCiudad] = useState<string | null>(null);
  const q = useDemorado(texto.trim(), 350);
  const { data: opciones = [], isFetching } = api.useQuery(
    'get',
    '/ubicaciones/buscar',
    { params: { query: { q } } },
    { enabled: abierto && q.length >= 4, staleTime: Infinity },
  );

  const mover = async ({ lat, lng }: Punto) => {
    // El pin manda: se guarda aunque no se pueda resolver la dirección.
    alCambiar({ direccion: texto, latitud: lat, longitud: lng });
    const { data } = await http
      .GET('/ubicaciones/inverso', { params: { query: { lat, lng } } })
      .catch(() => ({ data: undefined }));
    setCiudad(data?.ciudad?.nombre ?? null);
    if (data?.direccion) {
      setTexto(data.direccion);
      alCambiar({ direccion: data.direccion, latitud: lat, longitud: lng });
    }
  };
  const usarMiUbicacion = async () => {
    setUbicando(true);
    try {
      await mover(await ubicarme());
    } catch (e) {
      avisarError(e);
    } finally {
      setUbicando(false);
    }
  };

  return (
    <div className="grid gap-3">
      <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAbierto(false)}>
        <Campo etiqueta="Dirección" error={error} ayuda="Escribí calle, altura y localidad. Después ajustá el pin si hace falta.">
          <Entrada
            value={texto}
            autoComplete="off"
            role="combobox"
            aria-expanded={abierto && opciones.length > 0}
            aria-controls="direcciones"
            placeholder="Av. Corrientes 1234, CABA"
            onFocus={() => setAbierto(true)}
            onChange={(e) => {
              setTexto(e.target.value);
              setAbierto(true);
              if (valor) alCambiar({ ...valor, direccion: e.target.value });
            }}
          />
        </Campo>
        {abierto && q.length >= 4 && (opciones.length > 0 || !isFetching) && (
          <ul
            id="direcciones"
            role="listbox"
            className="absolute inset-x-0 top-20 z-20 overflow-hidden rounded-2xl border bg-alta shadow-flotante"
          >
            {opciones.map((o) => (
              <li key={`${o.latitud},${o.longitud}`} role="option" aria-selected={false}>
                <button
                  type="button"
                  className="flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left text-[15px] hover:bg-linea focus-visible:bg-linea"
                  onClick={() => {
                    setTexto(o.direccion);
                    setAbierto(false);
                    setCiudad(null);
                    alCambiar(o);
                  }}
                >
                  <MapPin className="size-4 shrink-0 text-celeste" aria-hidden />
                  {o.direccion}
                </button>
              </li>
            ))}
            {!opciones.length && <li className="px-4 py-3 text-sm text-suave">No la encontramos. Marcá el lugar en el mapa.</li>}
          </ul>
        )}
      </div>
      <Mapa
        centro={valor ? { lat: valor.latitud, lng: valor.longitud } : OBELISCO}
        zoom={valor ? 17 : 12}
        alMover={(p) => void mover(p)}
        sinPin={!valor}
        className="h-64"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-tenue">
          {valor ? (ciudad ? `Pin en ${ciudad}` : 'Arrastrá el pin hasta la puerta.') : 'Tocá el mapa para marcar el lugar.'}
        </p>
        <Boton variante="sutil" tam="sm" cargando={ubicando} onClick={() => void usarMiUbicacion()}>
          <LocateFixed /> Estoy en la barbería
        </Boton>
      </div>
    </div>
  );
}
