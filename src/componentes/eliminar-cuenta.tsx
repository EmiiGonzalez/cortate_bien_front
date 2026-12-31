import { useState } from 'react';
import { toast } from 'sonner';
import { api, sesion } from '@/lib/api';
import { useYo } from '@/lib/sesion';
import { avisarError } from '@/lib/utiles';
import { Boton } from '@/ui/boton';
import { Campo, Entrada } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

export function EliminarCuenta() {
  const yo = useYo();
  const [abierto, setAbierto] = useState(false);
  const [clave, setClave] = useState('');
  const eliminar = api.useMutation('delete', '/yo', {
    onSuccess: () => {
      sesion.fijar(null);
      toast.success('Tu cuenta y tus datos fueron eliminados.');
    },
    onError: avisarError,
  });
  const listo = yo.tienePassword ? clave.length > 0 : clave.trim().toUpperCase() === 'ELIMINAR';
  return (
    <>
      <Boton variante="borde" className="border-rojo text-rojo hover:bg-rojo/10" onClick={() => setAbierto(true)}>
        Eliminar mi cuenta
      </Boton>
      <Dialogo
        abierto={abierto}
        alCerrar={() => setAbierto(false)}
        titulo="¿Eliminamos tu cuenta?"
        descripcion="Se borran tus datos y se cancelan tus turnos próximos. No se puede deshacer."
      >
        <form
          className="grid gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            eliminar.mutate({ body: yo.tienePassword ? { password: clave } : {} });
          }}
        >
          {yo.tienePassword ? (
            <Campo etiqueta="Tu contraseña">
              <Entrada type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} />
            </Campo>
          ) : (
            <Campo etiqueta="Escribí ELIMINAR para confirmar">
              <Entrada value={clave} autoComplete="off" onChange={(e) => setClave(e.target.value)} />
            </Campo>
          )}
          <Boton type="submit" variante="peligro" disabled={!listo} cargando={eliminar.isPending}>
            Eliminar definitivamente
          </Boton>
        </form>
      </Dialogo>
    </>
  );
}
