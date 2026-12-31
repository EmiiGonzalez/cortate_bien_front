import { keepPreviousData } from '@tanstack/react-query';
import { BellRing, CalendarSearch, History } from 'lucide-react';
import { Link } from 'react-router';
import { AccionesTurno } from '@/componentes/acciones-turno';
import { TarjetaTurno } from '@/componentes/tarjeta-turno';
import { api, invalidar } from '@/lib/api';
import { diaRelativo } from '@/lib/formato';
import { avisarError, useFiltros, useTitulo } from '@/lib/utiles';
import { Aviso, Consulta, Esqueleto, Paginador, Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Pestanas } from '@/ui/pestanas';

export default function Turnos() {
  useTitulo('Mis turnos');
  const [f, fijar] = useFiltros();
  const vista = f.get('vista') === 'historial' ? 'HISTORIAL' : 'PROXIMOS';
  const pagina = Number(f.get('pagina')) || 1;
  const consulta = api.useQuery(
    'get',
    '/turnos',
    { params: { query: { vista, pagina, porPagina: 10 } } },
    { placeholderData: keepPreviousData },
  );
  return (
    <div className="contenedor max-w-4xl py-6 sm:py-8">
      <Titulo destacado="turnos">Mis</Titulo>
      <Pestanas
        etiqueta="Turnos"
        valor={vista}
        alCambiar={(v) => fijar({ vista: v === 'HISTORIAL' && 'historial' })}
        opciones={[
          { valor: 'PROXIMOS', texto: 'Próximos' },
          { valor: 'HISTORIAL', texto: 'Historial' },
        ]}
      />
      {vista === 'PROXIMOS' && <Esperas />}
      <Consulta de={consulta} esqueleto={<Cargando />}>
        {({ items, paginas }) =>
          items.length ? (
            <>
              <ul className="grid gap-4">
                {items.map((t) => (
                  <li key={t.id}>
                    <TarjetaTurno
                      turno={t}
                      a={`/turnos/${t.id}`}
                      vista="cliente"
                      pie={t.acciones.length > 0 && <AccionesTurno turno={t} />}
                    />
                  </li>
                ))}
              </ul>
              <Paginador pagina={pagina} paginas={paginas} alCambiar={(p) => fijar({ pagina: p })} />
            </>
          ) : vista === 'PROXIMOS' ? (
            <Vacio
              icono={CalendarSearch}
              titulo="No tenés turnos próximos"
              accion={
                <Boton asChild>
                  <Link to="/barberias">Buscar barbería</Link>
                </Boton>
              }
            >
              Ese pelo no se va a cortar solo.
            </Vacio>
          ) : (
            <Vacio icono={History} titulo="Todavía no hay historial">
              Acá quedan los turnos que ya pasaron, para repetirlos con un toque.
            </Vacio>
          )
        }
      </Consulta>
    </div>
  );
}

function Esperas() {
  const { data = [] } = api.useQuery('get', '/espera');
  const quitar = api.useMutation('delete', '/espera/{id}', { onSuccess: () => invalidar('espera'), onError: avisarError });
  if (!data.length) return null;
  return (
    <div className="mb-4 grid gap-2">
      {data.map((e) => (
        <Aviso
          key={e.id}
          icono={BellRing}
          accion={
            <Boton
              variante="fantasma"
              tam="sm"
              cargando={quitar.isPending && quitar.variables.params.path.id === e.id}
              onClick={() => quitar.mutate({ params: { path: { id: e.id } } })}
            >
              Ya no
            </Boton>
          }
        >
          Te avisamos si se libera un lugar en{' '}
          <Link to={`/barberias/${e.barberiaId}/reservar?fecha=${e.fecha}`} className="font-medium underline">
            {e.barberia}
          </Link>
          : {diaRelativo(e.fecha).toLowerCase()}.
        </Aviso>
      ))}
    </div>
  );
}

const Cargando = () => (
  <div className="grid gap-4">
    <Esqueleto className="h-44" />
    <Esqueleto className="h-44" />
  </div>
);
