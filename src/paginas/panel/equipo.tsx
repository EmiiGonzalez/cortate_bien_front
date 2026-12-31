import { Mail, Pencil, Plus, Trash2, UserPlus, Wallet } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { DialogoBarbero } from '@/componentes/dialogo-barbero';
import { DialogoInvitar } from '@/componentes/dialogo-invitar';
import { api, type Esquemas, http, invalidar } from '@/lib/api';
import { nombreCompleto, plural, relativo } from '@/lib/formato';
import { ROLES, ROLES_ASIGNABLES } from '@/lib/roles';
import { useYo } from '@/lib/sesion';
import { avisarError, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Aviso, Avatar, Chip, Consulta, Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Selector } from '@/ui/campos';
import { ConConfirmacion } from '@/ui/dialogo';

type Barbero = Esquemas['BarberoVista'];
type Miembro = Esquemas['MiembroVista'];

/** Dos listas a propósito: quién aparece para reservar y quién entra al panel no siempre coinciden. */
export default function Equipo() {
  useTitulo('Equipo');
  const { barberiaId } = useMembresia();
  const consulta = api.useQuery('get', '/barberias/{barberiaId}/equipo', { params: { path: { barberiaId } } });
  return <Consulta de={consulta}>{(e) => <Contenido e={e} />}</Consulta>;
}

const refrescar = () => invalidar('/barberias', '/yo', '/turnos');
/** Muestra el error y deja abierto el diálogo que lo pidió. */
const conAviso = async (pedido: Promise<unknown>, listo: string) => {
  try {
    await pedido;
    toast.success(listo);
    await refrescar();
  } catch (e) {
    avisarError(e);
    throw e;
  }
};

function Contenido({ e }: { e: Esquemas['EquipoVista'] }) {
  const { barberiaId, membresia } = useMembresia();
  const [editando, setEditando] = useState<Barbero | 'nuevo' | null>(null);
  const [invitando, setInvitando] = useState<{ barberoId?: string } | null>(null);
  const ruta = { params: { path: { barberiaId } } };
  const lleno = e.maxBarberos !== null && e.barberos.length >= e.maxBarberos;
  const yoAtiendo = api.useMutation('post', '/barberias/{barberiaId}/barberos/yo', {
    onSuccess: () => {
      toast.success('Ya aparecés para reservar');
      return refrescar();
    },
    onError: avisarError,
  });
  return (
    <>
      <Titulo destacado="equipo">Tu</Titulo>

      <section aria-labelledby="atienden" className="mb-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="atienden" className="text-xl font-semibold">
              Quiénes atienden
            </h2>
            <p className="text-suave">
              Son los que se pueden elegir al reservar.
              {e.maxBarberos !== null && ` Usás ${e.barberos.length} de ${e.maxBarberos} de tu plan.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {!membresia?.barberoId && !lleno && (
              <Boton variante="borde" cargando={yoAtiendo.isPending} onClick={() => yoAtiendo.mutate(ruta)}>
                Yo también atiendo
              </Boton>
            )}
            <Boton disabled={lleno} onClick={() => setEditando('nuevo')}>
              <Plus /> Agregar barbero
            </Boton>
          </div>
        </div>
        {lleno && (
          <div className="mb-4">
            <Aviso
              icono={UserPlus}
              accion={
                membresia?.rol === 'PROPIETARIO' && (
                  <Boton tam="sm" asChild>
                    <Link to="/panel/plan">Ver planes</Link>
                  </Boton>
                )
              }
            >
              Llegaste al máximo de barberos de tu plan.
            </Aviso>
          </div>
        )}
        <ul className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {e.barberos.map((b) => (
            <li key={b.id} className="flex flex-col gap-3 rounded-tarjeta border bg-tarjeta p-4">
              <div className="flex items-center gap-3">
                <Avatar nombre={nombreCompleto(b)} foto={b.foto} className="size-14" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{nombreCompleto(b)}</p>
                  <p className="text-sm text-suave">
                    {b.servicioIds.length ? plural(b.servicioIds.length, 'servicio') : 'Hace todo'} ·{' '}
                    {b.horarios.length ? 'horario propio' : 'horario del local'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {b.vinculado ? (
                  <Chip tono="verde">Ve su agenda</Chip>
                ) : b.invitado ? (
                  <Chip tono="ambar">Invitación enviada</Chip>
                ) : (
                  <Chip>Sin cuenta</Chip>
                )}
                {b.cobraConMp && (
                  <Chip tono="azul">
                    <Wallet /> Cobra con su Mercado Pago
                  </Chip>
                )}
              </div>
              <div className="-mx-2 mt-auto -mb-2 flex flex-wrap border-t pt-1">
                <Boton variante="fantasma" tam="sm" onClick={() => setEditando(b)}>
                  <Pencil /> Editar
                </Boton>
                {!b.vinculado && !b.invitado && (
                  <Boton variante="fantasma" tam="sm" onClick={() => setInvitando({ barberoId: b.id })}>
                    <Mail /> Darle acceso
                  </Boton>
                )}
                <ConConfirmacion
                  titulo={`¿Quitamos a ${b.nombre}?`}
                  descripcion="Deja de aparecer para reservar. Su historial se conserva."
                  accion="Quitar"
                  alConfirmar={() =>
                    conAviso(
                      http.DELETE('/barberias/{barberiaId}/barberos/{id}', { params: { path: { barberiaId, id: b.id } } }),
                      `${b.nombre} ya no atiende acá`,
                    )
                  }
                  disparador={(abrir) => (
                    <Boton
                      variante="fantasma"
                      tam="sm"
                      className="ml-auto"
                      aria-label={`Quitar a ${nombreCompleto(b)}`}
                      onClick={abrir}
                    >
                      <Trash2 />
                    </Boton>
                  )}
                />
              </div>
            </li>
          ))}
        </ul>
        {!e.barberos.length && (
          <p className="rounded-tarjeta border border-dashed border-tenue/50 p-8 text-center text-suave">
            Sin barberos nadie puede reservar. Agregate si atendés vos, o sumá a tu equipo.
          </p>
        )}
      </section>

      <section aria-labelledby="accesos">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="accesos" className="text-xl font-semibold">
              Quiénes entran al panel
            </h2>
            <p className="text-suave">Cada uno con su cuenta y viendo sólo lo que necesita.</p>
          </div>
          <Boton variante="borde" onClick={() => setInvitando({})}>
            <UserPlus /> Invitar
          </Boton>
        </div>
        <ul className="divide-y rounded-tarjeta border bg-tarjeta">
          {e.miembros.map((m) => (
            <FilaMiembro key={m.id} m={m} />
          ))}
          {e.invitaciones.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <Mail className="mx-3 size-5 text-tenue" aria-hidden />
              <span className="min-w-0 flex-1 basis-48">
                <span className="block truncate">{i.email}</span>
                <span className="block text-sm text-tenue">
                  Invitación como {ROLES[i.rol].nombre.toLowerCase()}, vence {relativo(i.expiraEn)}
                </span>
              </span>
              <ConConfirmacion
                titulo="¿Anulamos la invitación?"
                descripcion={`El enlace que recibió ${i.email} deja de funcionar.`}
                accion="Anular"
                alConfirmar={() =>
                  conAviso(
                    http.DELETE('/barberias/{barberiaId}/invitaciones/{id}', { params: { path: { barberiaId, id: i.id } } }),
                    'Invitación anulada',
                  )
                }
                disparador={(abrir) => (
                  <Boton variante="fantasma" tam="sm" onClick={abrir}>
                    Anular
                  </Boton>
                )}
              />
            </li>
          ))}
        </ul>
      </section>

      {editando && <DialogoBarbero barbero={editando === 'nuevo' ? null : editando} alCerrar={() => setEditando(null)} />}
      {invitando && (
        <DialogoInvitar
          {...invitando}
          barberos={e.barberos.filter((b) => !b.vinculado && !b.invitado)}
          alCerrar={() => setInvitando(null)}
        />
      )}
    </>
  );
}

function FilaMiembro({ m }: { m: Miembro }) {
  const yo = useYo();
  const { barberiaId, membresia } = useMembresia();
  const ruta = { params: { path: { barberiaId, id: m.id } } };
  const cambiar = api.useMutation('patch', '/barberias/{barberiaId}/miembros/{id}', {
    onSuccess: () => {
      toast.success('Rol actualizado');
      return refrescar();
    },
    onError: avisarError,
  });
  const soyYo = m.usuarioId === yo.id;
  // La API valida lo mismo: un encargado no toca a otro encargado ni al dueño.
  const puedo = !soyYo && m.rol !== 'PROPIETARIO' && (membresia?.rol === 'PROPIETARIO' || m.rol !== 'ENCARGADO');
  const roles = ROLES_ASIGNABLES.filter((r) => r !== 'ENCARGADO' || membresia?.rol === 'PROPIETARIO');
  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-3">
      <Avatar nombre={nombreCompleto(m)} foto={m.foto} />
      <span className="min-w-0 flex-1 basis-48">
        <span className="block truncate font-medium">
          {nombreCompleto(m)} {soyYo && <span className="font-normal text-tenue">(vos)</span>}
        </span>
        <span className="block truncate text-sm text-tenue">{m.email}</span>
      </span>
      {puedo ? (
        <>
          <Selector
            aria-label={`Rol de ${nombreCompleto(m)}`}
            value={m.rol}
            disabled={cambiar.isPending}
            onChange={(e) => cambiar.mutate({ ...ruta, body: { rol: e.target.value as (typeof ROLES_ASIGNABLES)[number] } })}
            className="h-11 w-auto"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {ROLES[r].nombre}
              </option>
            ))}
          </Selector>
          <ConConfirmacion
            titulo={`¿Le quitamos el acceso a ${m.nombre}?`}
            descripcion="Deja de ver el panel. Si atiende, sigue apareciendo para reservar hasta que lo quites de la lista de arriba."
            accion="Quitar acceso"
            alConfirmar={() => conAviso(http.DELETE('/barberias/{barberiaId}/miembros/{id}', ruta), 'Acceso quitado')}
            disparador={(abrir) => (
              <Boton variante="fantasma" tam="icono" aria-label={`Quitar acceso a ${nombreCompleto(m)}`} onClick={abrir}>
                <Trash2 />
              </Boton>
            )}
          />
        </>
      ) : (
        <Chip>{ROLES[m.rol].nombre}</Chip>
      )}
    </li>
  );
}
