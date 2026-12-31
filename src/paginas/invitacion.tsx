import { Store } from 'lucide-react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { api, invalidar, noExiste } from '@/lib/api';
import { useSesion } from '@/lib/sesion';
import { avisarError, useTitulo } from '@/lib/utiles';
import { ROLES } from '@/lib/roles';
import { Consulta, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

export default function Invitacion() {
  useTitulo('Invitación');
  const token = useParams().token!;
  const { yo } = useSesion();
  const navegar = useNavigate();
  const { pathname } = useLocation();
  const ruta = { params: { path: { token } } };
  const consulta = api.useQuery('get', '/invitaciones/enlace/{token}', ruta, { retry: false });
  const aceptar = api.useMutation('post', '/invitaciones/enlace/{token}/aceptar', {
    onSuccess: async (i) => {
      await invalidar('/yo', 'invitaciones');
      toast.success(`Ya sos parte de ${i.barberia.nombre}`);
      void navegar(`/panel/${i.barberia.id}`);
    },
    onError: avisarError,
  });
  const vencida = (
    <Vacio icono={Store} titulo="Esta invitación ya no está disponible">
      Puede haber vencido, o la barbería mandó otra. Pediles que te inviten de nuevo.
    </Vacio>
  );
  return (
    <div className="contenedor max-w-2xl py-12">
      {noExiste(consulta.error) ? (
        vencida
      ) : (
        <Consulta de={consulta}>
          {(i) =>
            i.estado !== 'PENDIENTE' ? (
              vencida
            ) : (
              <Vacio
                icono={Store}
                titulo={`${i.barberia.nombre} te invita a su equipo`}
                accion={
                  yo ? (
                    <Boton cargando={aceptar.isPending} onClick={() => aceptar.mutate(ruta)}>
                      Aceptar como {yo.email}
                    </Boton>
                  ) : (
                    <>
                      <Boton asChild>
                        <Link to={`/registro?volver=${pathname}`}>Crear mi cuenta</Link>
                      </Boton>
                      <Boton variante="borde" asChild>
                        <Link to={`/ingresar?volver=${pathname}`}>Ya tengo cuenta</Link>
                      </Boton>
                    </>
                  )
                }
              >
                Vas a entrar como {ROLES[i.rol].nombre.toLowerCase()}. {ROLES[i.rol].detalle}
              </Vacio>
            )
          }
        </Consulta>
      )}
    </div>
  );
}
