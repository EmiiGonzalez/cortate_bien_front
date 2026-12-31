import { useState } from 'react';
import { api } from '@/lib/api';
import { Campo, Selector } from '@/ui/campos';

/** País, provincia y ciudad en cascada. Arranca en Argentina. */
export function SelectorCiudad({
  alElegir,
  inicial,
}: {
  alElegir: (ciudadId: number | undefined, nombre?: string) => void;
  inicial?: { pais: number; provincia: number; ciudad: number };
}) {
  const [paisElegido, setPais] = useState(inicial?.pais);
  const [provincia, setProvincia] = useState(inicial?.provincia);
  const [ciudad, setCiudad] = useState(inicial?.ciudad);
  const { data: paises = [] } = api.useQuery('get', '/ubicaciones/paises', {}, { staleTime: Infinity });
  const pais = paisElegido ?? paises.find((p) => p.nombre === 'Argentina')?.id;
  const { data: provincias = [] } = api.useQuery(
    'get',
    '/ubicaciones/paises/{id}/provincias',
    { params: { path: { id: pais ?? 0 } } },
    { enabled: !!pais, staleTime: Infinity },
  );
  const { data: ciudades = [] } = api.useQuery(
    'get',
    '/ubicaciones/provincias/{id}/ciudades',
    { params: { path: { id: provincia ?? 0 } } },
    { enabled: !!provincia, staleTime: Infinity },
  );
  const n = (v: string) => (v ? Number(v) : undefined);
  const opciones = (lista: { id: number; nombre: string }[]) => (
    <>
      <option value="">Elegí</option>
      {lista.map((o) => (
        <option key={o.id} value={o.id}>
          {o.nombre}
        </option>
      ))}
    </>
  );
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Campo etiqueta="País">
        <Selector
          value={pais ?? ''}
          onChange={(e) => {
            setPais(n(e.target.value));
            setProvincia(undefined);
            setCiudad(undefined);
            alElegir(undefined);
          }}
        >
          {opciones(paises)}
        </Selector>
      </Campo>
      <Campo etiqueta="Provincia">
        <Selector
          value={provincia ?? ''}
          disabled={!provincias.length}
          onChange={(e) => {
            setProvincia(n(e.target.value));
            setCiudad(undefined);
            alElegir(undefined);
          }}
        >
          {opciones(provincias)}
        </Selector>
      </Campo>
      <Campo etiqueta="Ciudad">
        <Selector
          value={ciudad ?? ''}
          disabled={!ciudades.length}
          onChange={(e) => {
            const id = n(e.target.value);
            setCiudad(id);
            alElegir(id, ciudades.find((c) => c.id === id)?.nombre);
          }}
        >
          {opciones(ciudades)}
        </Selector>
      </Campo>
    </div>
  );
}
