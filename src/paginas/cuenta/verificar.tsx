import { useEffect, useState } from 'react';
import { Navigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { api, invalidar } from '@/lib/api';
import { useYo } from '@/lib/sesion';
import { avisarError, useTitulo } from '@/lib/utiles';
import { MarcoCuenta } from '@/marcos/marco-cuenta';
import { Boton } from '@/ui/boton';
import { Campo, Entrada } from '@/ui/campos';

const ESPERA_S = 60;

export default function Verificar() {
  useTitulo('Verificar email');
  const yo = useYo();
  const [params] = useSearchParams();
  const [codigo, setCodigo] = useState('');
  const [espera, setEspera] = useState(0);
  useEffect(() => {
    if (!espera) return;
    const id = setTimeout(() => setEspera((n) => n - 1), 1000);
    return () => clearTimeout(id);
  }, [espera]);
  const verificar = api.useMutation('post', '/auth/verificar-email', {
    onSuccess: () => {
      toast.success('Email verificado. Ya podés reservar.');
      return invalidar('/yo');
    },
    onError: avisarError,
  });
  const reenviar = api.useMutation('post', '/auth/reenviar-codigo', {
    onSuccess: () => {
      setEspera(ESPERA_S);
      toast.success('Te mandamos otro código');
    },
    onError: avisarError,
  });
  const volver = params.get('volver');
  if (yo.emailVerificado) return <Navigate to={volver && /^\/(?!\/)/.test(volver) ? volver : '/barberias'} replace />;
  return (
    <MarcoCuenta
      titulo="Verificá tu"
      destacado="email"
      detalle={`Mandamos un código de 6 números a ${yo.email}. Si no lo ves, mirá en correo no deseado.`}
    >
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          verificar.mutate({ body: { codigo } });
        }}
      >
        <Campo etiqueta="Código">
          <Entrada
            value={codigo}
            onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            placeholder="000000"
            className="h-16 text-center text-3xl font-semibold tracking-[0.35em] tabular-nums"
          />
        </Campo>
        <Boton type="submit" disabled={codigo.length < 6} cargando={verificar.isPending}>
          Verificar
        </Boton>
        <Boton variante="fantasma" disabled={espera > 0} cargando={reenviar.isPending} onClick={() => reenviar.mutate({})}>
          {espera ? `Podés pedir otro en ${espera} s` : 'Mandarme otro código'}
        </Boton>
      </form>
    </MarcoCuenta>
  );
}
