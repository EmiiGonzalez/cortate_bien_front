import type { Esquemas } from './api';

export type Turno = Esquemas['TurnoVista'];
export type TurnoDetalle = Esquemas['TurnoDetalle'];
type EstadoTurno = Turno['estado'];
export type Accion = Turno['acciones'][number];
export type Tono = 'azul' | 'verde' | 'ambar' | 'rojo' | 'gris';

/** Única tabla de estados: texto y color en toda la web. */
export const ESTADOS: Record<EstadoTurno, { texto: string; tono: Tono }> = {
  PENDIENTE_PAGO: { texto: 'Falta la seña', tono: 'ambar' },
  PENDIENTE: { texto: 'Esperando confirmación', tono: 'ambar' },
  CONFIRMADO: { texto: 'Confirmado', tono: 'verde' },
  COMPLETADO: { texto: 'Completado', tono: 'azul' },
  CANCELADO: { texto: 'Cancelado', tono: 'rojo' },
  AUSENTE: { texto: 'No asistió', tono: 'rojo' },
  VENCIDO: { texto: 'Venció', tono: 'gris' },
};

export const PAGOS: Record<NonNullable<Turno['pago']>['estado'], { texto: string; tono: Tono }> = {
  PENDIENTE: { texto: 'Sin pagar', tono: 'ambar' },
  APROBADO: { texto: 'Pagada', tono: 'verde' },
  RECHAZADO: { texto: 'Pago rechazado', tono: 'rojo' },
  REEMBOLSO_PENDIENTE: { texto: 'Devolución en camino', tono: 'ambar' },
  REEMBOLSADO: { texto: 'Devuelta', tono: 'gris' },
  CONTRACARGO: { texto: 'En disputa', tono: 'rojo' },
};

export const EVENTOS: Record<string, string> = {
  CREADO: 'Turno pedido',
  PAGADO: 'Seña pagada',
  CONFIRMADO: 'Turno confirmado',
  CANCELADO: 'Turno cancelado',
  COMPLETADO: 'Turno completado',
  AUSENTE: 'No asistió',
  VENCIDO: 'El pedido venció',
  REPROGRAMADO: 'Cambio de horario',
  PROPUESTA_CREADA: 'Propuesta de otro horario',
  PROPUESTA_ACEPTADA: 'Propuesta aceptada',
  PROPUESTA_RECHAZADA: 'Propuesta rechazada',
  PROPUESTA_VENCIDA: 'La propuesta venció',
  BARBERO_ASIGNADO: 'Cambio de barbero',
};

/** Un barbero sin servicios marcados los hace todos. */
export const hace = (b: { servicioIds: string[] }, servicioIds: (string | null)[]) =>
  !b.servicioIds.length || servicioIds.every((id) => !id || b.servicioIds.includes(id));

export const serviciosDe = (t: Pick<Turno, 'servicios'>) => t.servicios.map((s) => s.nombre).join(' + ');
