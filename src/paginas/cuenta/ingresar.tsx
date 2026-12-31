import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router';
import { z } from 'zod';
import { BotonGoogle } from '@/componentes/google';
import { api } from '@/lib/api';
import { useSesion } from '@/lib/sesion';
import { useTitulo } from '@/lib/utiles';
import { v } from '@/lib/validar';
import { MarcoCuenta } from '@/marcos/marco-cuenta';
import { Boton } from '@/ui/boton';
import { Campo, Entrada } from '@/ui/campos';

const esquema = z.object({ email: v.email, password: z.string().min(1, 'Escribí tu contraseña') });

export default function Ingresar() {
  useTitulo('Ingresar');
  const { entrar } = useSesion();
  const { search } = useLocation();
  const f = useForm({ resolver: zodResolver(esquema), defaultValues: { email: '', password: '' } });
  const { errors } = f.formState;
  const login = api.useMutation('post', '/auth/login', {
    onSuccess: (s) => entrar(s.accessToken),
    onError: (e: unknown) => f.setError('root', { message: (e as Error).message }),
  });
  return (
    <MarcoCuenta
      titulo="Qué bueno"
      destacado="verte"
      detalle={search.includes('volver') ? 'Ingresá y seguís donde estabas.' : undefined}
      pie={
        <>
          ¿Primera vez? <Link to={`/registro${search}`}>Creá tu cuenta</Link>
        </>
      }
    >
      <form noValidate className="grid gap-4" onSubmit={(e) => void f.handleSubmit((body) => login.mutate({ body }))(e)}>
        <Campo etiqueta="Email" error={errors.email?.message}>
          <Entrada type="email" autoComplete="email" inputMode="email" {...f.register('email')} />
        </Campo>
        <Campo etiqueta="Contraseña" error={errors.password?.message}>
          <Entrada type="password" autoComplete="current-password" {...f.register('password')} />
        </Campo>
        <Link to="/recuperar" className="w-fit text-sm font-medium text-celeste hover:underline">
          Me olvidé la contraseña
        </Link>
        {errors.root && (
          <p role="alert" className="rounded-2xl bg-rojo/12 px-4 py-3 text-[15px]">
            {errors.root.message}
          </p>
        )}
        <Boton type="submit" cargando={login.isPending}>
          Ingresar
        </Boton>
      </form>
      <BotonGoogle />
    </MarcoCuenta>
  );
}
