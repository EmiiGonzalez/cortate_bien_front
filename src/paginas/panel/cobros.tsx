import { keepPreviousData } from '@tanstack/react-query';
import { Receipt } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { CuentaMp } from '@/componentes/cuenta-mp';
import { api, type Esquemas, invalidar } from '@/lib/api';
import { fechaCorta, hora, monto } from '@/lib/formato';
import { PAGOS } from '@/lib/turnos';
import { avisarError, cn, useFiltros, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Chip, Consulta, Paginador, Tarjeta, Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Campo, Entrada, Opciones, Selector } from '@/ui/campos';

type Ajustes = Esquemas['BarberiaAjustes'];
type Sena = Ajustes['reglas']['senaTipo'];
type Estado = Esquemas['CobroVista']['estado'];

export default function Cobros() {
  useTitulo('Cobros');
  const { barberiaId, membresia, puede } = useMembresia();
  const cobra = membresia?.rol === 'PROPIETARIO' || !!membresia?.barberoId;
  const ajustes = api.useQuery(
    'get',
    '/barberias/{barberiaId}/ajustes',
    { params: { path: { barberiaId } } },
    { enabled: puede('cobros.configurar') },
  );
  return (
    <div className="grid gap-4">
      <div className="-mb-2">
        <Titulo destacado="cobros" detalle="Las señas van directo a Mercado Pago. Nosotros no retenemos tu plata.">
          Tus
        </Titulo>
      </div>
      {cobra && <CuentaMp />}
      {puede('cobros.configurar') && (
        <Consulta de={ajustes}>{(b) => <ConfigurarSena key={JSON.stringify([b.reglas, b.modoCobro])} b={b} />}</Consulta>
      )}
      <Movimientos />
    </div>
  );
}

const TIPOS: { valor: Sena; texto: string; detalle: string }[] = [
  { valor: 'NINGUNA', texto: 'No pedir seña', detalle: 'Se paga todo en el local' },
  { valor: 'FIJA', texto: 'Un monto fijo', detalle: 'El mismo para cualquier servicio' },
  { valor: 'PORCENTAJE', texto: 'Un porcentaje', detalle: 'Según el precio del turno' },
  { valor: 'TOTAL', texto: 'Todo por adelantado', detalle: 'El turno queda pago' },
];

function ConfigurarSena({ b }: { b: Ajustes }) {
  const { barberiaId } = useMembresia();
  const [tipo, setTipo] = useState(b.reglas.senaTipo);
  const [valor, setValor] = useState(String(b.reglas.senaValor || ''));
  const [alcance, setAlcance] = useState(b.reglas.senaAlcance);
  const [modo, setModo] = useState(b.modoCobro);
  const guardar = api.useMutation('put', '/barberias/{barberiaId}/cobro', {
    onSuccess: () => {
      toast.success('Reglas de seña guardadas');
      return invalidar('/barberias');
    },
    onError: avisarError,
  });
  const n = Number(valor);
  const conValor = tipo === 'FIJA' || tipo === 'PORCENTAJE';
  const mal = conValor && (!(n > 0) || (tipo === 'PORCENTAJE' && n > 100));
  const ejemplo = b.servicios.find((s) => s.activo && s.precio > 0);
  const sena =
    ejemplo &&
    !mal &&
    { NINGUNA: 0, FIJA: Math.min(n, ejemplo.precio), PORCENTAJE: (ejemplo.precio * n) / 100, TOTAL: ejemplo.precio }[tipo];
  return (
    <Tarjeta className="sm:p-6">
      <form
        className="grid gap-6"
        onSubmit={(e) => {
          e.preventDefault();
          guardar.mutate({
            params: { path: { barberiaId } },
            body: { senaTipo: tipo, senaValor: conValor ? n : 0, senaAlcance: alcance, modoCobro: modo },
          });
        }}
      >
        <div>
          <h2 className="text-lg font-semibold">Seña para reservar</h2>
          <p className="text-suave">Si el cliente cancela a tiempo o cancelás vos, se devuelve sola. Si no viene, te queda.</p>
        </div>
        <Opciones etiqueta="Seña" valor={tipo} alCambiar={setTipo} opciones={TIPOS} className="sm:grid-cols-2 xl:grid-cols-4" />
        {tipo !== 'NINGUNA' && (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {conValor && (
              <Campo
                etiqueta={tipo === 'FIJA' ? 'Monto en pesos' : 'Porcentaje del total'}
                error={valor && mal ? (tipo === 'FIJA' ? 'Tiene que ser mayor a cero' : 'Entre 1 y 100') : undefined}
              >
                <Entrada
                  type="number"
                  min={1}
                  max={tipo === 'PORCENTAJE' ? 100 : undefined}
                  inputMode="decimal"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                />
              </Campo>
            )}
            <Campo etiqueta="A quién se la pedís">
              <Selector value={alcance} onChange={(e) => setAlcance(e.target.value as typeof alcance)}>
                <option value="TODOS">A todos los clientes</option>
                <option value="NUEVOS_O_AUSENTES">Sólo a nuevos o a quienes faltaron</option>
              </Selector>
            </Campo>
            <Campo
              etiqueta="A qué cuenta va"
              ayuda={modo === 'BARBERO' ? 'Si el barbero no conectó la suya, va a la del dueño.' : undefined}
            >
              <Selector value={modo} onChange={(e) => setModo(e.target.value as typeof modo)}>
                <option value="BARBERIA">A la del dueño</option>
                <option value="BARBERO">A la de cada barbero</option>
              </Selector>
            </Campo>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-suave">
            {ejemplo && sena ? (
              <>
                Por {ejemplo.nombre.toLowerCase()} de {monto(ejemplo.precio)} pedirías{' '}
                <strong className="text-texto">{monto(sena)}</strong> de seña.
              </>
            ) : null}
          </p>
          <Boton type="submit" disabled={mal} cargando={guardar.isPending}>
            Guardar
          </Boton>
        </div>
      </form>
    </Tarjeta>
  );
}

function Movimientos() {
  const { barberiaId, puede } = useMembresia();
  const [f, fijar] = useFiltros();
  const estado = f.get('estado') as Estado | null;
  const pagina = Number(f.get('pagina')) || 1;
  const consulta = api.useQuery(
    'get',
    '/barberias/{barberiaId}/cobros',
    { params: { path: { barberiaId }, query: { pagina, porPagina: 20, ...(estado && { estado }) } } },
    { placeholderData: keepPreviousData },
  );
  return (
    <section aria-labelledby="movimientos" className="mt-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="movimientos" className="text-xl font-semibold">
          {puede('cobros.ver') ? 'Señas' : 'Tus señas'}
        </h2>
        <Selector
          aria-label="Estado"
          value={estado ?? ''}
          onChange={(e) => fijar({ estado: e.target.value })}
          className="h-11 w-auto"
        >
          <option value="">Todas</option>
          {(Object.keys(PAGOS) as Estado[]).map((k) => (
            <option key={k} value={k}>
              {PAGOS[k].texto}
            </option>
          ))}
        </Selector>
      </div>
      <Consulta de={consulta}>
        {({ items, paginas }) =>
          items.length ? (
            <>
              <ul className={cn('divide-y rounded-tarjeta border bg-tarjeta', consulta.isPlaceholderData && 'opacity-60')}>
                {items.map((c) => (
                  <li key={c.id}>
                    <Link
                      to={`?turno=${c.turnoId}`}
                      className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 hover:bg-alta focus-visible:outline-offset-[-3px]"
                    >
                      <span className="min-w-0 flex-1 basis-44">
                        <span className="block truncate font-medium">{c.cliente}</span>
                        <span className="block text-sm text-tenue">
                          {fechaCorta(c.fecha)} {hora(c.fecha)}
                          {c.barbero && ` · ${c.barbero}`}
                        </span>
                      </span>
                      <Chip tono={PAGOS[c.estado].tono}>{PAGOS[c.estado].texto}</Chip>
                      <span className="w-28 text-right font-semibold tabular-nums">{monto(c.monto)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Paginador pagina={pagina} paginas={paginas} alCambiar={(p) => fijar({ pagina: p })} />
            </>
          ) : (
            <Vacio icono={Receipt} titulo={estado ? 'No hay señas en ese estado' : 'Todavía no cobraste señas'}>
              Cada seña aparece acá con su turno y su estado.
            </Vacio>
          )
        }
      </Consulta>
    </section>
  );
}
