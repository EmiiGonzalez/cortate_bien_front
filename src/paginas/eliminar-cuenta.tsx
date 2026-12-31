import { Link } from 'react-router';
import { EliminarCuenta } from '@/componentes/eliminar-cuenta';
import { Legal } from '@/componentes/legal';
import { CONTACTO } from '@/lib/env';
import { useSesion } from '@/lib/sesion';
import { Boton } from '@/ui/boton';

/** Google Play exige una página pública para pedir la baja sin instalar la app. */
export default function PaginaEliminarCuenta() {
  const { yo } = useSesion();
  return (
    <Legal titulo="Eliminar mi cuenta" actualizado="31 de diciembre de 2026">
      <p>Podés eliminar tu cuenta de Cortate Bien desde acá o desde la app, en Perfil. Es inmediato.</p>
      <h2>Qué se borra</h2>
      <ul>
        <li>Nombre, email, teléfono, foto y demás datos personales.</li>
        <li>Favoritas, avisos, dispositivos y sesiones abiertas.</li>
        <li>Tus turnos próximos se cancelan y las barberías reciben el aviso.</li>
      </ul>
      <h2>Qué se conserva, sin tu nombre</h2>
      <p>El historial de turnos y pagos que las barberías necesitan para sus cuentas, y tus reseñas como anónimas.</p>
      <h2>Si tenés una barbería</h2>
      <p>Primero dala de baja desde Ajustes, así ningún cliente queda con un turno que nadie va a atender.</p>
      <div className="mt-8">
        {yo ? (
          <EliminarCuenta />
        ) : (
          <Boton asChild className="!text-white !no-underline">
            <Link to="/ingresar?volver=/eliminar-cuenta">Ingresar para eliminarla</Link>
          </Boton>
        )}
      </div>
      <p className="mt-6">
        ¿No podés entrar? Escribinos desde el email de tu cuenta a <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.
      </p>
    </Legal>
  );
}
