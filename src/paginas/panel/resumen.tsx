import { ChartColumn } from 'lucide-react';
import type { ReactNode } from 'react';
import { api, type Esquemas } from '@/lib/api';
import { diaMes, fechaLarga, hoy, mes, monto, numero, plural, sumarDias } from '@/lib/formato';
import { useFiltros, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Consulta, Tarjeta, Titulo, Vacio } from '@/ui/basicos';
import { Pestanas } from '@/ui/pestanas';

const PERIODOS = [
  { valor: '7', texto: '7 días' },
  { valor: '30', texto: '30 días' },
  { valor: '90', texto: '90 días' },
] as const;
type Periodo = (typeof PERIODOS)[number]['valor'];

export default function Resumen() {
  useTitulo('Números');
  const { barberiaId } = useMembresia();
  const [f, fijar] = useFiltros();
  const dias = PERIODOS.find((p) => p.valor === f.get('dias'))?.valor ?? '30';
  const hasta = hoy();
  const desde = sumarDias(hasta, 1 - Number(dias));
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/resumen', {
    params: { path: { barberiaId }, query: { desde, hasta } },
  });
  return (
    <>
      <Titulo destacado="números" detalle="Se cuentan los turnos que marcaste como completados.">
        Tus
      </Titulo>
      <Pestanas<Periodo> etiqueta="Período" valor={dias} opciones={PERIODOS} alCambiar={(v) => fijar({ dias: v })} />
      <Consulta de={consulta}>
        {(r) => {
          const cerrados = r.completados + r.ausentes;
          return (
            <div className="grid gap-4">
              <Tarjeta className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 sm:p-7">
                <div>
                  <p className="text-suave">Facturaste</p>
                  <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{monto(r.ingresos)}</p>
                  <p className="mt-1 text-suave">
                    en {plural(r.completados, 'turno')}
                    {r.completados > 0 && `, ${monto(r.ingresos / r.completados)} cada uno`}
                  </p>
                </div>
                <dl className="flex flex-wrap gap-x-10 gap-y-4">
                  <Dato
                    nombre="Clientes"
                    valor={numero(r.clientes)}
                    nota={r.clientesNuevos ? `${plural(r.clientesNuevos, 'nuevo')}` : undefined}
                  />
                  <Dato nombre="Cancelaciones" valor={numero(r.cancelados)} />
                  <Dato
                    nombre="No vinieron"
                    valor={numero(r.ausentes)}
                    nota={cerrados ? `${Math.round((r.ausentes / cerrados) * 100)}% de los turnos` : undefined}
                  />
                  <Dato nombre="Por venir" valor={numero(r.proximos)} />
                </dl>
              </Tarjeta>
              {r.completados ? (
                <>
                  <Tarjeta>
                    <h2 className="mb-4 font-semibold">Facturación por día</h2>
                    <Barras dias={rellenar(r.porDia, desde, hasta)} />
                  </Tarjeta>
                  <div className="grid gap-4 lg:grid-cols-2">
                    <Ranking titulo="Lo que más se pide" items={r.servicios} />
                    <Ranking titulo="Por barbero" items={r.barberos} />
                  </div>
                </>
              ) : (
                <Vacio icono={ChartColumn} titulo="Todavía no hay turnos completados en este período">
                  Cuando cierres los turnos del día con “Vino”, acá vas a ver cómo te fue.
                </Vacio>
              )}
            </div>
          );
        }}
      </Consulta>
    </>
  );
}

const Dato = ({ nombre, valor, nota }: { nombre: string; valor: string; nota?: ReactNode }) => (
  <div>
    <dt className="text-sm text-suave">{nombre}</dt>
    <dd className="text-2xl font-semibold">{valor}</dd>
    {nota && <dd className="text-sm text-tenue">{nota}</dd>}
  </div>
);

type Dia = Esquemas['DiaResumen'];

/** La API manda sólo los días con movimiento. */
function rellenar(dias: Dia[], desde: string, hasta: string): Dia[] {
  const salida: Dia[] = [];
  for (let f = desde; f <= hasta; f = sumarDias(f, 1))
    salida.push(dias.find((d) => d.fecha === f) ?? { fecha: f, turnos: 0, ingresos: 0 });
  return salida;
}

function Barras({ dias }: { dias: Dia[] }) {
  const max = Math.max(...dias.map((d) => d.ingresos), 1);
  const cada = Math.ceil(dias.length / 7);
  return (
    <div>
      <div className="mb-1 text-right text-xs text-tenue">máx. {monto(max)}</div>
      <ul className="flex h-44 items-end gap-px border-b sm:gap-1">
        {dias.map((d) => (
          <li key={d.fecha} className="group relative flex h-full min-w-0 flex-1 items-end">
            <span
              tabIndex={0}
              aria-label={`${fechaLarga(d.fecha)}: ${monto(d.ingresos)} en ${plural(d.turnos, 'turno')}`}
              className="flex h-full w-full items-end"
            >
              <span
                className="w-full rounded-t-[4px] bg-azul transition-colors group-hover:bg-celeste"
                style={{ height: `${(d.ingresos / max) * 100}%` }}
              />
            </span>
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden w-max -translate-x-1/2 rounded-xl border bg-alta px-3 py-2 text-sm shadow-flotante group-first:left-0 group-first:translate-x-0 group-last:right-0 group-last:left-auto group-last:translate-x-0 group-focus-within:block group-hover:block"
            >
              <strong className="block">{monto(d.ingresos)}</strong>
              <span className="text-suave">
                {fechaLarga(d.fecha)} · {plural(d.turnos, 'turno')}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <div aria-hidden className="mt-1.5 flex justify-between text-xs text-tenue">
        {dias
          .filter((_, i) => i % cada === 0)
          .map((d) => (
            <span key={d.fecha}>
              {diaMes(d.fecha)} {mes(d.fecha).toLowerCase()}
            </span>
          ))}
      </div>
    </div>
  );
}

function Ranking({ titulo, items }: { titulo: string; items: Esquemas['RankingItem'][] }) {
  const max = Math.max(...items.map((i) => i.ingresos), 1);
  return (
    <Tarjeta>
      <h2 className="mb-4 font-semibold">{titulo}</h2>
      <ul className="grid gap-3.5">
        {items.map((i) => (
          <li key={i.nombre}>
            <div className="flex justify-between gap-4">
              <span className="truncate">{i.nombre}</span>
              <span className="shrink-0 text-suave">
                {plural(i.turnos, 'turno')} · <strong className="font-semibold text-texto">{monto(i.ingresos)}</strong>
              </span>
            </div>
            <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-alta">
              <span className="block h-full rounded-full bg-azul" style={{ width: `${(i.ingresos / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </Tarjeta>
  );
}
