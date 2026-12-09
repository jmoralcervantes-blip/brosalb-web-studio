import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { estimar, localizar, provinciaDeCP, type Estimacion, type Vivienda } from '@/lib/valoracion';
import { ValoracionFormulario } from './ValoracionFormulario';
import { ValoracionResultado } from './ValoracionResultado';

declare global {
  interface Window { __brosalbValoracion?: boolean }
}

const INICIAL: Vivienda = {
  direccion: '', cp: '', municipio: '', tipo: 'piso', m2: 0, habitaciones: '3', estado: 'bueno',
  planta: 1, ascensor: true, terraza: false, garaje: false, trastero: false, piscina: false,
};

// Valoración online: se abre al escribir una dirección en la portada (evento "brosalb:valoracion").
export function Valoracion() {
  const [abierto, setAbierto] = useState(false);
  const [vivienda, setVivienda] = useState<Vivienda>(INICIAL);
  const [estimacion, setEstimacion] = useState<Estimacion | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [error, setError] = useState('');
  const panel = useRef<HTMLDivElement>(null);

  const cambiar = useCallback((c: Partial<Vivienda>) => setVivienda(v => ({ ...v, ...c })), []);
  const cerrar = useCallback(() => setAbierto(false), []);

  useEffect(() => {
    window.__brosalbValoracion = true;
    const abrir = (ev: Event) => {
      const direccion = String((ev as CustomEvent<string>).detail ?? '');
      setEstimacion(null); setError('');
      setVivienda(v => ({ ...v, direccion: direccion || v.direccion }));
      setAbierto(true);
      if (direccion) {
        setBuscando(true);
        void localizar(direccion).then(r => {
          if (r) setVivienda(v => ({ ...v, cp: r.cp || v.cp, municipio: r.municipio || v.municipio }));
        }).finally(() => setBuscando(false));
      }
    };
    window.addEventListener('brosalb:valoracion', abrir);
    return () => { window.removeEventListener('brosalb:valoracion', abrir); window.__brosalbValoracion = false; };
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') cerrar(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [abierto, cerrar]);

  function calcular() {
    if (!provinciaDeCP(vivienda.cp)) { setError('Revisa el código postal: debe tener 5 cifras y ser de España.'); return; }
    const e = estimar(vivienda);
    if (!e) { setError('Revisa los metros construidos.'); return; }
    setError('');
    setEstimacion(e);
    panel.current?.scrollTo({ top: 0 });
  }

  if (!abierto) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="valoracion-titulo" onClick={cerrar} style={{ position: 'fixed', inset: 0, zIndex: 90, display: 'grid', placeItems: 'center', padding: 16, background: 'rgba(28,22,18,.6)' }}>
      <div ref={panel} tabIndex={-1} onClick={e => e.stopPropagation()} style={{ position: 'relative', width: 'min(640px, 100%)', maxHeight: 'calc(100vh - 32px)', overflowY: 'auto', padding: 'clamp(20px, 4vw, 32px)', borderRadius: 20, background: 'var(--canvas)', boxShadow: '0 30px 60px -20px rgba(0,0,0,.45)', outline: 'none' }}>
        <button type="button" aria-label="Cerrar" onClick={cerrar} style={{ position: 'absolute', top: 14, right: 14, width: 40, height: 40, display: 'grid', placeItems: 'center', border: 0, borderRadius: 10, background: 'var(--warm-1)', color: 'var(--ink)', cursor: 'pointer' }}><X size={20} /></button>
        <p className="kicker" style={{ marginBottom: 6 }}>Valoración online gratuita</p>
        <h2 id="valoracion-titulo" style={{ fontSize: 28, lineHeight: '32px', letterSpacing: '-0.04em', marginBottom: 20, paddingRight: 44 }}>
          {estimacion ? 'Valor estimado de tu vivienda' : 'Cuéntanos cómo es tu vivienda'}
        </h2>
        {estimacion
          ? <ValoracionResultado vivienda={vivienda} estimacion={estimacion} onEditar={() => setEstimacion(null)} />
          : <ValoracionFormulario vivienda={vivienda} buscando={buscando} error={error} onChange={cambiar} onSubmit={calcular} />}
      </div>
    </div>
  );
}
