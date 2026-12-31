import { useEffect, useRef } from 'react';
import { api } from '@/lib/api';
import { env } from '@/lib/env';
import { useSesion } from '@/lib/sesion';
import { avisarError } from '@/lib/utiles';

interface Google {
  accounts: { id: { initialize(o: object): void; renderButton(el: HTMLElement, o: object): void } };
}
declare global {
  interface Window {
    google?: Google;
  }
}

let carga: Promise<void> | null = null;
const cargar = () =>
  (carga ??= new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => ok();
    s.onerror = () => {
      carga = null;
      mal(new Error('No se pudo cargar Google'));
    };
    document.head.append(s);
  }));

/** Botón oficial de Google. La API valida el ID token; no hay redirecciones ni tokens en la URL. */
export function BotonGoogle() {
  const caja = useRef<HTMLDivElement>(null);
  const { entrar } = useSesion();
  const { mutate } = api.useMutation('post', '/auth/google', { onSuccess: (s) => entrar(s.accessToken), onError: avisarError });
  useEffect(() => {
    if (!env.GOOGLE_CLIENT_ID) return;
    let vivo = true;
    void cargar()
      .then(() => {
        if (!vivo || !caja.current) return;
        const { id } = window.google!.accounts;
        id.initialize({
          client_id: env.GOOGLE_CLIENT_ID,
          callback: ({ credential }: { credential: string }) => mutate({ body: { idToken: credential } }),
        });
        id.renderButton(caja.current, {
          theme: 'filled_black',
          shape: 'pill',
          size: 'large',
          text: 'continue_with',
          locale: 'es-419',
          width: Math.min(caja.current.clientWidth, 400),
        });
      })
      .catch(() => undefined);
    return () => void (vivo = false);
  }, [mutate]);
  if (!env.GOOGLE_CLIENT_ID) return null;
  return (
    <>
      <p className="flex items-center gap-3 text-sm text-tenue before:h-px before:flex-1 before:bg-linea after:h-px after:flex-1 after:bg-linea">
        o
      </p>
      <div ref={caja} className="grid min-h-11 justify-items-center" />
    </>
  );
}
