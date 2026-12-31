import { ArrowLeft, BellRing, Check, Shuffle } from 'lucide-react';
import { type ReactNode, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { pagarSena } from '@/componentes/acciones-turno';
import { Horas, SinHoras, TiraDias } from '@/componentes/selector-horario';
import { api, codigoDe, type Esquemas, invalidar, noExiste } from '@/lib/api';
import { cuando, duracion, hoy, monto, nombreCompleto, pesos, sumarDias } from '@/lib/formato';
import { useSesion } from '@/lib/sesion';
import { hace } from '@/lib/turnos';
import { avisarError, useTitulo } from '@/lib/utiles';
import { volverA } from '@/marcos/guardas';
import { Avatar, Consulta, Marca, Tarjeta } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { AreaTexto, Campo } from '@/ui/campos';
import { NoEncontrada } from './no-encontrada';

const DIAS_A_LA_VISTA = 21;

export default function Reservar() {
  const { barberiaId } = useParams();
  const consulta = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId: barberiaId! } } });
  if (noExiste(consulta.error)) return <NoEncontrada />;
  return <Consulta de={consulta}>{(b) => <Reserva b={b} />}</Consulta>;
}

/** Todo lo elegido vive en la URL: sobrevive a ingresar, a recargar y a compartir el enlace. */
function Reserva({ b }: { b: Esquemas['BarberiaFicha'] }) {
  useTitulo(`Reservar en ${b.nombre}`);
  const { yo } = useSesion();
  const navegar = useNavigate();
  const lugar = useLocation();
  const [params, setParams] = useSearchParams();
  const [notas, setNotas] = useState('');
  const resumen = useRef<HTMLElement>(null);

  const servicios = b.servicios.filter((s) => params.getAll('servicio').includes(s.id));
  const servicioIds = servicios.map((s) => s.id);
  const candidatos = b.barberos.filter((p) => hace(p, servicioIds));
  const barbero = candidatos.find((p) => p.id === params.get('barbero'));
  const inicio = params.get('inicio');
  const cambiar = (f: (p: URLSearchParams) => void) =>
    setParams(
      (antes) => {
        const p = new URLSearchParams(antes);
        f(p);
        return p;
      },
      { replace: true, preventScrollReset: true },
    );

  const base = { params: { path: { barberiaId: b.id }, query: { servicioIds, ...(barbero && { barberoId: barbero.id }) } } };
  const listo = servicioIds.length > 0 && candidatos.length > 0;
  const desde = hoy(b.zonaHoraria);
  const dias = api.useQuery(
    'get',
    '/barberias/{barberiaId}/disponibilidad/dias',
    {
      params: {
        ...base.params,
        query: { ...base.params.query, desde, dias: Math.min(DIAS_A_LA_VISTA, b.reglas.anticipacionMaximaDias + 1) },
      },
    },
    { enabled: listo },
  );
  const fecha = params.get('fecha') ?? dias.data?.find((d) => d.libres > 0)?.fecha ?? desde;
  const dia = api.useQuery(
    'get',
    '/barberias/{barberiaId}/disponibilidad',
    { params: { ...base.params, query: { ...base.params.query, fecha } } },
    { enabled: listo && (params.has('fecha') || !dias.isPending), refetchInterval: 60_000 },
  );
  const hora = dia.data?.horarios.find((h) => h.inicio === inicio);

  const reservar = api.useMutation('post', '/turnos', {
    onSuccess: async (t) => {
      void invalidar('turnos', 'disponibilidad');
      if (t.estado !== 'PENDIENTE_PAGO') return navegar(`/turnos/${t.id}?nuevo=1`, { replace: true });
      // El turno ya existe: si el pago no abre, lo puede reintentar desde ahí.
      await pagarSena(t.id).catch((e: unknown) => {
        avisarError(e);
        void navegar(`/turnos/${t.id}`, { replace: true });
      });
    },
    onError: (e) => {
      avisarError(e);
      void invalidar('disponibilidad');
      if (codigoDe(e) === 'EMAIL_SIN_VERIFICAR')
        void navegar(`/verificar?volver=${encodeURIComponent(lugar.pathname + lugar.search)}`);
    },
  });
  const espera = api.useMutation('post', '/barberias/{barberiaId}/espera', {
    onSuccess: () => {
      toast.success('Anotado. Te avisamos apenas se libere un lugar.');
      return invalidar('espera');
    },
    onError: avisarError,
  });
  const cotizacion = dia.data;
  const politica = b.reglas.ventanaCambiosHoras;

  return (
    <div className="contenedor grid gap-8 py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="min-w-0">
        <Link to={`/barberias/${b.id}`} className="inline-flex min-h-11 items-center gap-2 text-suave hover:text-texto">
          <ArrowLeft className="size-4" aria-hidden /> {b.nombre}
        </Link>
        <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
          Armá tu <Marca>turno</Marca>
        </h1>

        <Paso titulo="Qué te hacés">
          <div className="grid gap-2 sm:grid-cols-2">
            {b.servicios.map((s) => {
              const si = servicioIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={si}
                  onClick={() =>
                    cambiar((p) => {
                      p.delete('servicio');
                      (si ? servicioIds.filter((x) => x !== s.id) : [...servicioIds, s.id]).forEach((x) =>
                        p.append('servicio', x),
                      );
                      p.delete('inicio');
                    })
                  }
                  className="flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors hover:border-tenue aria-pressed:border-azul aria-pressed:bg-azul/12"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{s.nombre}</span>
                    <span className="block text-sm text-suave">
                      {pesos(s.precio)} · {duracion(s.duracionMin)}
                    </span>
                  </span>
                  {si && <Check className="size-5 shrink-0 text-celeste" aria-hidden />}
                </button>
              );
            })}
          </div>
        </Paso>

        {servicioIds.length > 0 && !candidatos.length && (
          <p role="alert" className="mb-8 rounded-2xl bg-ambar/12 px-4 py-3">
            Ningún barbero hace todos esos servicios juntos. Sacá alguno o reservá dos turnos.
          </p>
        )}

        {listo && candidatos.length > 1 && (
          <Paso titulo="Con quién">
            <div
              role="radiogroup"
              aria-label="Barbero"
              className="-mx-4 sin-barra flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {[null, ...candidatos].map((p) => (
                <button
                  key={p?.id ?? 'cualquiera'}
                  type="button"
                  role="radio"
                  aria-checked={(p?.id ?? null) === (barbero?.id ?? null)}
                  onClick={() =>
                    cambiar((q) => {
                      if (p) q.set('barbero', p.id);
                      else q.delete('barbero');
                      q.delete('inicio');
                    })
                  }
                  className="grid w-30 shrink-0 justify-items-center gap-2 rounded-2xl border px-2 py-3.5 text-center text-sm transition-colors hover:border-tenue aria-checked:border-azul aria-checked:bg-azul/12"
                >
                  {p ? (
                    <Avatar nombre={nombreCompleto(p)} foto={p.foto} className="size-14" />
                  ) : (
                    <span className="grid size-14 place-items-center rounded-full bg-alta text-celeste">
                      <Shuffle className="size-5" aria-hidden />
                    </span>
                  )}
                  <span className="line-clamp-2 font-medium">{p ? nombreCompleto(p) : 'El primero disponible'}</span>
                </button>
              ))}
            </div>
          </Paso>
        )}

        {listo && (
          <Paso titulo="Cuándo">
            <TiraDias
              dias={
                dias.data?.map((d) => ({ fecha: d.fecha, libres: d.libres })) ??
                Array.from({ length: 7 }, (_, i) => ({ fecha: sumarDias(desde, i), libres: null }))
              }
              elegido={fecha}
              alElegir={(f) =>
                cambiar((p) => {
                  p.set('fecha', f);
                  p.delete('inicio');
                })
              }
            />
            <div className="mt-5">
              <Horas
                horas={cotizacion?.horarios}
                cargando={dia.isPending}
                elegida={hora?.inicio ?? null}
                alElegir={(h) => {
                  cambiar((p) => {
                    p.set('fecha', fecha);
                    p.set('inicio', h.inicio);
                  });
                  // En el celular el resumen queda más abajo: ahí está el botón.
                  if (matchMedia('(width < 64rem)').matches) resumen.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                vacio={
                  <SinHoras
                    agotado={cotizacion?.cupoAgotado}
                    accion={
                      <Boton
                        variante="borde"
                        cargando={espera.isPending}
                        onClick={() =>
                          yo
                            ? espera.mutate({
                                params: { path: { barberiaId: b.id } },
                                body: { fecha, ...(barbero && { barberoId: barbero.id }) },
                              })
                            : void navegar(volverA(lugar))
                        }
                      >
                        <BellRing /> Avisame si se libera
                      </Boton>
                    }
                  />
                }
              />
            </div>
          </Paso>
        )}
      </div>

      <aside ref={resumen} className="min-w-0 scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
        <Tarjeta className="grid gap-4">
          <h2 className="text-lg font-semibold">Tu turno</h2>
          {servicios.length ? (
            <ul className="grid gap-1.5">
              {servicios.map((s) => (
                <li key={s.id} className="flex justify-between gap-3">
                  <span className="text-suave">{s.nombre}</span>
                  <span>{pesos(s.precio)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-suave">Elegí al menos un servicio para ver los horarios.</p>
          )}
          {hora && (
            <p className="border-t pt-4">
              <strong className="block text-lg">{cuando(hora.inicio, b.zonaHoraria)}</strong>
              <span className="text-suave">
                {barbero ? `con ${nombreCompleto(barbero)}` : 'con el primero disponible'} · {duracion(cotizacion!.duracionMin)}
              </span>
            </p>
          )}
          {cotizacion && servicios.length > 0 && (
            <dl className="grid gap-1 border-t pt-4">
              <div className="flex justify-between text-lg font-semibold">
                <dt>Total</dt>
                <dd>{pesos(cotizacion.precio)}</dd>
              </div>
              {cotizacion.sena > 0 && (
                <div className="flex justify-between text-suave">
                  <dt>Seña ahora, con Mercado Pago</dt>
                  <dd>{monto(cotizacion.sena)}</dd>
                </div>
              )}
            </dl>
          )}
          {hora && (
            <>
              <Campo etiqueta="Algo que deban saber" opcional>
                <AreaTexto
                  value={notas}
                  maxLength={300}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Vengo con mi hijo"
                />
              </Campo>
              {yo ? (
                <Boton
                  tam="lg"
                  cargando={reservar.isPending}
                  onClick={() =>
                    reservar.mutate({
                      body: {
                        barberiaId: b.id,
                        servicioIds,
                        inicio: hora.inicio,
                        ...(barbero && { barberoId: barbero.id }),
                        ...(notas.trim() && { notas: notas.trim() }),
                      },
                    })
                  }
                >
                  {cotizacion!.sena > 0
                    ? `Pagar seña de ${monto(cotizacion!.sena)}`
                    : b.reglas.confirmacionAutomatica
                      ? 'Confirmar turno'
                      : 'Pedir turno'}
                </Boton>
              ) : (
                <Boton tam="lg" asChild>
                  <Link to={volverA(lugar)}>Ingresar para confirmar</Link>
                </Boton>
              )}
            </>
          )}
          <p className="text-sm text-tenue">
            {!b.reglas.confirmacionAutomatica && 'La barbería confirma cada pedido y te avisamos. '}
            {politica > 0
              ? `Podés cambiarlo o cancelarlo sin costo hasta ${duracion(politica * 60)} antes.`
              : 'Podés cambiarlo o cancelarlo sin costo hasta la hora del turno.'}
          </p>
        </Tarjeta>
      </aside>
    </div>
  );
}

const Paso = ({ titulo, children }: { titulo: string; children: ReactNode }) => (
  <section className="mb-10 min-w-0">
    <h2 className="mb-3.5 text-xl font-semibold">{titulo}</h2>
    {children}
  </section>
);
