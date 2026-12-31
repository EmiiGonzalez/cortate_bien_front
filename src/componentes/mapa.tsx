import { divIcon, type LatLngBoundsExpression } from 'leaflet';
import { type ReactNode, useEffect } from 'react';
import { Circle, MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { cn, type Punto } from '@/lib/utiles';

/** Pin con la forma del rombo del logo. */
const pin = (activo: boolean) =>
  divIcon({
    className: '',
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    html: `<svg viewBox="0 0 34 42" width="34" height="42"><path d="M17 41C12 32 2 26 2 16a15 15 0 0 1 30 0c0 10-10 16-15 25Z" fill="${activo ? '#fff' : '#007fff'}" stroke="${activo ? '#007fff' : '#fff'}" stroke-width="2.5"/><path d="m17 9 5.5 7L17 23l-5.5-7Z" fill="${activo ? '#007fff' : '#fff'}"/></svg>`,
  });
const PINES = { normal: pin(false), activo: pin(true) };
const yo = divIcon({
  className: '',
  iconSize: [20, 20],
  html: '<span style="display:block;width:20px;height:20px;border-radius:50%;background:#40ffaa;border:4px solid #111828;box-shadow:0 0 0 2px #40ffaa"></span>',
});

function Encuadre({ centro, puntos, zoom }: { centro: Punto; puntos?: Punto[]; zoom: number }) {
  const mapa = useMap();
  const clave = JSON.stringify([centro, puntos, zoom]);
  useEffect(() => {
    const todos = [centro, ...(puntos ?? [])];
    if (puntos?.length)
      mapa.fitBounds(todos.map((p) => [p.lat, p.lng]) as LatLngBoundsExpression, { padding: [36, 36], maxZoom: 16 });
    // Al corregir el pin no se le aleja el mapa a quien ya se acercó.
    else mapa.setView([centro.lat, centro.lng], Math.max(zoom, mapa.getZoom()));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- la clave resume centro y puntos
  }, [mapa, clave]);
  return null;
}

function Clics({ alElegir }: { alElegir: (p: Punto) => void }) {
  useMapEvents({ click: ({ latlng }) => alElegir({ lat: latlng.lat, lng: latlng.lng }) });
  return null;
}

interface Props {
  centro: Punto;
  marcas?: { id: string; punto: Punto; nombre: string }[];
  activa?: string | null;
  alTocar?: (id: string) => void;
  /** Dónde está la persona, y hasta dónde busca. */
  persona?: Punto;
  radioKm?: number;
  /** Un solo pin que se puede arrastrar. */
  alMover?: (p: Punto) => void;
  /** Todavía no eligió el lugar: el mapa se puede tocar, pero no hay pin. */
  sinPin?: boolean;
  zoom?: number;
  className?: string;
  children?: ReactNode;
}

export default function Mapa({
  centro,
  marcas,
  activa,
  alTocar,
  persona,
  radioKm,
  alMover,
  sinPin,
  zoom = 15,
  className,
  children,
}: Props) {
  return (
    <div className={cn('mapa-oscuro relative overflow-hidden rounded-tarjeta border', className)}>
      <MapContainer center={[centro.lat, centro.lng]} zoom={zoom} className="size-full" scrollWheelZoom={!!marcas}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          maxZoom={19}
        />
        <Encuadre centro={centro} puntos={marcas?.map((m) => m.punto)} zoom={zoom} />
        {persona && <Marker position={[persona.lat, persona.lng]} icon={yo} interactive={false} />}
        {persona && radioKm && (
          <Circle
            center={[persona.lat, persona.lng]}
            radius={radioKm * 1000}
            pathOptions={{ color: '#007fff', weight: 1, fillOpacity: 0.06 }}
          />
        )}
        {marcas?.map((m) => (
          <Marker
            key={m.id}
            position={[m.punto.lat, m.punto.lng]}
            icon={m.id === activa ? PINES.activo : PINES.normal}
            zIndexOffset={m.id === activa ? 1000 : 0}
            title={m.nombre}
            alt={m.nombre}
            eventHandlers={{ click: () => alTocar?.(m.id) }}
          />
        ))}
        {!marcas && !sinPin && (
          <Marker
            position={[centro.lat, centro.lng]}
            icon={PINES.normal}
            draggable={!!alMover}
            eventHandlers={{
              dragend: (e) => {
                const { lat, lng } = (e.target as { getLatLng(): Punto }).getLatLng();
                alMover?.({ lat, lng });
              },
            }}
          />
        )}
        {alMover && <Clics alElegir={alMover} />}
      </MapContainer>
      {children}
    </div>
  );
}
