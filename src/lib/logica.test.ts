import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { problemaDe } from '@/componentes/editor-horarios';
import { carriles, minutoDelDia, rangoVisible } from './agenda';
import { aCalendario } from './calendario';
import { cuando, diaRelativo, distancia, duracion, instante, pesos } from './formato';
import { hace } from './turnos';
import { oNulo, v } from './validar';

describe('formato', () => {
  beforeEach(() => vi.useFakeTimers({ now: new Date('2026-05-10T02:30:00Z') }));
  afterEach(() => vi.useRealTimers());

  it('usa el día de la barbería, no el de UTC', () => {
    // 23:30 del 9 en Buenos Aires.
    expect(diaRelativo('2026-05-09')).toBe('Hoy');
    expect(cuando('2026-05-10T18:00:00Z')).toBe('Mañana · 15:00');
    expect(diaRelativo('2026-05-13')).toBe('Mié 13 de mayo');
  });
  it('pasa la hora del local a un instante', () => expect(instante('2026-05-10', '15:30')).toBe('2026-05-10T18:30:00.000Z'));
  it('escribe plata, duración y distancia', () => {
    expect(pesos(0)).toBe('Gratis');
    expect(pesos(12500).replace(/\s/g, ' ')).toBe('$ 12.500');
    expect([duracion(45), duracion(60), duracion(95)]).toEqual(['45 min', '1 h', '1 h 35 min']);
    expect([distancia(0.01), distancia(0.42), distancia(3.27)]).toEqual(['50 m', '400 m', '3,3 km']);
  });
});

describe('agenda', () => {
  it('reparte en carriles sólo lo que se superpone', () => {
    const r = carriles([
      { desde: 600, hasta: 660 },
      { desde: 630, hasta: 690 },
      { desde: 660, hasta: 700 },
      { desde: 720, hasta: 750 },
    ]);
    expect(r.map((x) => [x.desde, x.carril, x.de])).toEqual([
      [600, 0, 2],
      [630, 1, 2],
      [660, 0, 2],
      [720, 0, 1],
    ]);
  });
  it('recorta al día lo que viene de antes o sigue después', () => {
    const zona = 'America/Argentina/Buenos_Aires';
    expect(minutoDelDia('2026-05-09T13:00:00Z', '2026-05-10', zona)).toBe(0);
    expect(minutoDelDia('2026-05-10T13:15:00Z', '2026-05-10', zona)).toBe(615);
    expect(minutoDelDia('2026-05-12T13:00:00Z', '2026-05-10', zona)).toBe(1440);
  });
  it('estira el rango si hay un turno fuera del horario', () => {
    expect(rangoVisible([{ horaApertura: '09:30', horaCierre: '18:00' }], [{ desde: 1090, hasta: 1130 }])).toEqual({
      desde: 540,
      hasta: 1140,
    });
    expect(rangoVisible([], [])).toEqual({ desde: 540, hasta: 1200 });
  });
});

describe('reglas de la barbería', () => {
  it('un barbero sin servicios marcados los hace todos', () => {
    expect(hace({ servicioIds: [] }, ['a', 'b'])).toBe(true);
    expect(hace({ servicioIds: ['a'] }, ['a', 'b'])).toBe(false);
    expect(hace({ servicioIds: ['a'] }, ['a', null])).toBe(true);
  });
  it('la pausa va dentro del horario', () => {
    const h = { dia: 'LUNES', horaApertura: '09:00', horaCierre: '18:00', pausaInicio: null, pausaFin: null } as const;
    expect(problemaDe(h)).toBeNull();
    expect(problemaDe({ ...h, horaCierre: '08:00' })).toMatch(/cierre/);
    expect(problemaDe({ ...h, pausaInicio: '13:00', pausaFin: '14:00' })).toBeNull();
    expect(problemaDe({ ...h, pausaInicio: '17:30', pausaFin: '18:30' })).toMatch(/pausa/);
  });
});

describe('validar', () => {
  it('acepta lo mismo que la API', () => {
    expect(v.telefono.safeParse('+54 11 5555-0200').success).toBe(true);
    expect(v.telefono.safeParse('').success).toBe(true);
    expect(v.telefono.safeParse('abc').success).toBe(false);
    expect(v.precio.safeParse(1200.5).success).toBe(true);
    expect(v.precio.safeParse(1200.555).success).toBe(false);
    expect(v.precio.safeParse(NaN).success).toBe(false);
    expect(v.codigo.safeParse('12345').success).toBe(false);
  });
  it('borra con null', () => expect([oNulo('  '), oNulo(' x ')]).toEqual([null, 'x']));
});

it('el calendario va en UTC y escapa las comas', () => {
  const ics = aCalendario({
    id: '1',
    titulo: 'Corte, barba',
    lugar: 'Gorriti 4800, Palermo',
    inicio: '2026-05-10T18:00:00.000Z',
    fin: '2026-05-10T19:00:00.000Z',
  });
  expect(ics).toContain('DTSTART:20260510T180000Z');
  expect(ics).toContain('SUMMARY:Corte\\, barba');
});
