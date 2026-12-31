import type { ReactNode } from 'react';
import { useTitulo } from '@/lib/utiles';

export function Legal({ titulo, actualizado, children }: { titulo: string; actualizado: string; children: ReactNode }) {
  useTitulo(titulo);
  return (
    <article className="contenedor max-w-3xl py-10 text-[17px] leading-relaxed text-suave [&_a]:text-celeste [&_a]:underline [&_h2]:mt-9 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-texto [&_li]:mt-1.5 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
      <h1 className="text-3xl font-semibold tracking-tight text-texto sm:text-4xl">{titulo}</h1>
      <p className="mt-2 mb-6 text-base text-tenue">Última actualización: {actualizado}</p>
      {children}
    </article>
  );
}
