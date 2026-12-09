import { Bot, Megaphone, Monitor } from 'lucide-react';

const HOME = import.meta.env.BASE_URL;

// Portada: foto de public/hero-ia.jpg; si no existe, queda el fondo oscuro.
const highlights = [
  { icon: Bot, title: 'Inteligencia artificial', text: 'Agentes que atienden a tus clientes y automatizaciones' },
  { icon: Megaphone, title: 'Redes sociales', text: 'Contenido, gestión de perfiles y campañas' },
  { icon: Monitor, title: 'Webs y tiendas online', text: 'Webs, tiendas y aplicaciones a medida' },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-frame">
        <img className="hero-bg is-active" src={`${HOME}hero-ia.jpg`} alt="" width={1536} height={1024} fetchPriority="high" onError={e => { e.currentTarget.style.display = 'none'; }} />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-slides">
          <div className="hero-slide is-active">
            <h1 id="hero-title" className="hero-title">IA, redes y webs para tu negocio.</h1>
            <p className="hero-text">
              Agentes de IA que atienden a tus clientes,{' '}
              <br />
              contenido para redes y webs y tiendas online que venden.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`${HOME}#contacto`}>Pide una propuesta</a>
              <a className="btn btn-secondary" href={`${HOME}#proyectos`}>Ver proyectos</a>
            </div>
          </div>
        </div>
        <ul className="hero-tabs" aria-label="Qué hacemos" style={{ listStyle: 'none', margin: 0 }}>
          {highlights.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <a className="hero-tab" href={`${HOME}#digital`} style={{ color: '#fff', textDecoration: 'none' }}>
                <Icon size={26} aria-hidden="true" />
                <strong>{title}</strong>
                <span>{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
