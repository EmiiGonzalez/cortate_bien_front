import { X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utiles';
import { Boton } from './boton';

/** En el celular sube desde abajo; en pantallas grandes, va al centro. */
export function Dialogo({
  abierto,
  alCerrar,
  titulo,
  descripcion,
  children,
  ancho = 'sm:max-w-lg',
}: {
  abierto: boolean;
  alCerrar: () => void;
  titulo: string;
  descripcion?: ReactNode;
  children: ReactNode;
  ancho?: string;
}) {
  return (
    <Dialog.Root open={abierto} onOpenChange={(v) => !v && alCerrar()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]" />
        <Dialog.Content
          {...(!descripcion && { 'aria-describedby': undefined })}
          // El foco va al diálogo, no al botón de cerrar; los campos con autoFocus lo conservan.
          onOpenAutoFocus={(e) => {
            const caja = e.currentTarget as HTMLElement;
            if (caja.contains(document.activeElement)) return;
            e.preventDefault();
            caja.focus();
          }}
          className={cn(
            'fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] animate-entrar overflow-y-auto rounded-t-3xl border-t bg-tarjeta p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-flotante outline-none sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:border sm:p-6',
            ancho,
          )}
        >
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Dialog.Title className="text-xl font-semibold">{titulo}</Dialog.Title>
              {descripcion && <Dialog.Description className="mt-1 text-suave">{descripcion}</Dialog.Description>}
            </div>
            <Dialog.Close asChild>
              <Boton variante="fantasma" tam="icono" className="-mt-2 -mr-2" aria-label="Cerrar">
                <X />
              </Boton>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Botón que pide confirmación antes de una acción que no se puede deshacer. */
export function ConConfirmacion({
  disparador,
  titulo,
  descripcion,
  accion,
  alConfirmar,
  peligro = true,
}: {
  disparador: (abrir: () => void) => ReactNode;
  titulo: string;
  descripcion: ReactNode;
  accion: string;
  alConfirmar: () => Promise<unknown>;
  peligro?: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const [cargando, setCargando] = useState(false);
  const confirmar = async () => {
    setCargando(true);
    try {
      await alConfirmar();
      setAbierto(false);
    } catch {
      // Quien llama ya mostró el error; el diálogo queda abierto para reintentar.
    } finally {
      setCargando(false);
    }
  };
  return (
    <>
      {disparador(() => setAbierto(true))}
      <Dialogo abierto={abierto} alCerrar={() => setAbierto(false)} titulo={titulo} descripcion={descripcion}>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Boton variante="sutil" onClick={() => setAbierto(false)}>
            Volver
          </Boton>
          <Boton variante={peligro ? 'peligro' : 'solido'} cargando={cargando} onClick={() => void confirmar()}>
            {accion}
          </Boton>
        </div>
      </Dialogo>
    </>
  );
}
