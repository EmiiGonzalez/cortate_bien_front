import type { Messaging } from 'firebase/messaging';
import { http } from './api';
import { env } from './env';

/** Configuración pública del proyecto de Firebase (no es un secreto). */
const CONFIG = {
  apiKey: 'AIzaSyAmtjoBetgu4amRmN6-j7nu69PGudeUYMk',
  authDomain: 'cortate-bien-4e07a.firebaseapp.com',
  projectId: 'cortate-bien-4e07a',
  storageBucket: 'cortate-bien-4e07a.firebasestorage.app',
  messagingSenderId: '1086710735374',
  appId: '1:1086710735374:web:adcd78933f9f012455525f',
};
const CLAVE = 'cb_push';

type EstadoPush = 'no-disponible' | 'bloqueado' | 'apagado' | 'activo';

export function estadoPush(): EstadoPush {
  if (!env.VAPID_KEY || !('Notification' in window) || !('serviceWorker' in navigator)) return 'no-disponible';
  if (Notification.permission === 'denied') return 'bloqueado';
  return localStorage.getItem(CLAVE) ? 'activo' : 'apagado';
}

/** Firebase se descarga recién cuando la persona activa los avisos. */
async function mensajeria(): Promise<Messaging> {
  const [{ initializeApp, getApps }, { getMessaging }] = await Promise.all([
    import('firebase/app'),
    import('firebase/messaging'),
  ]);
  return getMessaging(getApps()[0] ?? initializeApp(CONFIG));
}

export async function activarPush(): Promise<EstadoPush> {
  if ((await Notification.requestPermission()) !== 'granted') return estadoPush();
  const { getToken } = await import('firebase/messaging');
  const token = await getToken(await mensajeria(), {
    vapidKey: env.VAPID_KEY!,
    serviceWorkerRegistration: await navigator.serviceWorker.ready,
  });
  await http.POST('/notificaciones/dispositivos', { body: { token, proveedor: 'FCM' } });
  localStorage.setItem(CLAVE, token);
  return 'activo';
}

/** Deja de recibir avisos en este navegador. Devuelve el token para que la API lo borre al salir. */
export async function olvidarPush(): Promise<string | null> {
  const token = localStorage.getItem(CLAVE);
  if (!token) return null;
  localStorage.removeItem(CLAVE);
  const { deleteToken } = await import('firebase/messaging');
  await deleteToken(await mensajeria()).catch(() => undefined);
  return token;
}
