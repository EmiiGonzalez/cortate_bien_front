import type { ReactNode } from 'react';
import { PosteIlustrado } from '@/componentes/poste-ilustrado';
import { Marca, Tarjeta } from '@/ui/basicos';

/** Marco de ingresar, registrarse y recuperar la contraseña. */
export const MarcoCuenta = ({
  titulo,
  destacado,
  detalle,
  children,
  pie,
}: {
  titulo: string;
  destacado: string;
  detalle?: ReactNode;
  children: ReactNode;
  pie?: ReactNode;
}) => (
  <div className="contenedor grid justify-items-center gap-16 py-8 sm:py-14 lg:grid-cols-[minmax(0,30rem)_auto] lg:justify-center">
    <div className="w-full max-w-[30rem]">
      <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        {titulo} <Marca>{destacado}</Marca>
      </h1>
      {detalle && <p className="mt-2 text-suave">{detalle}</p>}
      <Tarjeta className="mt-6 grid gap-5 sm:p-7">{children}</Tarjeta>
      {pie && <p className="mt-5 text-center text-suave [&_a]:font-medium [&_a]:text-celeste [&_a:hover]:underline">{pie}</p>}
    </div>
    <PosteIlustrado className="hidden h-[30rem] self-center lg:flex" />
  </div>
);
