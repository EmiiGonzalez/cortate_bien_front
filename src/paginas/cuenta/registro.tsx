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

const esquema = z.object({
  nombre: v.texto(2, 50, 'Escribí tu nombre'),
  apellido: v.texto(2, 50, 'Escribí tu apellido'),
  email: v.email,
  telefono: v.telefono,
  password: v.password,
});

export default function Registro() {
  useTitulo('Crear cuenta');
  const { entrar } = useSesion();
  const { search } = useLocation();
  const f = useForm({
    resolver: zodResolver(esquema),
    defaultValues: { nombre: '', apellido: '', email: '', telefono: '', password: '' },
  });
  const { errors } = f.formState;
  const alta = api.useMutation('post', '/auth/registro', {
    onSuccess: (s) => entrar(s.accessToken),
    onError: (e: unknown) => f.setError('root', { message: (e as Error).message }),
  });
  return (
    <MarcoCuenta
      titulo="Creá tu"
      destacado="cuenta"
      detalle="Sirve para sacar turnos y para manejar tu barbería."
      pie={
        <>
          ¿Ya tenés cuenta? <Link to={`/ingresar${search}`}>Ingresá</Link>
        </>
      }
    >
      <form
        noValidate
        className="grid gap-4"
        onSubmit={(e) =>
          void f.handleSubmit(({ telefono, ...d }) => alta.mutate({ body: { ...d, ...(telefono && { telefono }) } }))(e)
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre" error={errors.nombre?.message}>
            <Entrada autoComplete="given-name" {...f.register('nombre')} />
          </Campo>
          <Campo etiqueta="Apellido" error={errors.apellido?.message}>
            <Entrada autoComplete="family-name" {...f.register('apellido')} />
          </Campo>
        </div>
        <Campo etiqueta="Email" error={errors.email?.message} ayuda="Te mandamos un código para verificarlo.">
          <Entrada type="email" autoComplete="email" inputMode="email" {...f.register('email')} />
        </Campo>
        <Campo etiqueta="Teléfono" opcional error={errors.telefono?.message} ayuda="Lo ve sólo la barbería donde reservás.">
          <Entrada type="tel" autoComplete="tel" {...f.register('telefono')} />
        </Campo>
        <Campo etiqueta="Contraseña" error={errors.password?.message} ayuda="8 caracteres o más.">
          <Entrada type="password" autoComplete="new-password" {...f.register('password')} />
        </Campo>
        {errors.root && (
          <p role="alert" className="rounded-2xl bg-rojo/12 px-4 py-3 text-[15px]">
            {errors.root.message}
          </p>
        )}
        <Boton type="submit" cargando={alta.isPending}>
          Crear cuenta
        </Boton>
        <p className="text-sm text-tenue">
          Al crearla aceptás los{' '}
          <Link to="/terminos" className="underline">
            términos
          </Link>{' '}
          y la{' '}
          <Link to="/privacidad" className="underline">
            política de privacidad
          </Link>
          .
        </p>
      </form>
      <BotonGoogle />
    </MarcoCuenta>
  );
}
