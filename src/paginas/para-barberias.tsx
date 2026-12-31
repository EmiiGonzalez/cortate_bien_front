import { CalendarRange, CreditCard, MapPin, MessagesSquare, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router';
import { TarjetaPlan } from '@/componentes/tarjeta-plan';
import { api } from '@/lib/api';
import { useSesion } from '@/lib/sesion';
import { cn, useTitulo } from '@/lib/utiles';
import { Consulta, Esqueleto, Marca } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

const FUNCIONES = [
  {
    icono: CalendarRange,
    titulo: 'Una agenda por barbero',
    texto: 'Cada uno con sus servicios y sus horarios. Dos turnos nunca se pisan, reserven desde donde reserven.',
  },
  {
    icono: CreditCard,
    titulo: 'La seña va a tu cuenta',
    texto: 'Conectás tu Mercado Pago y cobrás directo. También puede cobrar cada barbero en la suya.',
  },
  {
    icono: MessagesSquare,
    titulo: 'Cambios sin perder el turno',
    texto: 'Proponés otro horario y el cliente acepta o no. El original sigue en pie hasta que responda.',
  },
  {
    icono: Users,
    titulo: 'Cada uno ve lo suyo',
    texto: 'Encargado, recepción y barbero tienen accesos distintos. Los números los ves vos.',
  },
  {
    icono: MapPin,
    titulo: 'Te encuentran por cercanía',
    texto: 'Tu barbería aparece a quien la busca desde el barrio, con el precio y si está abierta.',
  },
  {
    icono: ShieldCheck,
    titulo: 'Menos plantones',
    texto: 'Recordatorios automáticos y seña sólo para clientes nuevos o que ya faltaron, si querés.',
  },
];

const PREGUNTAS = [
  [
    '¿Cuánto me cobran por cada turno?',
    'Nada. Pagás el plan y listo. Mercado Pago descuenta su comisión habitual de las señas que cobres.',
  ],
  ['¿Puedo cargar turnos que me piden por teléfono?', 'Sí, sin límite. No cuentan para el tope de reservas online del plan.'],
  [
    '¿Mis barberos necesitan una cuenta?',
    'No. Podés cargar su agenda igual. Si los invitás, además ven sus turnos desde su celular.',
  ],
  ['¿Qué pasa si no renuevo el plan?', 'Pasás al plan gratuito. No se borra nada ni se cancela ningún turno.'],
] as const;

export default function ParaBarberias() {
  useTitulo('Para barberías');
  const { yo } = useSesion();
  const planes = api.useQuery('get', '/planes', {}, { staleTime: 10 * 60_000 });
  const alta = yo ? '/panel/nueva' : '/registro?volver=/panel/nueva';
  return (
    <div className="contenedor">
      <section className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl">
            Vos cortás. <Marca>La agenda</Marca> se ordena sola
          </h1>
          <p className="mt-5 max-w-xl text-lg text-suave">
            Turnos, equipo, señas y clientes en un solo lugar. Empezás gratis y la primera barbería viene con 30 días de regalo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Boton tam="lg" asChild>
              <Link to={alta}>Sumar mi barbería</Link>
            </Boton>
            <Boton tam="lg" variante="borde" asChild>
              <a href="#planes">Ver planes</a>
            </Boton>
          </div>
        </div>
        <AgendaIlustrada />
      </section>

      <section aria-label="Qué incluye" className="grid gap-x-10 gap-y-9 border-t py-14 sm:grid-cols-2 lg:grid-cols-3">
        {FUNCIONES.map(({ icono: Icono, titulo, texto }) => (
          <div key={titulo}>
            <Icono className="size-7 text-celeste" aria-hidden />
            <h2 className="mt-3 text-lg font-semibold">{titulo}</h2>
            <p className="mt-1 text-suave">{texto}</p>
          </div>
        ))}
      </section>

      <section id="planes" className="border-t py-14">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Un plan para <Marca>cada local</Marca>
        </h2>
        <div className="mt-8">
          <Consulta de={planes} esqueleto={<Esqueleto className="h-96" />}>
            {(lista) => (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4">
                {lista.map((p) => (
                  <TarjetaPlan
                    key={p.id}
                    plan={p}
                    destacado={p.maxBarberos === null}
                    accion={
                      <Boton variante={p.precio ? 'solido' : 'borde'} asChild>
                        <Link to={p.precio && yo?.membresias.length ? '/panel/plan' : alta}>
                          {p.precio ? 'Elegir este plan' : 'Empezar gratis'}
                        </Link>
                      </Boton>
                    }
                  />
                ))}
              </div>
            )}
          </Consulta>
        </div>
      </section>

      <section className="border-t py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Lo que nos preguntan</h2>
        <div className="mt-6 divide-y border-y">
          {PREGUNTAS.map(([p, r]) => (
            <details key={p} className="group py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {p}
                <span
                  aria-hidden
                  className="size-3 shrink-0 rotate-45 bg-azul transition-transform group-open:rotate-[135deg] group-open:bg-celeste"
                />
              </summary>
              <p className="mt-2 max-w-3xl text-suave">{r}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

const EJEMPLO = [
  {
    barbero: 'Marcos',
    turnos: [
      { hora: '15:00', nombre: 'Tomás', que: 'Corte + barba', desde: 0, dura: 4, color: 'border-verde bg-[#143a35]' },
      { hora: '16:30', nombre: 'Julián', que: 'Fade', desde: 6, dura: 3, color: 'border-ambar bg-[#40341f]' },
    ],
  },
  {
    barbero: 'Nico',
    turnos: [
      { hora: '15:30', nombre: 'Bruno', que: 'Fade', desde: 2, dura: 3, color: 'border-verde bg-[#143a35]' },
      { hora: '16:15', nombre: 'Ramiro', que: 'Corte clásico', desde: 5, dura: 2, color: 'border-verde bg-[#143a35]' },
      { hora: '17:00', nombre: 'Elías', que: 'Barba', desde: 8, dura: 2, color: 'border-azul bg-[#13315c]' },
    ],
  },
];

/** Un pedazo de la agenda real, en cuartos de hora. */
function AgendaIlustrada() {
  return (
    <div aria-hidden className="hidden overflow-hidden rounded-3xl border bg-tarjeta shadow-flotante sm:block">
      <div className="h-2 rayas" />
      <div className="grid grid-cols-[3.5rem_1fr_1fr]">
        <span className="border-b" />
        {EJEMPLO.map((c) => (
          <p key={c.barbero} className="border-b border-l py-3 text-center font-medium">
            {c.barbero}
          </p>
        ))}
        <div className="text-xs text-tenue">
          {['15:00', '16:00', '17:00'].map((h) => (
            <p key={h} className="h-32 pt-1.5 pr-2 text-right tabular-nums">
              {h}
            </p>
          ))}
        </div>
        {EJEMPLO.map((c) => (
          <div
            key={c.barbero}
            className="relative border-l bg-[repeating-linear-gradient(to_bottom,var(--color-linea)_0_1px,transparent_1px_8rem)]"
          >
            {c.turnos.map((t) => (
              <div
                key={t.hora}
                className={cn(
                  'absolute inset-x-1.5 overflow-hidden rounded-xl border-l-4 px-3 py-1.5 text-sm leading-tight',
                  t.color,
                )}
                style={{ top: `${t.desde * 2}rem`, height: `${t.dura * 2}rem` }}
              >
                <p className="font-semibold tabular-nums">{t.hora}</p>
                <p className="truncate">{t.nombre}</p>
                {t.dura > 2 && <p className="truncate text-suave">{t.que}</p>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
