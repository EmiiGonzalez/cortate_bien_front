import { CircleCheck, CreditCard } from 'lucide-react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { TarjetaPlan } from '@/componentes/tarjeta-plan';
import { api, type Esquemas, invalidar } from '@/lib/api';
import { fechaCorta, monto, relativo } from '@/lib/formato';
import type { Tono } from '@/lib/turnos';
import { avisarError, useTitulo } from '@/lib/utiles';
import { Aviso, Chip, Consulta, Tarjeta, Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

const ORDENES: Record<Esquemas['OrdenVista']['estado'], { texto: string; tono: Tono }> = {
  PENDIENTE: { texto: 'Sin pagar', tono: 'gris' },
  ENPROCESO: { texto: 'Procesando', tono: 'ambar' },
  COMPLETADO: { texto: 'Pagado', tono: 'verde' },
  CANCELADO: { texto: 'Cancelado', tono: 'gris' },
  REEMBOLSADO: { texto: 'Devuelto', tono: 'gris' },
  CONTRACARGO: { texto: 'En disputa', tono: 'rojo' },
};

export default function PlanPagina() {
  useTitulo('Mi plan');
  const [params] = useSearchParams();
  const orden = params.get('orden');
  const mio = api.useQuery('get', '/planes/mio');
  const planes = api.useQuery('get', '/planes');
  const { data: ordenes = [] } = api.useQuery('get', '/planes/ordenes');
  const contratar = api.useMutation('post', '/planes/{id}/contratar', {
    onSuccess: ({ url }) => window.location.assign(url),
    onError: avisarError,
  });
  const { mutate: verificar } = api.useMutation('post', '/planes/ordenes/{id}/verificar', {
    onSuccess: () => invalidar('/planes'),
  });
  // Al volver de Mercado Pago se le pregunta a la API: el aviso del pago puede tardar.
  const estado = ordenes.find((o) => o.id === orden)?.estado;
  const falta = !!orden && (estado === 'PENDIENTE' || estado === 'ENPROCESO');
  useEffect(() => {
    if (!falta) return;
    const pedir = () => verificar({ params: { path: { id: orden } } });
    pedir();
    const reloj = setInterval(pedir, 5000);
    const fin = setTimeout(() => clearInterval(reloj), 60_000);
    return () => {
      clearInterval(reloj);
      clearTimeout(fin);
    };
  }, [falta, orden, verificar]);

  return (
    <div className="contenedor max-w-5xl py-6 sm:py-8">
      <Titulo
        destacado="plan"
        detalle="Vale para todas tus barberías. No se renueva solo: cuando vence, pasás al gratuito y no perdés nada."
      >
        Tu
      </Titulo>
      {orden && estado && (
        <div className="mb-4">
          {falta ? (
            <Aviso tono="ambar" icono={CreditCard}>
              Estamos confirmando tu pago con Mercado Pago. Suele tardar unos segundos.
            </Aviso>
          ) : (
            estado === 'COMPLETADO' && (
              <Aviso tono="verde" icono={CircleCheck}>
                Pago recibido. Tu plan ya está activo.
              </Aviso>
            )
          )}
        </div>
      )}
      <Consulta de={mio}>
        {({ plan, venceEn }) => (
          <>
            <Tarjeta className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:p-6">
              <div>
                <p className="text-suave">Hoy tenés</p>
                <p className="text-2xl font-semibold">{plan.nombre}</p>
              </div>
              {venceEn && (
                <p className="text-suave">
                  Hasta el {fechaCorta(venceEn)}, vence {relativo(venceEn)}
                </p>
              )}
            </Tarjeta>
            <Consulta de={planes}>
              {(lista) => (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4">
                  {lista.map((p) => {
                    const actual = p.id === plan.id;
                    const menor = p.precio < plan.precio;
                    return (
                      <TarjetaPlan
                        key={p.id}
                        plan={p}
                        destacado={actual}
                        accion={
                          p.precio > 0 && !menor ? (
                            <Boton
                              cargando={
                                (contratar.isPending || contratar.isSuccess) && contratar.variables.params.path.id === p.id
                              }
                              onClick={() => contratar.mutate({ params: { path: { id: p.id } } })}
                            >
                              {actual ? `Sumar ${p.cantDias} días` : 'Contratar'}
                            </Boton>
                          ) : actual ? (
                            <Chip tono="azul" className="justify-self-start">
                              Tu plan
                            </Chip>
                          ) : undefined
                        }
                      />
                    );
                  })}
                </div>
              )}
            </Consulta>
          </>
        )}
      </Consulta>
      {ordenes.length > 0 && (
        <section aria-labelledby="compras" className="mt-10">
          <h2 id="compras" className="mb-3 text-xl font-semibold">
            Tus compras
          </h2>
          <ul className="divide-y rounded-tarjeta border bg-tarjeta">
            {ordenes.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
                <span className="min-w-0 flex-1">
                  {o.plan} <span className="block text-sm text-tenue">{fechaCorta(o.fecha)}</span>
                </span>
                <Chip tono={ORDENES[o.estado].tono}>{ORDENES[o.estado].texto}</Chip>
                <span className="font-semibold">{monto(o.precio)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
