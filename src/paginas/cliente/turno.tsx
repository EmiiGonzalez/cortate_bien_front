import { ArrowLeft, CalendarCheck, CreditCard } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { DetalleTurno } from '@/componentes/detalle-turno';
import { ActivarAvisos } from '@/componentes/activar-avisos';
import { api, invalidar, noExiste } from '@/lib/api';
import { useTitulo } from '@/lib/utiles';
import { NoEncontrada } from '@/paginas/no-encontrada';
import { Aviso, Consulta } from '@/ui/basicos';

export default function PaginaTurno() {
  useTitulo('Turno');
  const id = useParams().id!;
  const [params] = useSearchParams();
  const consulta = api.useQuery('get', '/turnos/{id}', { params: { path: { id } } });
  const vuelveDePagar = params.has('pago');
  // Al volver de Mercado Pago el aviso puede tardar: se le pregunta a la API en vez de esperar.
  const { mutate: verificar } = api.useMutation('post', '/turnos/{id}/pago/verificar', { onSuccess: () => invalidar('turnos') });
  const falta = consulta.data?.estado === 'PENDIENTE_PAGO';
  useEffect(() => {
    if (!vuelveDePagar || !falta) return;
    const pedir = () => verificar({ params: { path: { id } } });
    pedir();
    const reloj = setInterval(pedir, 5000);
    const fin = setTimeout(() => clearInterval(reloj), 60_000);
    return () => {
      clearInterval(reloj);
      clearTimeout(fin);
    };
  }, [vuelveDePagar, falta, id, verificar]);

  if (noExiste(consulta.error)) return <NoEncontrada />;
  return (
    <div className="contenedor max-w-3xl py-4 sm:py-6">
      <Link to="/turnos" className="mb-3 inline-flex min-h-11 items-center gap-2 text-suave hover:text-texto">
        <ArrowLeft className="size-4" aria-hidden /> Mis turnos
      </Link>
      <Consulta de={consulta}>
        {(t) => (
          <div className="grid gap-4">
            {vuelveDePagar && falta && (
              <Aviso tono="ambar" icono={CreditCard}>
                Estamos confirmando tu pago con Mercado Pago. Si no llegaste a pagar, podés hacerlo desde acá.
              </Aviso>
            )}
            {(params.has('nuevo') || vuelveDePagar) && !falta && t.estado !== 'CANCELADO' && t.estado !== 'VENCIDO' && (
              <>
                <Aviso tono="verde" icono={CalendarCheck}>
                  {t.estado === 'CONFIRMADO'
                    ? 'Turno confirmado. Te esperamos.'
                    : 'Pedido enviado. Te avisamos cuando la barbería lo confirme.'}
                </Aviso>
                <ActivarAvisos />
              </>
            )}
            <DetalleTurno turno={t} />
          </div>
        )}
      </Consulta>
    </div>
  );
}
