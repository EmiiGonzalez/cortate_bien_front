import { useEffect } from 'react';
import type { Socket } from 'socket.io-client';
import { invalidar, sesion } from './api';
import { env } from './env';

/** Mantiene la pantalla al día: cada aviso del servidor vuelve a pedir lo que cambió. */
export function useVivo(activo: boolean) {
  useEffect(() => {
    if (!activo) return;
    let socket: Socket | undefined;
    let salio = false;
    const abrir = async () => {
      // Quien sólo mira la web pública no lo descarga.
      const { io } = await import('socket.io-client');
      if (salio) return;
      socket = io(`${env.API_URL}/vivo`, { auth: (ok) => ok({ token: sesion.token() }), transports: ['websocket'] });
      socket.on('turno', () => void invalidar('turnos', 'disponibilidad', 'resumen', 'cobros', 'espera'));
      socket.on('mensaje', () => void invalidar('chats', 'contador'));
      socket.on('notificacion', () => void invalidar('notificaciones', 'invitaciones'));
      // El servidor corta al vencer el token: se renueva y se vuelve a entrar.
      socket.on('sesion_vencida', async () => {
        if (await sesion.refrescar()) socket?.connect();
      });
      // Al reconectar puede haber cambios que no escuchamos.
      let primera = true;
      socket.on('connect', () => {
        if (!primera) void invalidar('turnos', 'chats', 'notificaciones');
        primera = false;
      });
    };
    void abrir();
    return () => {
      salio = true;
      socket?.disconnect();
    };
  }, [activo]);
}
