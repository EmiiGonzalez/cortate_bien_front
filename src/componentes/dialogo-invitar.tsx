import { useState } from 'react';
import { toast } from 'sonner';
import { api, invalidar } from '@/lib/api';
import { nombreCompleto } from '@/lib/formato';
import { ROLES, ROLES_ASIGNABLES } from '@/lib/roles';
import { avisarError } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Boton } from '@/ui/boton';
import { Campo, Entrada, Opciones, Selector } from '@/ui/campos';
import { Dialogo } from '@/ui/dialogo';

interface Props {
  alCerrar: () => void;
  /** Invitar a alguien que ya está cargado como barbero. */
  barberoId?: string;
  barberos: { id: string; nombre: string; apellido: string }[];
}

export function DialogoInvitar({ alCerrar, barberoId: fijo, barberos }: Props) {
  const { barberiaId, membresia } = useMembresia();
  const [email, setEmail] = useState('');
  const [rol, setRol] = useState<(typeof ROLES_ASIGNABLES)[number]>('BARBERO');
  const [barberoId, setBarberoId] = useState(fijo ?? '');
  const invitar = api.useMutation('post', '/barberias/{barberiaId}/invitaciones', {
    onSuccess: () => {
      toast.success(`Le mandamos la invitación a ${email}`);
      alCerrar();
      return invalidar('/barberias');
    },
    onError: avisarError,
  });
  const barbero = barberos.find((b) => b.id === fijo);
  return (
    <Dialogo
      abierto
      alCerrar={alCerrar}
      titulo={barbero ? `Darle acceso a ${barbero.nombre}` : 'Invitar al equipo'}
      descripcion="Le llega un correo con el enlace para sumarse. Si no tiene cuenta, la crea en el momento."
    >
      <form
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          invitar.mutate({
            params: { path: { barberiaId } },
            body: { email: email.trim(), rol, ...(rol === 'BARBERO' && barberoId && { barberoId }) },
          });
        }}
      >
        <Campo etiqueta="Email">
          <Entrada type="email" required autoFocus autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Campo>
        {!fijo && (
          <Opciones
            etiqueta="Rol"
            valor={rol}
            alCambiar={setRol}
            opciones={ROLES_ASIGNABLES.filter((r) => r !== 'ENCARGADO' || membresia?.rol === 'PROPIETARIO').map((r) => ({
              valor: r,
              texto: ROLES[r].nombre,
              detalle: ROLES[r].detalle,
            }))}
          />
        )}
        {!fijo && rol === 'BARBERO' && barberos.length > 0 && (
          <Campo etiqueta="¿Ya está cargado como barbero?" ayuda="Así no aparece dos veces para reservar.">
            <Selector value={barberoId} onChange={(e) => setBarberoId(e.target.value)}>
              <option value="">No, es alguien nuevo</option>
              {barberos.map((b) => (
                <option key={b.id} value={b.id}>
                  Sí, es {nombreCompleto(b)}
                </option>
              ))}
            </Selector>
          </Campo>
        )}
        <Boton type="submit" cargando={invitar.isPending}>
          Mandar invitación
        </Boton>
      </form>
    </Dialogo>
  );
}
