import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { EliminarCuenta } from '@/componentes/eliminar-cuenta';
import { SelectorCiudad } from '@/componentes/selector-ciudad';
import { FotoPersona } from '@/componentes/subir-imagen';
import { CONTACTO } from '@/lib/env';
import { api, http, invalidar } from '@/lib/api';
import { hoy, nombreCompleto } from '@/lib/formato';
import { activarPush, estadoPush, olvidarPush } from '@/lib/push';
import { useSesion, useYo } from '@/lib/sesion';
import { avisarError, useTitulo } from '@/lib/utiles';
import { oNulo, v } from '@/lib/validar';
import { ConConfirmacion } from '@/ui/dialogo';
import { Tarjeta, Titulo } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Campo, Entrada, Interruptor } from '@/ui/campos';

const esquema = z.object({
  nombre: v.texto(2, 50, 'Escribí tu nombre'),
  apellido: v.texto(2, 50, 'Escribí tu apellido'),
  telefono: v.telefono,
  fechaNacimiento: z.string(),
  ciudadId: z.number().optional(),
});

export default function Perfil() {
  useTitulo('Mi perfil');
  return (
    <div className="contenedor grid max-w-3xl gap-4 py-6 sm:py-8">
      <div className="-mb-2">
        <Titulo destacado="perfil">Mi</Titulo>
      </div>
      <Datos />
      <Avisos />
      <Seguridad />
      <Tarjeta className="grid justify-items-start gap-3">
        <h2 className="text-lg font-semibold">Eliminar cuenta</h2>
        <p className="text-suave">Se borran tus datos y se cancelan tus turnos próximos.</p>
        <EliminarCuenta />
      </Tarjeta>
      <nav
        aria-label="Ayuda"
        className="flex flex-wrap justify-center gap-x-5 gap-y-1 py-2 text-sm text-suave md:hidden [&_a]:py-2"
      >
        <Link to="/para-barberias">Tengo una barbería</Link>
        <Link to="/terminos">Términos</Link>
        <Link to="/privacidad">Privacidad</Link>
        <a href={`mailto:${CONTACTO}`}>Escribinos</a>
      </nav>
    </div>
  );
}

function Datos() {
  const yo = useYo();
  const f = useForm({
    resolver: zodResolver(esquema),
    values: {
      nombre: yo.nombre,
      apellido: yo.apellido,
      telefono: yo.telefono ?? '',
      fechaNacimiento: yo.fechaNacimiento ?? '',
      ciudadId: yo.ciudad?.id,
    },
    resetOptions: { keepDirtyValues: true },
  });
  const { errors, isDirty } = f.formState;
  const guardar = api.useMutation('patch', '/yo', {
    onSuccess: async (_, { body }) => {
      await invalidar('/yo');
      f.reset(f.getValues());
      toast.success('foto' in body ? 'Foto actualizada' : 'Datos guardados');
    },
    onError: avisarError,
  });
  return (
    <Tarjeta className="grid gap-5">
      <FotoPersona nombre={nombreCompleto(yo)} valor={yo.foto} alCambiar={(foto) => guardar.mutate({ body: { foto } })} />
      <form
        noValidate
        className="grid gap-4"
        onSubmit={(e) =>
          void f.handleSubmit(({ telefono, fechaNacimiento, ...d }) =>
            guardar.mutate({ body: { ...d, telefono: oNulo(telefono), fechaNacimiento: oNulo(fechaNacimiento) } }),
          )(e)
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo etiqueta="Nombre" error={errors.nombre?.message}>
            <Entrada autoComplete="given-name" {...f.register('nombre')} />
          </Campo>
          <Campo etiqueta="Apellido" error={errors.apellido?.message}>
            <Entrada autoComplete="family-name" {...f.register('apellido')} />
          </Campo>
          <Campo etiqueta="Teléfono" opcional error={errors.telefono?.message} ayuda="Lo ve sólo la barbería donde reservás.">
            <Entrada type="tel" autoComplete="tel" {...f.register('telefono')} />
          </Campo>
          <Campo etiqueta="Fecha de nacimiento" opcional>
            <Entrada type="date" max={hoy()} autoComplete="bday" {...f.register('fechaNacimiento')} />
          </Campo>
        </div>
        <SelectorCiudad
          inicial={yo.ciudad ? { pais: yo.ciudad.pais.id, provincia: yo.ciudad.provincia.id, ciudad: yo.ciudad.id } : undefined}
          alElegir={(id) => f.setValue('ciudadId', id, { shouldDirty: true })}
        />
        <Boton type="submit" className="justify-self-start" disabled={!isDirty} cargando={guardar.isPending}>
          Guardar cambios
        </Boton>
      </form>
    </Tarjeta>
  );
}

function Avisos() {
  const [estado, setEstado] = useState(estadoPush);
  const cambiar = useMutation({
    mutationFn: async (prender: boolean) => {
      if (prender) return activarPush();
      await olvidarPush();
      return estadoPush();
    },
    onSuccess: setEstado,
    onError: avisarError,
  });
  if (estado === 'no-disponible') return null;
  return (
    <Tarjeta>
      <Interruptor
        titulo="Avisos en este navegador"
        detalle={
          estado === 'bloqueado'
            ? 'Los bloqueaste. Podés permitirlos desde el candado de la barra de direcciones.'
            : 'Confirmaciones, cambios de horario y recordatorios.'
        }
        activo={estado === 'activo'}
        disabled={estado === 'bloqueado' || cambiar.isPending}
        alCambiar={(x) => cambiar.mutate(x)}
      />
    </Tarjeta>
  );
}

function Seguridad() {
  const yo = useYo();
  const { salir } = useSesion();
  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const cambiar = api.useMutation('post', '/yo/password', {
    onSuccess: async () => {
      if (yo.tienePassword) {
        toast.success('Contraseña cambiada. Ingresá con la nueva.');
        return salir();
      }
      setNueva('');
      toast.success('Ya podés entrar también con contraseña.');
      return invalidar('/yo');
    },
    onError: avisarError,
  });
  return (
    <Tarjeta className="grid gap-5">
      <h2 className="text-lg font-semibold">Seguridad</h2>
      <form
        className="grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          cambiar.mutate({ body: { nueva, ...(yo.tienePassword && { actual }) } });
        }}
      >
        <input type="email" autoComplete="username" value={yo.email} readOnly hidden />
        <div className="grid gap-4 sm:grid-cols-2">
          {yo.tienePassword && (
            <Campo etiqueta="Contraseña actual">
              <Entrada
                type="password"
                autoComplete="current-password"
                value={actual}
                onChange={(e) => setActual(e.target.value)}
              />
            </Campo>
          )}
          <Campo
            etiqueta={yo.tienePassword ? 'Contraseña nueva' : 'Creá una contraseña'}
            ayuda={yo.tienePassword ? 'Al cambiarla se cierran todas tus sesiones.' : '8 caracteres o más.'}
          >
            <Entrada
              type="password"
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              value={nueva}
              onChange={(e) => setNueva(e.target.value)}
            />
          </Campo>
        </div>
        <Boton
          type="submit"
          variante="sutil"
          className="justify-self-start"
          disabled={nueva.length < 8 || (yo.tienePassword && !actual)}
          cargando={cambiar.isPending}
        >
          {yo.tienePassword ? 'Cambiar contraseña' : 'Guardar contraseña'}
        </Boton>
      </form>
      <div className="flex flex-wrap gap-2 border-t pt-5">
        <Boton variante="borde" onClick={() => void salir()}>
          Cerrar sesión
        </Boton>
        <ConConfirmacion
          titulo="¿Cerramos la sesión en todos lados?"
          descripcion="Vas a tener que volver a ingresar en cada dispositivo, también en este."
          accion="Cerrar todas"
          alConfirmar={async () => {
            await http.POST('/auth/salir-de-todo').catch((e: unknown) => {
              avisarError(e);
              throw e;
            });
            await salir();
          }}
          disparador={(abrir) => (
            <Boton variante="fantasma" onClick={abrir}>
              Cerrarla en todos los dispositivos
            </Boton>
          )}
        />
      </div>
    </Tarjeta>
  );
}
