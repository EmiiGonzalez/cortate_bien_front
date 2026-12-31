import { ArrowRight, CircleAlert, CircleCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { CuentaMp } from '@/componentes/cuenta-mp';
import { useYo } from '@/lib/sesion';
import { useTitulo } from '@/lib/utiles';
import { Aviso, Titulo } from '@/ui/basicos';

/** Con esto vuelve Mercado Pago después de autorizar. */
const RESULTADOS: Record<string, { bien: boolean; texto: string }> = {
  ok: { bien: true, texto: 'Listo, tu cuenta quedó conectada.' },
  vencido: { bien: false, texto: 'El enlace para conectar venció. Probá de nuevo.' },
  cancelado: { bien: false, texto: 'No llegaste a autorizar la conexión.' },
  error: { bien: false, texto: 'Mercado Pago no pudo completar la conexión. Probá de nuevo en un rato.' },
  senas_pendientes: {
    bien: false,
    texto: 'Todavía tenés turnos con seña cobrada en la cuenta anterior. Podés cambiarla cuando terminen.',
  },
};

export default function MiCuentaMp() {
  useTitulo('Mercado Pago');
  const yo = useYo();
  const [params] = useSearchParams();
  const r = RESULTADOS[params.get('mp') ?? ''];
  return (
    <div className="contenedor grid max-w-3xl gap-4 py-6 sm:py-8">
      <div className="-mb-2">
        <Titulo destacado="señas" detalle="La cuenta es tuya: sirve en todas las barberías donde atiendas.">
          Cobrá tus
        </Titulo>
      </div>
      {r && (
        <Aviso tono={r.bien ? 'verde' : 'ambar'} icono={r.bien ? CircleCheck : CircleAlert}>
          {r.texto}
        </Aviso>
      )}
      <CuentaMp />
      {yo.membresias.length > 0 && (
        <ul className="divide-y rounded-tarjeta border bg-tarjeta">
          {yo.membresias.map((m) => (
            <li key={m.barberia.id}>
              <Link
                to={`/panel/${m.barberia.id}/cobros`}
                className="flex min-h-14 items-center justify-between gap-4 px-5 hover:text-celeste"
              >
                Cobros de {m.barberia.nombre} <ArrowRight className="size-4 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
