import { DateTime } from 'luxon';

const LOCALE = 'es-AR';
const ZONA = 'America/Argentina/Buenos_Aires';

const moneda = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
export const pesos = (n: number) => (n === 0 ? 'Gratis' : moneda.format(n));
export const monto = (n: number) => moneda.format(n);
export const numero = (n: number) => new Intl.NumberFormat(LOCALE).format(n);

/** Los horarios se muestran siempre en la hora de la barbería, no en la del navegador. */
export const enZona = (iso: string, zona = ZONA) => DateTime.fromISO(iso, { zone: zona, locale: LOCALE });
export const hora = (iso: string, zona?: string) => enZona(iso, zona).toFormat('HH:mm');
export const hoy = (zona = ZONA) => DateTime.now().setZone(zona).toISODate()!;
export const sumarDias = (fecha: string, n: number) => DateTime.fromISO(fecha).plus({ days: n }).toISODate()!;
const dia = (fecha: string) => DateTime.fromISO(fecha, { locale: LOCALE });

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Hoy", "Mañana" o "Vie 8 de enero". Recibe `yyyy-MM-dd`. */
export function diaRelativo(fecha: string, zona = ZONA): string {
  const base = hoy(zona);
  if (fecha === base) return 'Hoy';
  if (fecha === sumarDias(base, 1)) return 'Mañana';
  if (fecha === sumarDias(base, -1)) return 'Ayer';
  return mayuscula(dia(fecha).toFormat("ccc d 'de' LLLL").replace('.', ''));
}
export const fechaDe = (iso: string, zona = ZONA) => enZona(iso, zona).toISODate()!;
/** "Mañana · 15:30" */
export const cuando = (iso: string, zona?: string) => `${diaRelativo(fechaDe(iso, zona), zona)} · ${hora(iso, zona)}`;
export const fechaCorta = (iso: string) => DateTime.fromISO(iso, { locale: LOCALE }).toFormat('d/L/yyyy');
export const fechaLarga = (fecha: string) => mayuscula(dia(fecha).toFormat("cccc d 'de' LLLL"));
export const diaSemana = (fecha: string) => mayuscula(dia(fecha).toFormat('ccc').replace('.', ''));
export const diaMes = (fecha: string) => dia(fecha).toFormat('d');
export const mes = (fecha: string) => mayuscula(dia(fecha).toFormat('LLL').replace('.', ''));
/** "hace 5 minutos", "en 2 horas" */
export const relativo = (iso: string) => DateTime.fromISO(iso, { locale: LOCALE }).toRelative() ?? '';

/** Hora local de la barbería a instante UTC. */
export const instante = (fecha: string, hhmm: string, zona = ZONA) =>
  DateTime.fromISO(`${fecha}T${hhmm}`, { zone: zona }).toUTC().toISO()!;

export function duracion(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ') || '0 min';
}
export const distancia = (km: number) =>
  km < 1 ? `${Math.max(Math.round((km * 1000) / 50) * 50, 50)} m` : `${km.toFixed(1).replace('.', ',')} km`;
export const plural = (n: number, uno: string, varios = `${uno}s`) => `${numero(n)} ${n === 1 ? uno : varios}`;
export const nombreCompleto = (p: { nombre: string; apellido?: string | null }) =>
  [p.nombre, p.apellido].filter(Boolean).join(' ');

export const DIAS = ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'] as const;
export type Dia = (typeof DIAS)[number];
export const NOMBRE_DIA: Record<Dia, string> = {
  LUNES: 'Lunes',
  MARTES: 'Martes',
  MIERCOLES: 'Miércoles',
  JUEVES: 'Jueves',
  VIERNES: 'Viernes',
  SABADO: 'Sábado',
  DOMINGO: 'Domingo',
};
export const diaDeHoy = (zona = ZONA): Dia => DIAS[DateTime.now().setZone(zona).weekday - 1]!;
