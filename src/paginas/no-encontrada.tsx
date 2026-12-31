import { Link } from 'react-router';
import { Marca } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

export function NoEncontrada() {
  return (
    <div className="contenedor grid min-h-[60vh] content-center justify-items-center gap-4 py-16 text-center">
      <span aria-hidden className="h-24 w-9 rounded-md rayas" />
      <h1 className="text-3xl font-semibold">
        Acá no hay <Marca>nadie atendiendo</Marca>
      </h1>
      <p className="max-w-md text-suave">La página no existe, se mudó o no tenés acceso.</p>
      <Boton asChild>
        <Link to="/barberias">Buscar barberías</Link>
      </Boton>
    </div>
  );
}

export function PantallaRota() {
  return (
    <div role="alert" className="grid min-h-dvh content-center justify-items-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">Se nos trabó la máquina</h1>
      <p className="max-w-md text-suave">Algo falló al mostrar esta pantalla. Volvé a cargarla.</p>
      <Boton onClick={() => window.location.reload()}>Recargar</Boton>
    </div>
  );
}
