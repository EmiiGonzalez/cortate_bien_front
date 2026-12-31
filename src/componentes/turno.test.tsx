import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { consultas } from '@/lib/api';
import type { Turno } from '@/lib/turnos';
import { AccionesTurno } from './acciones-turno';
import { TarjetaTurno } from './tarjeta-turno';

const turno = (c: Partial<Turno> = {}): Turno => ({
  id: 't1',
  acciones: ['REPROGRAMAR', 'CANCELAR'],
  barberia: {
    id: 'b1',
    nombre: 'La Navaja',
    direccion: 'Corrientes 3200',
    imagenPerfil: null,
    telefono: null,
    latitud: -34.6,
    longitud: -58.4,
    zonaHoraria: 'America/Argentina/Buenos_Aires',
  } as Turno['barberia'],
  barbero: { id: 'p1', nombre: 'Nico', apellido: 'Sosa', foto: null } as Turno['barbero'],
  barberoElegido: true,
  cambiosHasta: '2030-05-10T14:00:00.000Z',
  canceladoPor: null,
  cliente: { id: 'c1', nombre: 'Tomás Vega', foto: null, telefono: null } as unknown as Turno['cliente'],
  duracionMin: 60,
  estado: 'CONFIRMADO',
  fin: '2030-05-10T19:00:00.000Z',
  inicio: '2030-05-10T18:00:00.000Z',
  motivoCancelacion: null,
  notas: null,
  origen: 'CLIENTE',
  pago: null,
  precio: 18000,
  propuesta: null,
  sena: 0,
  servicios: [{ servicioId: 's1', nombre: 'Corte + barba', precio: 18000, duracionMin: 60 }] as Turno['servicios'],
  venceEn: null,
  ...c,
});
const pagado = { estado: 'APROBADO', monto: 5000 } as unknown as Turno['pago'];
const mostrar = (x: ReactNode) =>
  render(
    <QueryClientProvider client={consultas}>
      <MemoryRouter>{x}</MemoryRouter>
    </QueryClientProvider>,
  );

const pedidos: { ruta: string; cuerpo: unknown }[] = [];
beforeEach(() => {
  pedidos.length = 0;
  vi.stubGlobal('fetch', async (r: Request) => {
    pedidos.push({ ruta: new URL(r.url).pathname, cuerpo: r.method === 'POST' ? await r.json().catch(() => null) : null });
    return new Response(JSON.stringify(turno()), { status: 200, headers: { 'Content-Type': 'application/json' } });
  });
});

describe('acciones', () => {
  it('muestra sólo lo que la API permite', () => {
    mostrar(
      <AccionesTurno turno={turno({ acciones: ['CONFIRMAR', 'PROPONER', 'CANCELAR'], estado: 'PENDIENTE' })} barberiaId="b1" />,
    );
    expect(screen.getAllByRole('button').map((b) => b.textContent.trim())).toEqual([
      'Confirmar',
      'Proponer otro horario',
      'Rechazar',
    ]);
  });

  it('confirma por la ruta de la barbería', async () => {
    mostrar(<AccionesTurno turno={turno({ acciones: ['CONFIRMAR'] })} barberiaId="b1" />);
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar' }));
    await waitFor(() => expect(pedidos[0]?.ruta).toBe('/api/v2/barberias/b1/turnos/t1/confirmar'));
  });

  it('antes de cancelar dice qué pasa con la seña', async () => {
    mostrar(<AccionesTurno turno={turno({ pago: pagado, cambiosHasta: '2020-01-01T00:00:00.000Z' })} />);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(await screen.findByText(/la seña queda para la barbería/)).toBeInTheDocument();
  });

  it('si cancela a tiempo, vuelve completa', async () => {
    mostrar(<AccionesTurno turno={turno({ pago: pagado })} />);
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(await screen.findByText('Te devolvemos la seña completa.')).toBeInTheDocument();
  });
});

it('la propuesta muestra los dos horarios y quién tiene que responder', () => {
  const propuesta = {
    id: 'x',
    autor: 'BARBERIA',
    estado: 'PENDIENTE',
    inicio: '2030-05-10T21:00:00.000Z',
    barbero: null,
    mensaje: '¿A las 18?',
    venceEn: '2030-05-10T18:00:00.000Z',
  } as unknown as Turno['propuesta'];
  mostrar(<TarjetaTurno turno={turno({ propuesta })} a="/turnos/t1" vista="cliente" />);
  expect(screen.getByText('La Navaja te propone otro horario')).toBeInTheDocument();
  expect(screen.getByText(/10 de mayo · 18:00/)).toBeInTheDocument();
  expect(screen.getByText(/sigue en pie hasta que aceptes/)).toBeInTheDocument();
});
