import { CalendarPlus, CircleAlert, Coffee, PartyPopper } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { AccionesTurno } from '@/componentes/acciones-turno';
import { TarjetaTurno } from '@/componentes/tarjeta-turno';
import { DialogoNuevoTurno } from '@/componentes/dialogo-nuevo-turno';
import { api } from '@/lib/api';
import { fechaLarga, hoy, monto, plural } from '@/lib/formato';
import { useYo } from '@/lib/sesion';
import type { Turno } from '@/lib/turnos';
import { useAhora, useTitulo } from '@/lib/utiles';
import { useMembresia } from '@/marcos/guardas';
import { Aviso, Consulta, Esqueleto, Titulo, Vacio } from '@/ui/basicos';
import { Boton } from '@/ui/boton';

export default function Hoy() {
  useTitulo('Hoy');
  const yo = useYo();
  const { barberiaId, puede } = useMembresia();
  const [nuevo, setNuevo] = useState(false);
  const ahora = useAhora();
  const { data: ficha } = api.useQuery('get', '/barberias/{barberiaId}', { params: { path: { barberiaId } } });
  const zona = ficha?.zonaHoraria;
  const fecha = hoy(zona);
  const turnos = api.useQuery('get', '/barberias/{barberiaId}/turnos', {
    params: { path: { barberiaId }, query: { desde: fecha, hasta: fecha } },
  });
  const pendientes = api.useQuery('get', '/barberias/{barberiaId}/turnos/pendientes', { params: { path: { barberiaId } } });
  const tarjeta = (t: Turno) => (
    <li key={t.id}>
      <TarjetaTurno
        turno={t}
        a={`?turno=${t.id}`}
        vista="barberia"
        pie={t.acciones.length > 0 && <AccionesTurno turno={t} barberiaId={barberiaId} />}
      />
    </li>
  );
  return (
    <>
      <Titulo
        destacado={yo.nombre}
        detalle={fechaLarga(fecha)}
        acciones={
          puede('turnos.gestionar.todos', 'turnos.gestionar.propios') && (
            <Boton onClick={() => setNuevo(true)}>
              <CalendarPlus /> Nuevo turno
            </Boton>
          )
        }
      >
        Hola,
      </Titulo>
      {puede('barberia.editar') && <Pendientes />}

      {(pendientes.data?.length ?? 0) > 0 && (
        <section aria-labelledby="pedidos" className="mb-10">
          <h2 id="pedidos" className="mb-3 text-xl font-semibold">
            Esperan tu respuesta <span className="text-celeste">{pendientes.data!.length}</span>
          </h2>
          <ul className="grid gap-4 xl:grid-cols-2">{pendientes.data!.map(tarjeta)}</ul>
        </section>
      )}

      <Consulta de={turnos} esqueleto={<Esqueleto className="h-64" />}>
        {(lista) => {
          const vigentes = lista.filter((t) => t.estado !== 'CANCELADO' && t.estado !== 'VENCIDO');
          const quedan = vigentes.filter((t) => t.estado !== 'COMPLETADO' && t.estado !== 'AUSENTE');
          const cerrar = quedan.filter((t) => t.estado === 'CONFIRMADO' && Date.parse(t.fin) < ahora);
          // Los que esperan respuesta ya están arriba.
          const siguen = quedan.filter((t) => !cerrar.includes(t) && !pendientes.data?.some((p) => p.id === t.id));
          const hechos = vigentes.filter((t) => t.estado === 'COMPLETADO');
          if (!vigentes.length)
            return (
              <Vacio
                icono={Coffee}
                titulo="Hoy no hay turnos"
                accion={
                  <Boton variante="borde" asChild>
                    <Link to="agenda">Ver la agenda</Link>
                  </Boton>
                }
              >
                Buen momento para un mate. Los turnos nuevos aparecen acá solos.
              </Vacio>
            );
          return (
            <>
              <p className="mb-5 text-suave">
                {plural(vigentes.length, 'turno')} hoy
                {hechos.length > 0 && ` · ${plural(hechos.length, 'completado')}`}
                {puede('metricas.ver') && hechos.length > 0 && ` · ${monto(hechos.reduce((n, t) => n + t.precio, 0))}`}
              </p>
              {cerrar.length > 0 && (
                <section aria-labelledby="cerrar" className="mb-10">
                  <h2 id="cerrar" className="mb-3 text-xl font-semibold">
                    ¿Vinieron?
                  </h2>
                  <ul className="grid gap-4 xl:grid-cols-2">{cerrar.map(tarjeta)}</ul>
                </section>
              )}
              <section aria-labelledby="siguen">
                <h2 id="siguen" className="mb-3 text-xl font-semibold">
                  Lo que sigue
                </h2>
                {siguen.length ? (
                  <ul className="grid gap-4 xl:grid-cols-2">{siguen.map(tarjeta)}</ul>
                ) : (
                  <Vacio
                    icono={PartyPopper}
                    titulo={pendientes.data?.length ? 'Sin turnos confirmados para hoy' : 'No queda nadie por hoy'}
                  >
                    {pendientes.data?.length ? 'Respondé los pedidos de arriba.' : 'A bajar la persiana.'}
                  </Vacio>
                )}
              </section>
            </>
          );
        }}
      </Consulta>
      {nuevo && <DialogoNuevoTurno alCerrar={() => setNuevo(false)} fecha={fecha} />}
    </>
  );
}

const FALTA = {
  SERVICIOS: { texto: 'cargar al menos un servicio', a: 'servicios' },
  BARBEROS: { texto: 'sumar a quien atiende', a: 'equipo' },
  HORARIOS: { texto: 'definir los horarios', a: 'ajustes?ver=horarios' },
};

/** Lo que falta para que la barbería reciba reservas. */
function Pendientes() {
  const { barberiaId } = useMembresia();
  const { data: b } = api.useQuery('get', '/barberias/{barberiaId}/ajustes', { params: { path: { barberiaId } } });
  if (!b) return null;
  const estado = {
    PENDIENTE: 'Estamos revisando tu barbería. Te avisamos cuando esté publicada, suele tardar menos de un día.',
    RECHAZADO: `No pudimos publicar tu barbería${b.motivoEstado ? `: ${b.motivoEstado}` : ''}. Corregila y la volvemos a revisar.`,
    BANEO: `Tu barbería está suspendida${b.motivoEstado ? `: ${b.motivoEstado}` : ''}. Escribinos para resolverlo.`,
    INACTIVO: 'Tu barbería está oculta: nadie puede encontrarla ni reservar.',
    ACTIVO: null,
    BORRADO: null,
  }[b.estado];
  const faltan = b.pendientes.map((p) => FALTA[p]);
  if (!estado && !faltan.length) return null;
  return (
    <div className="mb-8 grid gap-3">
      {estado && (
        <Aviso
          tono="ambar"
          icono={CircleAlert}
          accion={
            (b.estado === 'INACTIVO' || b.estado === 'RECHAZADO') && (
              <Boton tam="sm" variante="borde" asChild>
                <Link to="ajustes">Ir a ajustes</Link>
              </Boton>
            )
          }
        >
          {estado}
        </Aviso>
      )}
      {faltan.length > 0 && (
        <Aviso icono={CircleAlert}>
          Para recibir reservas te falta:{' '}
          {faltan.map((x, i) => (
            <span key={x.a}>
              {i > 0 && ', '}
              <Link to={x.a} className="font-medium underline">
                {x.texto}
              </Link>
            </span>
          ))}
          .
        </Aviso>
      )}
    </div>
  );
}
