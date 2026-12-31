import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { Toaster } from 'sonner';
import { registerSW } from 'virtual:pwa-register';
import './estilos.css';
import { consultas } from './lib/api';
import { ProveedorSesion } from './lib/sesion';
import { rutas } from './rutas';

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={consultas}>
      <ProveedorSesion>
        <RouterProvider router={rutas} />
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: 'var(--color-alta)',
              borderColor: 'var(--color-linea)',
              color: 'var(--color-texto)',
              borderRadius: '1rem',
              fontFamily: 'inherit',
              fontSize: '15px',
            },
          }}
        />
      </ProveedorSesion>
    </QueryClientProvider>
  </StrictMode>,
);
