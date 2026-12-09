import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import building from '@/assets/brosalb-building.jpg';
import after from '@/assets/renovation-after.jpg';

const HOME = import.meta.env.BASE_URL;

// Para cambiar un proyecto, edita esta lista. provisional: true muestra la etiqueta "Imagen provisional".
const projects: { name: string; type: string; text: string; url: string; image: string; fallback?: string; video?: string; provisional: boolean }[] = [
  { name: 'ChronoWall', type: 'Tienda online', text: 'Tienda online de relojes de pared de diseño con acabados premium.', url: 'https://chronowall.es', image: 'https://chronowall.es/cdn/shop/files/reloj_salon_difuminado.png?v=1781259748&width=1200', provisional: false },
  { name: 'Lucía, recepcionista con IA', type: 'Asistente de voz', text: 'Asistente de voz que atiende las llamadas de una clínica, toma los datos del paciente y deja la cita preparada. Demo con una clínica ficticia.', url: '', image: `${HOME}asistente-voz.jpg`, video: `${HOME}asistente-voz.mp4`, provisional: false },
  { name: 'Plenaria', type: 'Plataforma web', text: 'Plataforma para gestionar congresos: inscripciones, programa, acreditación con QR, facturación y diplomas.', url: 'https://plenaria.es', image: `${HOME}proyecto-plenaria.jpg`, fallback: 'https://plenaria.es/og.png', provisional: false },
  { name: 'Room Rental Hub', type: 'Software a medida', text: 'App para gestionar pisos de alquiler por habitaciones: cobros, contratos e incidencias desde el móvil. La usamos en nuestros propios pisos.', url: '', image: `${HOME}proyecto-roomrental.jpg`, provisional: false },
  { name: 'Apartamentos Turísticos Albacete', type: 'Alquiler', text: 'Apartamentos turísticos en el centro de Albacete con reserva directa.', url: 'https://apartamentosturisticosalbacete.com', image: 'https://images.squarespace-cdn.com/content/v1/676d8cb3b5df674bf5981fc1/b096bbae-a7f9-4c02-bd17-8b6cc9e874f5/IMG_1174.jpeg?format=1000w', provisional: false },
  { name: 'Altaya Homes', type: 'Redes sociales', text: 'Contenido y gestión de redes para una empresa de reformas integrales.', url: 'https://www.altayahomes.com', image: `${HOME}proyecto-altaya.jpg`, fallback: after, provisional: false },
  { name: 'Clínica del Pie Elena Carrascosa', type: 'Web corporativa', text: 'Web para una clínica de podología en Albacete.', url: '', image: `${HOME}proyecto-clinica.jpg`, fallback: building, provisional: false },
  // Imagen: sube public/proyecto-globol.jpg. Mientras no exista se muestra el nombre sobre fondo liso.
  { name: 'Globol', type: 'Trayectoria del fundador', text: 'Jorge, fundador de Brosalb, lanzó en España Globol, un marketplace de actividades turísticas. Proyecto anterior a Brosalb, ya no activo.', url: '', image: `${HOME}proyecto-globol.jpg`, provisional: false },
];

export function Proyectos() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  function move(dir: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.project-card:nth-child(2)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 20), behavior: reduce ? 'auto' : 'smooth' });
  }

  return (
    <section id="proyectos" className="section container">
      <div className="section-head">
        <div>
          <p className="kicker">Proyectos</p>
          <h2 className="h2">Proyectos reales <span>hechos por nuestro equipo</span></h2>
        </div>
        <div className="arrows">
          <button type="button" className="arrow-btn" aria-label="Proyectos anteriores" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <button type="button" className="arrow-btn" aria-label="Más proyectos" disabled={edges.end} onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
      <div className="carousel" ref={track}>
        {projects.map(p => {
          const content = (
            <>
              <div className="project-media">
                <span aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 500, letterSpacing: '-0.04em', color: 'var(--brown-dark)' }}>{p.name}</span>
                {p.video ? (
                  <video
                    src={p.video}
                    poster={p.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={`Vídeo: ${p.name}. Pulsa para verlo con sonido.`}
                    style={{ position: 'relative', width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                    onMouseEnter={e => { const v = e.currentTarget; if (v.muted) void v.play().catch(() => {}); }}
                    onMouseLeave={e => { const v = e.currentTarget; if (v.muted) v.pause(); }}
                    onClick={e => { const v = e.currentTarget; v.muted = false; v.controls = true; void v.play().catch(() => {}); }}
                  />
                ) : <img src={p.image} alt={p.provisional ? `${p.name} (imagen provisional)` : p.name} width={1024} height={1024} loading="lazy" style={{ position: 'relative' }} onError={e => { const img = e.currentTarget; if (p.fallback && !img.dataset.fallback) { img.dataset.fallback = '1'; img.src = p.fallback; } else img.style.display = 'none'; }} />}
                <span className="glass">{p.type}</span>
                {p.provisional && <span className="glass glass-bottom">Imagen provisional</span>}
                {p.video && <span className="glass" style={{ left: 'auto', right: 12, pointerEvents: 'none' }}>🔊 Pulsa para escuchar</span>}
              </div>
              <p className="project-text">{p.text}</p>
              <p className="project-name">{p.name}</p>
              <p className="project-type">{p.url ? <>Ver web <ArrowUpRight size={14} /></> : p.type}</p>
            </>
          );
          return p.url
            ? <a className="project-card" key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">{content}</a>
            : <article className="project-card" key={p.name}>{content}</article>;
        })}
      </div>
    </section>
  );
}
