import { ArrowRight, LogOut, Mail, Plus, Store } from 'lucide-react';
import { Link, Navigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { Foto } from '@/componentes/tarjeta-barberia';
import { api, http, invalidar } from '@/lib/api';
import { ROLES } from '@/lib/roles';
import { useYo } from '@/lib/sesion';
import { avisarError, useTitulo } from '@/lib/utiles';
import { Aviso, Chip, Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { ConConfirmacion } from '@/ui/dialogo';

const ESTADOS = { PENDIENTE: 'En revisión', INACTIVO: 'Oculta', RECHAZADO: 'Para corregir', BANEO: 'Suspendida' } as const;

export default function MisBarberias() {
  useTitulo('Mi barbería');
  const { membresias } = useYo();
  const [params] = useSearchParams();
  const { data: invitaciones, isPending } = api.useQuery('get', '/invitaciones');
  const listo = () => invalidar('/yo', '/invitaciones');
  const aceptar = api.useMutation('post', '/invitaciones/{id}/aceptar', {
    onSuccess: (i) => {
      toast.success(`Ya sos parte de ${i.barberia.nombre}`);
      return listo();
    },
    onError: avisarError,
  });
  const rechazar = api.useMutation('post', '/invitaciones/{id}/rechazar', { onSuccess: listo, onError: avisarError });
  // Con una sola barbería y nada por responder no hay qué elegir.
  if (membresias.length === 1 && !isPending && !invitaciones?.length && !params.has('todas'))
    return <Navigate to={`/panel/${membresias[0]!.barberia.id}`} replace />;
  return (
    <div className="contenedor max-w-4xl py-6 sm:py-8">
      <Titulo
        destacado={membresias.length === 1 ? 'barbería' : 'barberías'}
        acciones={
          membresias.length > 0 && (
            <>
              {membresias.some((m) => m.rol === 'PROPIETARIO') && (
                <Boton variante="fantasma" asChild>
                  <Link to="/panel/plan">Mi plan</Link>
                </Boton>
              )}
              <Boton variante="borde" asChild>
                <Link to="/panel/nueva">
                  <Plus /> Sumar otra
                </Link>
              </Boton>
            </>
          )
        }
      >
        {membresias.length === 1 ? 'Tu' : 'Tus'}
      </Titulo>
      {invitaciones?.map((i) => (
        <div key={i.id} className="mb-4">
          <Aviso
            icono={Mail}
            accion={
              <span className="flex gap-2">
                <Boton
                  variante="fantasma"
                  tam="sm"
                  cargando={rechazar.isPending}
                  onClick={() => rechazar.mutate({ params: { path: { id: i.id } } })}
                >
                  No, gracias
                </Boton>
                <Boton tam="sm" cargando={aceptar.isPending} onClick={() => aceptar.mutate({ params: { path: { id: i.id } } })}>
                  Sumarme
                </Boton>
              </span>
            }
          >
            <strong>{i.barberia.nombre}</strong> te invita a su equipo como {ROLES[i.rol].nombre.toLowerCase()}.
          </Aviso>
        </div>
      ))}
      {membresias.length ? (
        <ul className="grid gap-3 sm:grid-cols-2">
          {membresias.map(({ barberia: b, rol }) => (
            <li
              key={b.id}
              className="relative overflow-hidden rounded-tarjeta border bg-tarjeta transition-colors hover:border-azul"
            >
              <Link to={`/panel/${b.id}`} className="block focus-visible:outline-offset-[-3px]">
                <Foto src={b.imagenPerfil} className="h-32 w-full" />
                <span className="flex items-center gap-3 p-4">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg font-semibold">{b.nombre}</span>
                    <span className="flex items-center gap-2 text-suave">
                      {ROLES[rol].nombre}{' '}
                      {b.estado in ESTADOS && <Chip tono="ambar">{ESTADOS[b.estado as keyof typeof ESTADOS]}</Chip>}
                    </span>
                  </span>
                  {rol === 'PROPIETARIO' && <ArrowRight className="size-5 text-celeste" aria-hidden />}
                </span>
              </Link>
              {rol !== 'PROPIETARIO' && (
                <ConConfirmacion
                  titulo={`¿Dejás ${b.nombre}?`}
                  descripcion="Perdés el acceso al panel. Para volver te tienen que invitar de nuevo."
                  accion="Irme"
                  alConfirmar={async () => {
                    await http
                      .POST('/barberias/{barberiaId}/irme', { params: { path: { barberiaId: b.id } } })
                      .catch((e: unknown) => {
                        avisarError(e);
                        throw e;
                      });
                    await listo();
                  }}
                  disparador={(abrir) => (
                    <Boton
                      variante="fantasma"
                      tam="icono"
                      aria-label={`Dejar ${b.nombre}`}
                      className="absolute right-3 bottom-4"
                      onClick={abrir}
                    >
                      <LogOut />
                    </Boton>
                  )}
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <Vacio
          icono={Store}
          titulo="Sumá tu barbería"
          accion={
            <>
              <Boton asChild>
                <Link to="/panel/nueva">Empezar</Link>
              </Boton>
              <Boton variante="borde" asChild>
                <Link to="/para-barberias">Ver cómo funciona</Link>
              </Boton>
            </>
          }
        >
          Son cuatro pasos cortos. Si trabajás en una que ya está, pediles que te inviten con tu email.
        </Vacio>
      )}
    </div>
  );
}
