import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

// Raíz de la web ('/' en Lovable y con dominio propio; subcarpeta en la dirección provisional de GitHub Pages).
const HOME = import.meta.env.BASE_URL;
const links = [
  { label: 'Servicios', id: 'digital' },
  { label: 'Proyectos', id: 'proyectos' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [promo, setPromo] = useState(true);

  return (
    <>
      {promo && (
        <div className="promo-bar" role="region" aria-label="Aviso">
          <p>¿Quieres que la IA atienda a tus clientes? Cuéntanos tu caso y te preparamos una propuesta sin compromiso.</p>
          <a className="promo-go" href={`${HOME}#contacto`} aria-label="Pedir una propuesta">
            <ArrowRight size={14} strokeWidth={2.4} />
          </a>
          <button type="button" className="promo-close" aria-label="Cerrar aviso" onClick={() => setPromo(false)}>
            <X size={16} />
          </button>
        </div>
      )}
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href={HOME}>Brosalb</a>
          <nav className="desktop-nav" aria-label="Navegación principal">
            {links.map(l => <a key={l.id} href={`${HOME}#${l.id}`}>{l.label}</a>)}
          </nav>
          <a className="btn btn-secondary header-cta" href={`${HOME}#contacto`}>Contacto</a>
          <button type="button" className="mobile-toggle" style={{ flexShrink: 0 }} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {[...links, { label: 'Contacto', id: 'contacto' }].map(l => (
              <a key={l.id} href={`${HOME}#${l.id}`} onClick={() => setOpen(false)}>{l.label}<ArrowRight size={18} /></a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
