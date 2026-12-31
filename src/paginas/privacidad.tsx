import { Link } from 'react-router';
import { Legal } from '@/componentes/legal';
import { CONTACTO } from '@/lib/env';

export default function Privacidad() {
  return (
    <Legal titulo="Política de privacidad" actualizado="31 de diciembre de 2026">
      <p>
        Cortate Bien se compromete a proteger la privacidad de sus usuarios. Acá te contamos qué datos usamos, para qué y cómo
        pedirnos que los borremos.
      </p>
      <h2>Qué información recopilamos</h2>
      <ul>
        <li>Datos de tu cuenta: nombre, apellido, email y, si los cargás, teléfono, foto, fecha de nacimiento y ciudad.</li>
        <li>
          Datos de uso: los turnos que sacás, tus reseñas, tus barberías favoritas y los mensajes que mandás a las barberías.
        </li>
        <li>Ubicación: sólo si la compartís y sólo para mostrarte barberías cercanas. No la guardamos en tu cuenta.</li>
        <li>
          Datos técnicos: dirección IP, tipo de navegador o dispositivo e identificador para enviarte avisos, si los activás.
        </li>
      </ul>
      <h2>Para qué la usamos</h2>
      <p>Para gestionar tus turnos, avisarte de cambios, mostrarte barberías, prevenir abusos y mejorar el servicio.</p>
      <h2>Con quién la compartimos</h2>
      <ul>
        <li>Con la barbería donde reservás: tu nombre, foto, teléfono y el detalle del turno.</li>
        <li>Con Mercado Pago, si pagás una seña o un plan. No vemos ni guardamos los datos de tu tarjeta.</li>
        <li>
          Con proveedores que necesitamos para operar: alojamiento, correo, mapas y envío de notificaciones. La app para Android
          muestra anuncios de Google.
        </li>
        <li>Con autoridades, cuando la ley lo exige.</li>
      </ul>
      <h2>Cómo la protegemos</h2>
      <p>
        Las contraseñas se guardan cifradas de forma irreversible, las conexiones viajan cifradas y cada persona del equipo de una
        barbería ve sólo lo que necesita para su trabajo.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Podés ver y corregir tus datos desde tu perfil, y <Link to="/eliminar-cuenta">eliminar tu cuenta</Link> cuando quieras.
        También podés escribirnos a <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>.
      </p>
      <h2>Cambios en esta política</h2>
      <p>Si cambia algo importante, te avisamos antes de que empiece a regir.</p>
    </Legal>
  );
}
