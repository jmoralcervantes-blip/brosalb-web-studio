import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react';
import building from '@/assets/brosalb-building.jpg';
import after from '@/assets/renovation-after.jpg';

const HOME = import.meta.env.BASE_URL;

type Project = { name: string; type: string; text: string; url?: string; image: string; fallback?: string; video?: string; full?: string };

// Para cambiar un proyecto, edita esta lista. Las imágenes van en public/ (680×800 px).
// Si una imagen no existe todavía se usa "fallback" o, si no hay, el nombre sobre fondo liso.
const projects: Project[] = [
  { name: 'Lucía, recepcionista con IA', type: 'Asistente de voz', text: 'Atiende las llamadas de una clínica, toma los datos del paciente y deja la cita preparada. Demo con una clínica ficticia.', image: `${HOME}asistente-voz.jpg`, video: `${HOME}asistente-voz.mp4` },
  { name: 'Plenaria', type: 'Plataforma web', text: 'Plataforma para gestionar congresos: inscripciones, programa, acreditación con QR, facturación y diplomas.', url: 'https://plenaria.es', image: `${HOME}proyecto-plenaria.jpg`, full: `${HOME}proyecto-plenaria-grande.jpg`, fallback: 'https://plenaria.es/og.png' },
  { name: 'Club de coinversión inmobiliaria', type: 'Plataforma web', text: 'Web y área privada para un club de inversión inmobiliaria: operaciones abiertas, seguimiento de cada obra y documentación. Demo.', image: `${HOME}proyecto-club.jpg`, full: `${HOME}proyecto-club-grande.jpg` },
  { name: 'Room Rental Hub', type: 'Software a medida', text: 'Gestión de pisos de alquiler por habitaciones: cobros, contratos e incidencias desde el móvil. La usamos en nuestros propios pisos.', image: `${HOME}proyecto-roomrental.jpg`, full: `${HOME}proyecto-roomrental-grande.jpg` },
  { name: 'Obria', type: 'App para reformas', text: 'App para que el cliente de una reforma vea el avance diario con fotos, apruebe los cambios y controle los pagos.', image: `${HOME}proyecto-obria.jpg`, full: `${HOME}proyecto-obria-grande.jpg` },
  { name: 'Visitas y llaves para inmobiliaria', type: 'Software a medida', text: 'Agenda de visitas, control de llaves y reporte semanal al propietario, pensado para usar desde el móvil.', image: `${HOME}proyecto-visitas.jpg` },
  { name: 'Tienda de mascotas', type: 'Web + inventario', text: 'Web con pedidos por WhatsApp e inventario con alertas cuando un producto se está acabando.', image: `${HOME}proyecto-tienda.jpg` },
  { name: 'Reservas para consulta de psicología', type: 'Reservas online', text: 'El paciente elige tipo de sesión, día y hora libres y reserva sin llamadas ni esperas.', image: `${HOME}proyecto-reservas.jpg` },
  { name: 'ChronoWall', type: 'Tienda online', text: 'Tienda online de relojes de pared de diseño con acabados premium.', url: 'https://chronowall.es', image: 'https://chronowall.es/cdn/shop/files/reloj_salon_difuminado.png?v=1781259748&width=1200' },
  { name: 'Pastelería y catering', type: 'Tienda online', text: 'Tienda online, tartas personalizadas y catering para empresas para una pastelería de Albacete.', image: `${HOME}proyecto-pasteleria.jpg`, full: `${HOME}proyecto-pasteleria-grande.jpg` },
  { name: 'Clínica del Pie Elena Carrascosa', type: 'Web corporativa', text: 'Web para una clínica de podología en Albacete, con cita por teléfono y WhatsApp.', image: `${HOME}proyecto-clinica.jpg`, full: `${HOME}proyecto-clinica-grande.jpg`, fallback: building },
  { name: 'Escuela de Idiomas Global Talk', type: 'Web corporativa', text: 'Web corporativa para una escuela de idiomas para empresas en Córdoba (Argentina).', image: `${HOME}proyecto-escuela.jpg`, full: `${HOME}proyecto-escuela-grande.jpg` },
  { name: 'Altaya Homes', type: 'Redes sociales', text: 'Contenido y gestión del Instagram de una inmobiliaria: reels de viviendas, obras y novedades del sector.', url: 'https://www.altayahomes.com', image: `${HOME}proyecto-altaya.jpg`, full: `${HOME}proyecto-altaya-grande.jpg`, fallback: after },
  { name: 'Apartamentos Turísticos Albacete', type: 'Alquiler', text: 'Nuestros apartamentos turísticos en el centro de Albacete, con web propia y reserva directa.', url: 'https://apartamentosturisticosalbacete.com', image: 'https://images.squarespace-cdn.com/content/v1/676d8cb3b5df674bf5981fc1/b096bbae-a7f9-4c02-bd17-8b6cc9e874f5/IMG_1174.jpeg?format=1000w' },
  { name: 'Globol', type: 'Trayectoria del fundador', text: 'Jorge, fundador de Brosalb, lanzó en España este marketplace de actividades turísticas. Proyecto anterior, ya no activo.', image: `${HOME}proyecto-globol.jpg`, full: `${HOME}proyecto-globol-grande.jpg` },
];

// Todas las tarjetas comparten el mismo marco: fondo cálido y la captura como una "pantalla".
const frame: CSSProperties = { position: 'absolute', inset: '24px 24px 0', overflow: 'hidden', borderRadius: '14px 14px 0 0', background: '#fff', boxShadow: '0 0 0 1px rgba(88,64,50,.10), 0 18px 32px -14px rgba(35,32,29,.35)' };
const media: CSSProperties = { position: 'relative', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' };
const placeholder: CSSProperties = { position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: 16, textAlign: 'center', fontSize: 24, fontWeight: 500, letterSpacing: '-0.03em', color: 'var(--brown-dark)' };
const clamp = (lines: number): CSSProperties => ({ display: '-webkit-box', WebkitLineClamp: lines, WebkitBoxOrient: 'vertical', overflow: 'hidden' });

function Media({ p }: { p: Project }) {
  if (p.video) {
    return (
      <>
        <video
          src={p.video}
          poster={p.image}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          style={media}
        />
        <span className="glass" style={{ top: 'auto', bottom: 12, left: 12, pointerEvents: 'none' }}>🔊 Pulsa para verlo con sonido</span>
      </>
    );
  }
  return (
    <img
      src={p.image}
      alt={p.name}
      width={680}
      height={800}
      loading="lazy"
      style={media}
      onError={e => {
        const img = e.currentTarget;
        if (p.fallback && !img.dataset.fallback) { img.dataset.fallback = '1'; img.src = p.fallback; }
        else img.style.display = 'none';
      }}
    />
  );
}

// Vista ampliada: imagen completa (o vídeo con sonido) a pantalla grande.
function Lightbox({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  const big: CSSProperties = { maxWidth: '100%', maxHeight: 'calc(100vh - 140px)', borderRadius: 12, boxShadow: '0 30px 60px -20px rgba(0,0,0,.6)', background: '#fff' };
  return (
    <div role="dialog" aria-modal="true" aria-label={p.name} onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '56px 20px 24px', background: 'rgba(28,22,18,.86)' }}>
      <button type="button" aria-label="Cerrar" onClick={onClose} style={{ position: 'absolute', top: 14, right: 14, width: 44, height: 44, display: 'grid', placeItems: 'center', border: 0, borderRadius: 12, background: 'rgba(255,255,255,.14)', color: '#fff', cursor: 'pointer' }}><X size={22} /></button>
      <div onClick={e => e.stopPropagation()} style={{ display: 'contents' }}>
        {p.video
          ? <video src={p.video} poster={p.image} controls autoPlay playsInline style={{ ...big, height: 'calc(100vh - 140px)' }} />
          : <img src={p.full ?? p.image} alt={p.name} style={{ ...big, objectFit: 'contain' }} onError={e => { const img = e.currentTarget; if (img.src !== new URL(p.image, window.location.href).href) img.src = p.image; }} />}
      </div>
      <p style={{ color: '#fff', fontSize: 16, textAlign: 'center' }}><strong style={{ fontWeight: 500 }}>{p.name}</strong> · <span style={{ opacity: .75 }}>{p.type}</span></p>
    </div>
  );
}

export function Proyectos() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [zoom, setZoom] = useState<Project | null>(null);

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
    const card = el.querySelector<HTMLElement>('.project-card');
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
              <div
                className="project-media"
                style={{ background: 'var(--warm-2)' }}
                onMouseEnter={e => { void e.currentTarget.querySelector('video')?.play().catch(() => {}); }}
                onMouseLeave={e => { e.currentTarget.querySelector('video')?.pause(); }}
              >
                <div style={frame}>
                  <span aria-hidden="true" style={placeholder}>{p.name}</span>
                  <Media p={p} />
                </div>
                {!p.url && (
                  <button type="button" aria-label={`Ampliar ${p.name}`} onClick={() => setZoom(p)} style={{ position: 'absolute', inset: 0, border: 0, background: 'transparent', cursor: 'zoom-in' }}>
                    <span className="glass" style={{ left: 'auto', right: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}><Expand size={13} /> Ampliar</span>
                  </button>
                )}
              </div>
              <p className="project-type" style={{ marginTop: 16 }}>{p.type}</p>
              <p className="project-name" style={{ marginTop: 4, fontSize: 18, lineHeight: '22px', letterSpacing: '-0.03em', ...clamp(1) }}>{p.name}</p>
              <p className="project-text" style={{ marginTop: 8, fontSize: 16, lineHeight: '22px', color: 'var(--body)', minHeight: 66, ...clamp(3) }}>{p.text}</p>
              <p className="project-type" style={{ marginTop: 12, minHeight: 18, color: p.url ? 'var(--blue)' : 'transparent' }} aria-hidden={!p.url}>
                {p.url ? <>Ver web <ArrowUpRight size={14} /></> : '·'}
              </p>
            </>
          );
          return p.url
            ? <a className="project-card" key={p.name} href={p.url} target="_blank" rel="noopener noreferrer">{content}</a>
            : <article className="project-card" key={p.name}>{content}</article>;
        })}
      </div>
      {zoom && <Lightbox p={zoom} onClose={() => setZoom(null)} />}
    </section>
  );
}
