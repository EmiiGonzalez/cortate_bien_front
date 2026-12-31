import { CircleCheck, TriangleAlert, Wallet } from 'lucide-react';
import { toast } from 'sonner';
import { api, http, invalidar } from '@/lib/api';
import { avisarError } from '@/lib/utiles';
import { Consulta, Esqueleto, Tarjeta } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { ConConfirmacion } from '@/ui/dialogo';

/** La cuenta de Mercado Pago es de la persona, no de la barbería: vale en todas donde atienda. */
export function CuentaMp() {
  const consulta = api.useQuery('get', '/pagos/mp');
  const conectar = api.useMutation('post', '/pagos/mp/conectar', {
    onSuccess: ({ url }) => window.location.assign(url),
    onError: avisarError,
  });
  const irAMp = () => conectar.mutate({ body: { destino: 'WEB' } });
  return (
    <Tarjeta className="flex flex-wrap items-center gap-x-5 gap-y-4 sm:p-6">
      <Consulta de={consulta} esqueleto={<Esqueleto className="h-14 w-full" />}>
        {(c) => {
          const bien = c.conectada && !c.requiereReconectar;
          const Icono = bien ? CircleCheck : c.requiereReconectar ? TriangleAlert : Wallet;
          return (
            <>
              <Icono
                className={`size-9 shrink-0 ${bien ? 'text-verde' : c.requiereReconectar ? 'text-ambar' : 'text-celeste'}`}
                aria-hidden
              />
              <div className="min-w-0 flex-1 basis-60">
                <h2 className="text-lg font-semibold">
                  {bien
                    ? 'Tu Mercado Pago está conectado'
                    : c.requiereReconectar
                      ? 'Volvé a conectar tu Mercado Pago'
                      : 'Conectá tu Mercado Pago'}
                </h2>
                <p className="text-suave">
                  {bien
                    ? `${c.alias ? `Cuenta ${c.alias}. ` : ''}Las señas que te corresponden llegan directo ahí.`
                    : c.requiereReconectar
                      ? 'La conexión venció o la revocaste. Hasta que la renueves, no podemos cobrar señas a tu nombre.'
                      : c.disponible
                        ? 'Entrás con tu usuario de siempre y nos autorizás a cobrar en tu nombre. Nunca vemos tu contraseña.'
                        : 'Los cobros online todavía no están habilitados. Te avisamos cuando estén.'}
                </p>
              </div>
              {bien ? (
                <ConConfirmacion
                  titulo="¿Desconectamos tu cuenta?"
                  descripcion="No vas a recibir más señas online. Los pagos que ya cobraste siguen en tu Mercado Pago."
                  accion="Desconectar"
                  alConfirmar={async () => {
                    await http.DELETE('/pagos/mp').catch((e: unknown) => {
                      avisarError(e);
                      throw e;
                    });
                    toast.success('Cuenta desconectada');
                    await invalidar('/pagos/mp', '/barberias');
                  }}
                  disparador={(abrir) => (
                    <Boton variante="fantasma" onClick={abrir}>
                      Desconectar
                    </Boton>
                  )}
                />
              ) : (
                c.disponible && (
                  <Boton cargando={conectar.isPending || conectar.isSuccess} onClick={irAMp}>
                    {c.requiereReconectar ? 'Reconectar' : 'Conectar'}
                  </Boton>
                )
              )}
            </>
          );
        }}
      </Consulta>
    </Tarjeta>
  );
}
