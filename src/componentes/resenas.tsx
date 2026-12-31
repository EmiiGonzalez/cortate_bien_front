import { Star } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { api, type Esquemas } from '@/lib/api';
import { plural, relativo } from '@/lib/formato';
import { cn } from '@/lib/utiles';
import { Avatar, Consulta, Esqueleto, Paginador } from '@/ui/basicos';

export type Resena = Esquemas['ResenaVista'];

const Estrellas = ({ n, className }: { n: number; className?: string }) => (
  <span role="img" aria-label={`${n} de 5 estrellas`} className={cn('flex gap-0.5', className)}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} aria-hidden className={cn('size-4', i <= n ? 'fill-ambar text-ambar' : 'text-linea')} />
    ))}
  </span>
);

/** Promedio, distribución y lista. `pie` agrega acciones, por ejemplo responder. */
export function ListaResenas({
  barberiaId,
  vacio,
  pie,
}: {
  barberiaId: string;
  vacio: ReactNode;
  pie?: (r: Resena) => ReactNode;
}) {
  const [pagina, setPagina] = useState(1);
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/resenas', {
    params: { path: { barberiaId }, query: { pagina, porPagina: 10 } },
  });
  return (
    <Consulta de={consulta} esqueleto={<Esqueleto className="h-48" />}>
      {({ items, total, promedio, distribucion, paginas }) =>
        total === 0 ? (
          vacio
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="text-5xl font-semibold tracking-tight">{promedio.toFixed(1).replace('.', ',')}</p>
                <Estrellas n={Math.round(promedio)} className="mt-1" />
                <p className="mt-1 text-sm text-suave">{plural(total, 'reseña')}</p>
              </div>
              <dl className="grid min-w-0 flex-1 basis-56 gap-1.5 text-sm">
                {[5, 4, 3, 2, 1].map((n) => (
                  <div key={n} className="flex items-center gap-3">
                    <dt className="w-3 text-suave">{n}</dt>
                    <dd
                      className="h-2 flex-1 overflow-hidden rounded-full bg-alta"
                      aria-label={plural(distribucion[n - 1] ?? 0, 'reseña')}
                    >
                      <span
                        className="block h-full rounded-full bg-ambar"
                        style={{ width: `${((distribucion[n - 1] ?? 0) / total) * 100}%` }}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="divide-y border-t">
              {items.map((r) => (
                <li key={r.id} className="py-5">
                  <div className="flex items-center gap-3">
                    <Avatar nombre={r.autor} foto={r.foto} />
                    <div className="min-w-0">
                      <p className="font-medium">{r.autor}</p>
                      <p className="flex flex-wrap items-center gap-x-2 text-sm text-tenue">
                        <Estrellas n={r.calificacion} /> {relativo(r.fecha)}
                        {r.barbero && ` · con ${r.barbero}`}
                      </p>
                    </div>
                  </div>
                  {r.descripcion && <p className="mt-3 whitespace-pre-line text-suave">{r.descripcion}</p>}
                  {r.respuesta && (
                    <div className="mt-3 rounded-2xl bg-alta px-4 py-3">
                      <p className="text-sm font-medium">Respuesta de la barbería</p>
                      <p className="mt-0.5 whitespace-pre-line text-suave">{r.respuesta}</p>
                    </div>
                  )}
                  {pie?.(r)}
                </li>
              ))}
            </ul>
            <Paginador pagina={pagina} paginas={paginas} alCambiar={setPagina} />
          </>
        )
      }
    </Consulta>
  );
}
