import { CalendarDays, MailWarning, MessageCircle, Search, Store, UserRound } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { CONTACTO, PLAY_STORE } from '@/lib/env';
import { useSesion } from '@/lib/sesion';
import { cn } from '@/lib/utiles';
import { Aviso } from '@/ui/basicos';
import { Boton } from '@/ui/boton';
import { Logo } from '@/ui/logo';
import { Avisos, Punto, useContador } from './avisos';
import { MenuCuenta } from './menu-cuenta';

const enlace = ({ isActive }: { isActive: boolean }) =>
  cn('rounded-full px-4 py-2 text-[15px] transition-colors hover:text-texto', isActive ? 'bg-alta text-texto' : 'text-suave');

/** Marco de la web pública y de la cuenta del cliente. */
export function Marco() {
  const { yo, cargando } = useSesion();
  const { pathname } = useLocation();
  const enChat = /^\/chats\/.+/.test(pathname);
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-accion px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Ir al contenido
      </a>
      <header className="sticky top-0 z-40 border-b bg-fondo/90 backdrop-blur-md">
        <div className="contenedor flex h-16 items-center gap-3">
          <Link to="/" className="mr-auto md:mr-4" aria-label="Cortate Bien, inicio">
            <Logo className="h-11" />
          </Link>
          <nav aria-label="Principal" className="mr-auto hidden gap-1 md:flex">
            <NavLink to="/barberias" className={enlace}>
              Barberías
            </NavLink>
            {yo && (
              <NavLink to="/turnos" className={enlace}>
                Mis turnos
              </NavLink>
            )}
            <NavLink to="/para-barberias" className={enlace}>
              Para barberías
            </NavLink>
          </nav>
          {yo ? (
            <>
              {yo.membresias.length > 0 && (
                <Boton variante="borde" tam="sm" asChild className="hidden sm:inline-flex">
                  <Link to="/panel">
                    <Store /> Mi barbería
                  </Link>
                </Boton>
              )}
              <Avisos />
              <MenuCuenta />
            </>
          ) : (
            !cargando && (
              <>
                <Boton variante="fantasma" tam="sm" asChild>
                  <Link to="/ingresar">Ingresar</Link>
                </Boton>
                <Boton tam="sm" asChild>
                  <Link to="/registro">Registrarme</Link>
                </Boton>
              </>
            )
          )}
        </div>
      </header>
      {yo && !yo.emailVerificado && pathname !== '/verificar' && (
        <div className="contenedor pt-4">
          <Aviso
            tono="ambar"
            icono={MailWarning}
            accion={
              <Boton tam="sm" asChild>
                <Link to={`/verificar?volver=${encodeURIComponent(pathname)}`}>Verificar email</Link>
              </Boton>
            }
          >
            Te falta verificar tu email para poder reservar.
          </Aviso>
        </div>
      )}
      <main id="contenido" className={cn('flex-1', yo && 'pb-20 md:pb-0')}>
        <Outlet />
      </main>
      {!enChat && <Pie conBarra={!!yo} />}
      {yo && <BarraInferior />}
    </div>
  );
}

/** Navegación del celular, igual a la de la app: buscar va al medio. */
function BarraInferior() {
  const { mensajes } = useContador();
  const item = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative grid min-h-14 content-center justify-items-center gap-0.5 text-xs [&_svg]:size-6',
      isActive ? 'text-celeste' : 'text-suave',
    );
  return (
    <nav
      aria-label="Secciones"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 rounded-t-3xl border-t bg-tarjeta pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <NavLink to="/barberias" className={item}>
        <Search aria-hidden /> Buscar
      </NavLink>
      <NavLink to="/turnos" className={item}>
        <CalendarDays aria-hidden /> Turnos
      </NavLink>
      <NavLink to="/chats" className={item}>
        <MessageCircle aria-hidden /> Mensajes
        <Punto n={mensajes} className="absolute top-1 left-1/2 ml-2" />
      </NavLink>
      <NavLink to="/perfil" className={item}>
        <UserRound aria-hidden /> Perfil
      </NavLink>
    </nav>
  );
}

function Pie({ conBarra }: { conBarra: boolean }) {
  const grupo = 'grid content-start gap-2.5 text-[15px] text-suave [&_a:hover]:text-texto [&_h2]:font-semibold [&_h2]:text-texto';
  return (
    <footer className={cn('mt-20 border-t bg-hondo', conBarra && 'hidden md:block')}>
      <div className="contenedor grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="grid content-start gap-4">
          <Logo className="h-20 w-fit" />
          <p className="max-w-xs text-suave">Turnos sin vueltas para barberías y para quienes quieren cortarse bien.</p>
        </div>
        <nav aria-label="Clientes" className={grupo}>
          <h2>Para vos</h2>
          <Link to="/barberias">Buscar barberías</Link>
          <Link to="/turnos">Mis turnos</Link>
          <a href={PLAY_STORE}>App para Android</a>
        </nav>
        <nav aria-label="Barberías" className={grupo}>
          <h2>Para tu barbería</h2>
          <Link to="/para-barberias">Cómo funciona</Link>
          <Link to="/para-barberias#planes">Planes</Link>
          <Link to="/panel">Entrar al panel</Link>
        </nav>
        <nav aria-label="Ayuda" className={grupo}>
          <h2>Ayuda</h2>
          <a href={`mailto:${CONTACTO}`}>{CONTACTO}</a>
          <Link to="/privacidad">Privacidad</Link>
          <Link to="/terminos">Términos</Link>
          <Link to="/eliminar-cuenta">Eliminar mi cuenta</Link>
        </nav>
      </div>
      <p className="contenedor border-t py-5 text-sm text-tenue">© {new Date().getFullYear()} Cortate Bien</p>
    </footer>
  );
}
