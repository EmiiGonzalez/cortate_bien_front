import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { avisarError, useTitulo } from '@/lib/utiles';
import { MarcoCuenta } from '@/marcos/marco-cuenta';
import { Boton } from '@/ui/boton';
import { Campo, Entrada } from '@/ui/campos';

export default function Recuperar() {
  useTitulo('Recuperar contraseña');
  const navegar = useNavigate();
  const [email, setEmail] = useState('');
  const [codigo, setCodigo] = useState('');
  const [password, setPassword] = useState('');
  const pedir = api.useMutation('post', '/auth/recuperar', { onError: avisarError });
  const cambiar = api.useMutation('post', '/auth/restablecer', {
    onSuccess: () => {
      toast.success('Contraseña cambiada. Ya podés ingresar.');
      void navegar('/ingresar');
    },
    onError: avisarError,
  });
  const pie = <Link to="/ingresar">Volver a ingresar</Link>;
  if (!pedir.isSuccess)
    return (
      <MarcoCuenta titulo="Recuperá tu" destacado="contraseña" detalle="Te mandamos un código para elegir una nueva." pie={pie}>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            pedir.mutate({ body: { email } });
          }}
        >
          <Campo etiqueta="Email">
            <Entrada type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Campo>
          <Boton type="submit" cargando={pedir.isPending}>
            Mandarme el código
          </Boton>
        </form>
      </MarcoCuenta>
    );
  return (
    <MarcoCuenta
      titulo="Elegí una"
      destacado="nueva"
      detalle={`Si ${email} tiene una cuenta, ya le llegó un código de 6 números.`}
      pie={pie}
    >
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          cambiar.mutate({ body: { email, codigo, password } });
        }}
      >
        <Campo etiqueta="Código">
          <Entrada
            value={codigo}
            required
            inputMode="numeric"
            autoComplete="one-time-code"
            onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className="text-center text-2xl font-semibold tracking-[0.3em]"
          />
        </Campo>
        <Campo etiqueta="Contraseña nueva" ayuda="8 caracteres o más.">
          <Entrada
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Campo>
        <Boton type="submit" disabled={codigo.length < 6 || password.length < 8} cargando={cambiar.isPending}>
          Cambiar contraseña
        </Boton>
        <Boton variante="fantasma" onClick={() => pedir.reset()}>
          Usar otro email
        </Boton>
      </form>
    </MarcoCuenta>
  );
}
