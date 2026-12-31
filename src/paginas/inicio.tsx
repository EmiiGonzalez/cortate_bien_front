import { ArrowRight, CalendarClock, Check, Star } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Buscador } from '@/componentes/buscador';
import { PosteIlustrado } from '@/componentes/poste-ilustrado';
import { PLAY_STORE } from '@/lib/env';
import { useTitulo } from '@/lib/utiles';
import { Avatar, Chip, Marca } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

export default function Inicio() {
  useTitulo('Turnos de barbería sin vueltas');
  return (
    <>
      <section className="relative overflow-hidden border-b bg-[radial-gradient(90%_120%_at_85%_10%,#12356f_0%,#111828_62%)]">
        <div className="contenedor grid items-center gap-10 pt-12 lg:min-h-[36rem] lg:grid-cols-[1.1fr_1fr] lg:pt-0">
          <div className="lg:py-16">
            <h1 className="text-[2.6rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl">
              Sacá turnos
              <br />
              sin{' '}
              <span className="bg-linear-to-r from-menta to-celeste bg-clip-text pr-1 font-marca text-[1.16em] leading-none font-extrabold text-transparent">
                vueltas
              </span>
            </h1>
            <p className="mt-5 mb-8 max-w-lg text-lg text-suave">
              Encontrá barberías cerca tuyo, elegí quién te atiende y reservá un horario que está libre de verdad.
            </p>
            <Buscador />
          </div>
          <Vidriera />
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          De la silla de casa a la <Marca>del barbero</Marca>
        </h2>
        <ol className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
          <Paso
            titulo="Elegís qué te hacés"
            texto="Cada barbería muestra sus servicios con precio y duración. Podés sumar más de uno."
          >
            <div className="grid gap-2">
              <Fila activo izquierda="Corte + barba" derecha="$ 18.000" />
              <Fila izquierda="Fade" derecha="$ 14.000" />
              <Fila izquierda="Perfilado de barba" derecha="$ 8.000" />
            </div>
          </Paso>
          <Paso titulo="Elegís con quién" texto="Tu barbero de siempre o el primero que tenga lugar. Vos decidís.">
            <div className="flex justify-around pt-1">
              {['Nico Paz', 'Lucas Ibarra', 'Tomi Ríos'].map((n, i) => (
                <div key={n} className="grid justify-items-center gap-2 text-sm">
                  <span className={i === 1 ? 'rounded-full ring-3 ring-azul ring-offset-3 ring-offset-tarjeta' : ''}>
                    <Avatar nombre={n} className="size-16 text-lg" />
                  </span>
                  {n.split(' ')[0]}
                </div>
              ))}
            </div>
          </Paso>
          <Paso titulo="Elegís cuándo" texto="Ves sólo los horarios en que entra lo que elegiste. Confirmás y listo.">
            <div className="grid grid-cols-3 gap-2">
              {['16:00', '16:30', '17:15', '18:00', '18:30', '19:00'].map((h) => (
                <span
                  key={h}
                  className={`rounded-xl border py-2.5 text-center font-medium tabular-nums ${h === '18:00' ? 'border-azul bg-accion' : ''}`}
                >
                  {h}
                </span>
              ))}
            </div>
          </Paso>
        </ol>
      </section>

      <section className="border-y bg-hondo">
        <div className="contenedor grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              ¿Se te complicó? <Marca>Lo charlan</Marca>
            </h2>
            <p className="mt-4 max-w-lg text-lg text-suave">
              Proponé otro horario y la barbería te responde. Mientras tanto tu turno sigue firme: nadie se queda sin nada por
              preguntar.
            </p>
            <ul className="mt-6 grid gap-3">
              {[
                'Si cancela la barbería, la seña vuelve siempre',
                'Te avisamos el día anterior y un rato antes',
                'Si un día está lleno, te anotás y te avisamos cuando se libera un lugar',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-celeste" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div aria-hidden className="overflow-hidden rounded-tarjeta border bg-tarjeta">
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="font-semibold">La Tijera de Oro</p>
                <p className="text-suave">Corte + barba con Lucas</p>
              </div>
              <Chip tono="verde">Confirmado</Chip>
            </div>
            <div className="grid gap-3 border-t bg-azul/10 p-5">
              <p className="flex items-center gap-2 font-medium">
                <CalendarClock className="size-5 text-celeste" /> La Tijera de Oro te propone otro horario
              </p>
              <p className="flex flex-wrap items-center gap-2.5 text-lg">
                <span className="text-suave">Jueves · 18:00</span>
                <ArrowRight className="size-5 text-celeste" />
                <strong>Jueves · 19:15</strong>
              </p>
              <p className="text-suave">“Se me extendió un turno, ¿te sirve un rato después?”</p>
              <div className="flex flex-wrap gap-2 pt-1 text-[15px] font-medium">
                <span className="rounded-full bg-accion px-5 py-2.5">Aceptar el cambio</span>
                <span className="rounded-full border border-azul px-5 py-2.5">Mantener el horario</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contenedor pt-16 sm:pt-24">
        <div className="relative overflow-hidden rounded-3xl bg-accion px-6 py-12 sm:px-12 sm:py-16">
          <PosteIlustrado className="absolute -top-10 right-10 hidden h-[130%] rotate-12 md:flex" />
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            ¿Tenés una barbería? Que la agenda se llene sola
          </h2>
          <p className="mt-4 max-w-lg text-lg text-white/90">
            Turnos online, equipo con sus propios horarios y señas que van directo a tu Mercado Pago.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Boton tam="lg" className="bg-white text-accion hover:bg-white/90" asChild>
              <Link to="/para-barberias">Conocer cómo funciona</Link>
            </Boton>
            <Boton tam="lg" variante="borde" className="border-white hover:bg-white/15" asChild>
              <a href={PLAY_STORE}>Bajar la app para Android</a>
            </Boton>
          </div>
        </div>
      </section>
    </>
  );
}

/** El poste de la puerta y, adelante, un turno tal como se ve en la web. */
function Vidriera() {
  return (
    <div aria-hidden className="relative h-80 self-end sm:h-96 lg:h-[36rem]">
      <PosteIlustrado className="absolute top-0 right-6 h-[115%] sm:right-16 lg:top-14" />
      <div className="absolute top-14 left-0 w-[min(20rem,78%)] rotate-[-3deg] overflow-hidden rounded-3xl border border-white/15 bg-tarjeta shadow-flotante lg:top-40">
        <div className="flex items-start justify-between p-5 pb-4">
          <div>
            <p className="text-suave">Jueves 14</p>
            <p className="text-4xl font-semibold tabular-nums">18:00</p>
          </div>
          <Chip tono="verde">
            <Check /> Confirmado
          </Chip>
        </div>
        <div className="h-2 troquel bg-repeat-x" />
        <div className="flex items-center gap-3 p-5 pt-4">
          <Avatar nombre="Lucas Ibarra" />
          <div className="min-w-0">
            <p className="font-semibold">Corte + barba</p>
            <p className="text-sm text-suave">con Lucas · 1 h</p>
          </div>
          <span className="ml-auto flex items-center gap-1 font-medium">
            <Star className="size-4 fill-ambar text-ambar" /> 4,9
          </span>
        </div>
      </div>
    </div>
  );
}

const Paso = ({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) => (
  <li>
    <div aria-hidden className="mb-5 grid h-48 content-center rounded-tarjeta border bg-tarjeta p-5">
      {children}
    </div>
    <h3 className="text-xl font-semibold">{titulo}</h3>
    <p className="mt-1.5 text-suave">{texto}</p>
  </li>
);

const Fila = ({ izquierda, derecha, activo }: { izquierda: string; derecha: string; activo?: boolean }) => (
  <span className={`flex justify-between rounded-xl border px-3.5 py-2 text-[15px] ${activo ? 'border-azul bg-azul/15' : ''}`}>
    <span className="font-medium">{izquierda}</span>
    <span className="text-suave">{derecha}</span>
  </span>
);
