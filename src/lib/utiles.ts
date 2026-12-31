import { type ClassValue, clsx } from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { twMerge } from 'tailwind-merge';

export const cn = (...clases: ClassValue[]) => twMerge(clsx(clases));

export function useDemorado<T>(valor: T, ms = 300): T {
  const [demorado, setDemorado] = useState(valor);
  useEffect(() => {
    const id = setTimeout(() => setDemorado(valor), ms);
    return () => clearTimeout(id);
  }, [valor, ms]);
  return demorado;
}

/** La hora actual, al día minuto a minuto. */
export function useAhora() {
  const [ahora, setAhora] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setAhora(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  return ahora;
}

/** Filtros en la URL: se pueden compartir y sobreviven a volver atrás. Cambiar uno reinicia la página. */
export function useFiltros() {
  const [params, setParams] = useSearchParams();
  const fijar = useCallback(
    (cambios: Record<string, string | number | boolean | null | undefined>) =>
      setParams(
        (antes) => {
          const p = new URLSearchParams(antes);
          if (!('pagina' in cambios)) p.delete('pagina');
          for (const [k, v] of Object.entries(cambios)) {
            if (v === null || v === undefined || v === '' || v === false) p.delete(k);
            else p.set(k, String(v));
          }
          return p;
        },
        { replace: true, preventScrollReset: true },
      ),
    [setParams],
  );
  return [params, fijar] as const;
}

export function useTitulo(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} · Cortate Bien`;
  }, [titulo]);
}

export const avisarError = (e: unknown) => void toast.error(e instanceof Error ? e.message : 'Algo salió mal. Probá de nuevo.');

export interface Punto {
  lat: number;
  lng: number;
}

/** Pide la ubicación una sola vez y con respuesta clara si no se puede. */
export const ubicarme = () =>
  new Promise<Punto>((ok, mal) => {
    if (!('geolocation' in navigator)) return mal(new Error('Este navegador no comparte la ubicación.'));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => ok({ lat: Number(coords.latitude.toFixed(5)), lng: Number(coords.longitude.toFixed(5)) }),
      (e) =>
        mal(
          new Error(
            e.code === e.PERMISSION_DENIED
              ? 'No tenemos permiso para ver tu ubicación. Activalo en el navegador o elegí una ciudad.'
              : 'No pudimos ubicarte. Probá de nuevo o elegí una ciudad.',
          ),
        ),
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 5 * 60_000 },
    );
  });
