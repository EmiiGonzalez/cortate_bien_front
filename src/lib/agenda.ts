import { enZona } from './formato';

export const aMinutos = (hhmm: string) => {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
export const aHora = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

/** Minutos desde las 00:00 de `fecha`, recortados a ese día. */
export function minutoDelDia(iso: string, fecha: string, zona: string): number {
  const d = enZona(iso, zona);
  const propia = d.toISODate()!;
  if (propia < fecha) return 0;
  if (propia > fecha) return 24 * 60;
  return d.hour * 60 + d.minute;
}

export interface Bloque {
  desde: number;
  hasta: number;
}

/** Reparte en carriles lo que se superpone, para que nada quede tapado. */
export function carriles<T extends Bloque>(bloques: T[]): (T & { carril: number; de: number })[] {
  const orden = bloques.toSorted((a, b) => a.desde - b.desde || b.hasta - a.hasta);
  const salida: (T & { carril: number; de: number })[] = [];
  let grupo: (T & { carril: number; de: number })[] = [];
  let fin = -1;
  const cerrar = () => {
    const de = Math.max(0, ...grupo.map((g) => g.carril + 1));
    grupo.forEach((g) => (g.de = de));
    salida.push(...grupo);
    grupo = [];
  };
  for (const b of orden) {
    if (b.desde >= fin) cerrar();
    const ocupados = new Set(grupo.filter((g) => g.hasta > b.desde).map((g) => g.carril));
    let carril = 0;
    while (ocupados.has(carril)) carril++;
    grupo.push({ ...b, carril, de: 1 });
    fin = Math.max(fin, b.hasta);
  }
  cerrar();
  return salida;
}

/** Primera y última hora a dibujar: el horario del local, estirado si hay algo afuera. */
export function rangoVisible(horarios: { horaApertura: string; horaCierre: string }[], bloques: Bloque[]): Bloque {
  const desde = Math.min(...horarios.map((h) => aMinutos(h.horaApertura)), ...bloques.map((b) => b.desde));
  const hasta = Math.max(...horarios.map((h) => aMinutos(h.horaCierre)), ...bloques.map((b) => b.hasta));
  if (!Number.isFinite(desde)) return { desde: 9 * 60, hasta: 20 * 60 };
  return { desde: Math.floor(desde / 60) * 60, hasta: Math.ceil(hasta / 60) * 60 };
}
