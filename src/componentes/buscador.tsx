import { LocateFixed, Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { avisarError, ubicarme } from '@/lib/utiles';
import { Boton } from '@/ui/boton';

/** Buscador de la portada: un nombre, un servicio o "cerca mío". */
export function Buscador() {
  const navegar = useNavigate();
  const [q, setQ] = useState('');
  const [ubicando, setUbicando] = useState(false);
  const cerca = async () => {
    setUbicando(true);
    try {
      const { lat, lng } = await ubicarme();
      void navegar(`/barberias?lat=${lat}&lng=${lng}`);
    } catch (e) {
      avisarError(e);
      void navegar('/barberias');
    } finally {
      setUbicando(false);
    }
  };
  return (
    <div className="grid max-w-xl gap-3">
      <form
        role="search"
        className="flex items-center gap-2 rounded-full border bg-tarjeta p-1.5 pl-5 focus-within:border-azul"
        onSubmit={(e) => {
          e.preventDefault();
          void navegar(q.trim() ? `/barberias?q=${encodeURIComponent(q.trim())}` : '/barberias');
        }}
      >
        <Search className="size-5 shrink-0 text-tenue" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          maxLength={60}
          aria-label="Barbería, servicio o calle"
          placeholder="Barbería, servicio o calle"
          className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-tenue"
        />
        <Boton type="submit">Buscar</Boton>
      </form>
      <Boton variante="fantasma" className="w-fit text-celeste" cargando={ubicando} onClick={() => void cerca()}>
        <LocateFixed /> Ver las que tengo cerca
      </Boton>
    </div>
  );
}
