import { useMutation } from '@tanstack/react-query';
import { Heart } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';
import { http, invalidar } from '@/lib/api';
import { useSesion } from '@/lib/sesion';
import { avisarError, cn } from '@/lib/utiles';
import { volverA } from '@/marcos/guardas';
import { Boton } from '@/ui/boton';

export function Favorita({ id, activa, className }: { id: string; activa: boolean; className?: string }) {
  const { yo } = useSesion();
  const navegar = useNavigate();
  const lugar = useLocation();
  const { mutate, isPending, variables } = useMutation({
    mutationFn: (poner: boolean) => {
      const p = { params: { path: { barberiaId: id } } };
      return poner ? http.PUT('/barberias/{barberiaId}/favorita', p) : http.DELETE('/barberias/{barberiaId}/favorita', p);
    },
    onSuccess: () => invalidar('/barberias'),
    onError: avisarError,
  });
  const prendida = isPending ? variables : activa;
  return (
    <Boton
      variante="fantasma"
      tam="icono"
      className={cn('bg-fondo/70 backdrop-blur', className)}
      aria-pressed={prendida}
      aria-label={prendida ? 'Quitar de favoritas' : 'Guardar en favoritas'}
      onClick={() => (yo ? mutate(!activa) : void navegar(volverA(lugar)))}
    >
      <Heart className={cn(prendida && 'fill-rojo text-rojo')} />
    </Boton>
  );
}
