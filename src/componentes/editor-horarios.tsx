import { Coffee, Copy, X } from 'lucide-react';
import { aMinutos } from '@/lib/agenda';
import type { Esquemas } from '@/lib/api';
import { DIAS, type Dia, NOMBRE_DIA } from '@/lib/formato';
import { Boton } from '@/ui/boton';
import { Entrada, Interruptor } from '@/ui/campos';

export type Horario = Esquemas['HorarioDto'];

export const HORARIO_TIPICO: Horario[] = DIAS.slice(1, 6).map((dia) => ({
  dia,
  horaApertura: '10:00',
  horaCierre: '20:00',
  pausaInicio: null,
  pausaFin: null,
}));

/** Primer problema del horario, o null si está bien. */
export function problemaDe(h: Horario): string | null {
  const [a, c] = [aMinutos(h.horaApertura), aMinutos(h.horaCierre)];
  if (c <= a) return 'El cierre tiene que ser después de la apertura.';
  if (!h.pausaInicio || !h.pausaFin) return null;
  const [i, f] = [aMinutos(h.pausaInicio), aMinutos(h.pausaFin)];
  return i >= f || i <= a || f >= c ? 'La pausa tiene que quedar dentro del horario.' : null;
}

export function EditorHorarios({ valor, alCambiar }: { valor: Horario[]; alCambiar: (h: Horario[]) => void }) {
  const cambiar = (dia: Dia, c: Partial<Horario>) => alCambiar(valor.map((h) => (h.dia === dia ? { ...h, ...c } : h)));
  const primero = valor[0];
  return (
    <div className="grid gap-3">
      <ul className="divide-y">
        {DIAS.map((dia) => {
          const h = valor.find((x) => x.dia === dia);
          const problema = h && problemaDe(h);
          const hora = (campo: 'horaApertura' | 'horaCierre' | 'pausaInicio' | 'pausaFin', etiqueta: string) => (
            <Entrada
              type="time"
              required
              aria-label={`${etiqueta}, ${NOMBRE_DIA[dia].toLowerCase()}`}
              value={h?.[campo] ?? ''}
              onChange={(e) => e.target.value && cambiar(dia, { [campo]: e.target.value })}
              className="h-11 w-[7.5rem] px-3"
            />
          );
          return (
            <li key={dia} className="grid gap-3 py-3 lg:grid-cols-[11rem_1fr] lg:items-center">
              <Interruptor
                titulo={NOMBRE_DIA[dia]}
                activo={!!h}
                alCambiar={(si) =>
                  alCambiar(
                    si
                      ? DIAS.flatMap((d) =>
                          d === dia ? { ...(primero ?? HORARIO_TIPICO[0]!), dia } : (valor.find((x) => x.dia === d) ?? []),
                        )
                      : valor.filter((x) => x.dia !== dia),
                  )
                }
              />
              {h ? (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:justify-end">
                  <span className="flex items-center gap-2">
                    {hora('horaApertura', 'Abre')} <span className="text-tenue">a</span> {hora('horaCierre', 'Cierra')}
                  </span>
                  {h.pausaInicio ? (
                    <span className="flex items-center gap-2">
                      <Coffee className="size-4 text-tenue" aria-label="Pausa" /> {hora('pausaInicio', 'Empieza la pausa')}{' '}
                      <span className="text-tenue">a</span> {hora('pausaFin', 'Termina la pausa')}
                      <Boton
                        variante="fantasma"
                        tam="icono"
                        aria-label="Quitar pausa"
                        onClick={() => cambiar(dia, { pausaInicio: null, pausaFin: null })}
                      >
                        <X />
                      </Boton>
                    </span>
                  ) : (
                    <Boton variante="fantasma" tam="sm" onClick={() => cambiar(dia, { pausaInicio: '13:00', pausaFin: '14:00' })}>
                      <Coffee /> Agregar pausa
                    </Boton>
                  )}
                  {problema && (
                    <p role="alert" className="w-full text-sm text-rojo lg:text-right">
                      {problema}
                    </p>
                  )}
                </div>
              ) : (
                <span className="text-tenue lg:text-right">Cerrado</span>
              )}
            </li>
          );
        })}
      </ul>
      {primero && valor.length > 1 && (
        <Boton
          variante="sutil"
          tam="sm"
          className="justify-self-start"
          onClick={() => alCambiar(valor.map((h) => ({ ...primero, dia: h.dia })))}
        >
          <Copy /> Copiar {NOMBRE_DIA[primero.dia].toLowerCase()} a los demás
        </Boton>
      )}
    </div>
  );
}
