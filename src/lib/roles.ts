import type { Membresia } from './sesion';

type Rol = Membresia['rol'];

export const ROLES: Record<Rol, { nombre: string; detalle: string }> = {
  PROPIETARIO: { nombre: 'Dueño', detalle: 'Tiene acceso a todo.' },
  ENCARGADO: {
    nombre: 'Encargado',
    detalle: 'Maneja agenda, equipo, servicios y números. No configura los cobros ni da de baja la barbería.',
  },
  RECEPCION: { nombre: 'Recepción', detalle: 'Maneja la agenda de todos, asigna barberos y responde mensajes.' },
  BARBERO: { nombre: 'Barbero', detalle: 'Ve y gestiona sólo sus turnos.' },
};
/** Los que se pueden asignar. */
export const ROLES_ASIGNABLES = ['BARBERO', 'RECEPCION', 'ENCARGADO'] as const;
