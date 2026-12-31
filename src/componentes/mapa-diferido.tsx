import { lazy, type ComponentProps, Suspense } from 'react';
import { Esqueleto } from '@/ui/basicos';
import { cn } from '@/lib/utiles';

/** Leaflet se descarga sólo en las pantallas que muestran un mapa. */
const Real = lazy(() => import('./mapa'));
export const Mapa = (p: ComponentProps<typeof Real>) => (
  <Suspense fallback={<Esqueleto className={cn('border', p.className)} />}>
    <Real {...p} />
  </Suspense>
);
