import { z } from 'zod';

const texto = (min: number, max: number, mensaje: string) =>
  z.string().trim().min(min, mensaje).max(max, `Hasta ${max} caracteres`);
const telefono = z
  .string()
  .trim()
  .regex(/^(\+?[\d\s()-]{6,20})?$/, 'El teléfono no es válido');
const dosDecimales = (n: number) => Number(n.toFixed(2)) === n;

/** Los mismos límites que valida la API. */
export const v = {
  texto,
  telefono,
  email: z.email('Escribí un email válido').trim(),
  password: z.string().min(8, 'Usá al menos 8 caracteres').max(72, 'Hasta 72 caracteres'),
  codigo: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'El código tiene 6 números'),
  precio: z
    .number('Escribí un número')
    .min(0, 'No puede ser negativo')
    .max(10_000_000, 'Es demasiado alto')
    .refine(dosDecimales, 'Hasta dos decimales'),
  entero: (min: number, max: number) =>
    z
      .number('Escribí un número')
      .int('Tiene que ser un número entero')
      .min(min, `Como mínimo ${min}`)
      .max(max, `Como máximo ${max}`),
};

/** `''` a `null`: así se borra un dato opcional. */
export const oNulo = (s: string | undefined | null) => s?.trim() || null;
