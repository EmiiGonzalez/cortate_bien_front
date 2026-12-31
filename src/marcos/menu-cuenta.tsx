import { CalendarDays, LogOut, MessageCircle, ShieldCheck, Store, UserRound } from 'lucide-react';
import { DropdownMenu } from 'radix-ui';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { env } from '@/lib/env';
import { nombreCompleto } from '@/lib/formato';
import { useSesion, useYo } from '@/lib/sesion';
import { Avatar } from '@/ui/basicos';

const ITEM =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-[15px] outline-none data-[highlighted]:bg-alta [&_svg]:size-[1.15em] [&_svg]:text-tenue';

export function MenuCuenta() {
  const yo = useYo();
  const { salir } = useSesion();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="rounded-full" aria-label="Tu cuenta">
        <Avatar nombre={nombreCompleto(yo)} foto={yo.foto} className="size-10" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="z-50 min-w-60 animate-entrar rounded-tarjeta border bg-tarjeta p-1.5 shadow-flotante"
        >
          <div className="px-3 py-2">
            <p className="font-semibold">{nombreCompleto(yo)}</p>
            <p className="truncate text-sm text-tenue">{yo.email}</p>
          </div>
          <Item a="/turnos" icono={<CalendarDays />}>
            Mis turnos
          </Item>
          <Item a="/chats" icono={<MessageCircle />}>
            Mensajes
          </Item>
          <Item a="/perfil" icono={<UserRound />}>
            Mi perfil
          </Item>
          <Item a="/panel" icono={<Store />}>
            {yo.membresias.length ? 'Mi barbería' : 'Sumar mi barbería'}
          </Item>
          {yo.rolPlataforma && (
            <DropdownMenu.Item asChild>
              <a href={env.ADMIN_URL} className={ITEM}>
                <ShieldCheck /> Administración
              </a>
            </DropdownMenu.Item>
          )}
          <DropdownMenu.Separator className="my-1.5 h-px bg-linea" />
          <DropdownMenu.Item className={ITEM} onSelect={() => void salir()}>
            <LogOut /> Cerrar sesión
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

const Item = ({ a, icono, children }: { a: string; icono: ReactNode; children: ReactNode }) => (
  <DropdownMenu.Item asChild>
    <Link to={a} className={ITEM}>
      {icono} {children}
    </Link>
  </DropdownMenu.Item>
);
