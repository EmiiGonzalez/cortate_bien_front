import { useMutation } from '@tanstack/react-query';
import { BellRing } from 'lucide-react';
import { useState } from 'react';
import { activarPush, estadoPush } from '@/lib/push';
import { avisarError } from '@/lib/utiles';
import { Aviso } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

/** Se ofrece después de reservar, cuando el aviso ya tiene sentido; nunca al entrar. */
export function ActivarAvisos() {
  const [estado, setEstado] = useState(estadoPush);
  const activar = useMutation({ mutationFn: activarPush, onSuccess: setEstado, onError: avisarError });
  if (estado !== 'apagado') return null;
  return (
    <Aviso
      icono={BellRing}
      accion={
        <Boton tam="sm" cargando={activar.isPending} onClick={() => activar.mutate()}>
          Activar avisos
        </Boton>
      }
    >
      ¿Te avisamos acá si cambia algo y un rato antes del turno?
    </Aviso>
  );
}
