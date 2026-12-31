import { Legal } from '@/componentes/legal';
import { CONTACTO } from '@/lib/env';

export default function Terminos() {
  return (
    <Legal titulo="Términos y condiciones" actualizado="31 de diciembre de 2026">
      <p>Al usar Cortate Bien aceptás estas condiciones.</p>
      <h2>Uso del servicio</h2>
      <p>
        Cortate Bien conecta a personas con barberías para gestionar turnos. El servicio de barbería lo presta cada barbería, que
        es responsable de su atención, sus precios y sus horarios. No uses la plataforma para actividades ilegales o no
        autorizadas.
      </p>
      <h2>Tu cuenta</h2>
      <p>Cuidá el acceso a tu cuenta y mantené tus datos al día. Lo que se haga desde ella queda a tu nombre.</p>
      <h2>Turnos, señas y cancelaciones</h2>
      <ul>
        <li>
          Cada barbería define si pide seña y hasta cuándo se puede cambiar o cancelar un turno sin costo. Lo ves antes de
          confirmar.
        </li>
        <li>Si cancelás a tiempo, o si cancela la barbería, la seña se devuelve por Mercado Pago.</li>
        <li>Si cancelás fuera de ese plazo o no asistís, la seña queda para la barbería.</li>
        <li>La seña se paga directamente a la cuenta de Mercado Pago de la barbería o del barbero.</li>
      </ul>
      <h2>Planes para barberías</h2>
      <p>
        Los planes pagos duran la cantidad de días indicada y no se renuevan solos. Al vencer, la cuenta pasa al plan gratuito sin
        perder información.
      </p>
      <h2>Reseñas y contenido</h2>
      <p>
        Las reseñas las escriben quienes completaron un turno. Podemos ocultar contenido ofensivo, falso o que infrinja derechos
        de otros.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>La marca y el contenido de Cortate Bien no se pueden copiar, modificar ni distribuir sin permiso.</p>
      <h2>Responsabilidad</h2>
      <p>
        Cortate Bien no responde por daños indirectos derivados del uso de la plataforma ni por los servicios que prestan las
        barberías, con los límites que fija la ley.
      </p>
      <h2>Suspensión</h2>
      <p>Podemos suspender cuentas que incumplan estas condiciones.</p>
      <h2>Cambios y contacto</h2>
      <p>
        Si cambia algo importante, te avisamos. Ante cualquier duda, escribinos a <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.
      </p>
    </Legal>
  );
}
