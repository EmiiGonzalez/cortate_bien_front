import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, consultas, type Esquemas, http, sesion } from './api';
import { olvidarPush } from './push';

export type Perfil = Esquemas['PerfilVista'];
export type Membresia = Esquemas['MembresiaVista'];

interface Contexto {
  yo: Perfil | null;
  /** Todavía no sabemos si hay sesión. */
  cargando: boolean;
  entrar: (accessToken: string) => void;
  salir: () => Promise<void>;
}

const SesionContexto = createContext<Contexto | null>(null);

export function ProveedorSesion({ children }: { children: ReactNode }) {
  // Si la raíz se vuelve a montar (por ejemplo, tras un error), la sesión sigue abierta.
  const [dentro, setDentro] = useState(() => sesion.token() !== null);
  const [arrancando, setArrancando] = useState(sesion.hayMarca);

  useEffect(() => {
    sesion.alCambiar((ahora) => {
      setDentro(ahora);
      if (!ahora) consultas.clear();
    });
    if (sesion.hayMarca()) void sesion.refrescar().finally(() => setArrancando(false));
    // Salir en una pestaña cierra las demás.
    const alCambiarOtra = (e: StorageEvent) => {
      if (e.key === 'cb_sesion' && e.newValue === null) sesion.fijar(null);
    };
    // Arrancó sin conexión: al volver, entra solo.
    const alConectar = () => {
      if (sesion.hayMarca() && !sesion.token()) void sesion.refrescar();
    };
    window.addEventListener('storage', alCambiarOtra);
    window.addEventListener('online', alConectar);
    return () => {
      window.removeEventListener('storage', alCambiarOtra);
      window.removeEventListener('online', alConectar);
    };
  }, []);

  const { data: yo } = api.useQuery('get', '/yo', {}, { enabled: dentro, staleTime: 5 * 60_000 });

  const entrar = useCallback((t: string) => {
    consultas.clear();
    sesion.fijar(t);
  }, []);
  const salir = useCallback(async () => {
    const tokenPush = await olvidarPush();
    await http.POST('/auth/salir', { body: tokenPush ? { tokenPush } : {} }).catch(() => undefined);
    sesion.fijar(null);
  }, []);

  const valor = useMemo(
    () => ({ yo: (dentro && yo) || null, cargando: arrancando || (dentro && !yo), entrar, salir }),
    [dentro, yo, arrancando, entrar, salir],
  );
  return <SesionContexto value={valor}>{children}</SesionContexto>;
}

export function useSesion() {
  const c = useContext(SesionContexto);
  if (!c) throw new Error('useSesion se usa dentro de <ProveedorSesion>');
  return c;
}

/** Para pantallas que ya están detrás de <ConSesion>. */
export function useYo(): Perfil {
  const { yo } = useSesion();
  if (!yo) throw new Error('useYo necesita una sesión');
  return yo;
}
