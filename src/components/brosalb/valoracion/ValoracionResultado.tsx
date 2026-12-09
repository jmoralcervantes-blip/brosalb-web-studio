import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { PERIODO } from '@/lib/valoracion-datos';
import { euros, type Estimacion, type Vivienda } from '@/lib/valoracion';
import { enviarWeb3Forms } from '@/lib/web3forms';

const ESTADOS = { reformar: 'Para reformar', bueno: 'Buen estado', reformado: 'Reformado', nuevo: 'Obra nueva' } as const;
const TIPOS = { piso: 'Piso', atico: 'Ático', bajo: 'Bajo', casa: 'Casa o chalet' } as const;

type Props = { vivienda: Vivienda; estimacion: Estimacion; onEditar: () => void };

// Paso 2: rango estimado y, después, opción de pedir una valoración precisa u oferta.
export function ValoracionResultado({ vivienda: v, estimacion: e, onEditar }: Props) {
  const albacete = v.cp.startsWith('02');
  const opciones = ['Quiero venderla', 'Me interesa que me la compréis', 'Quiero alquilarla', ...(albacete ? ['Quiero reformarla'] : []), 'Solo quería saber el precio'];
  const [estado, setEstado] = useState<'form' | 'enviando' | 'ok'>('form');
  const [error, setError] = useState('');

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    if (String(f.get('website') ?? '')) { setEstado('ok'); return; } // antispam
    const nombre = String(f.get('nombre') ?? '').trim();
    const telefono = String(f.get('telefono') ?? '').trim();
    const email = String(f.get('email') ?? '').trim();
    if (!nombre || (!telefono && !email)) { setError('Escribe tu nombre y un teléfono o email.'); return; }
    setEstado('enviando'); setError('');
    const extras = (['terraza', 'garaje', 'trastero', 'piscina'] as const).filter(k => v[k]).join(', ') || '—';
    const ok = await enviarWeb3Forms({
      subject: `BROSALB · Valoración online: ${v.municipio || e.provincia} (${euros(e.min)} – ${euros(e.max)})`,
      ...(email ? { replyto: email } : {}),
      Nombre: nombre,
      'Teléfono': telefono || '—',
      Email: email || '—',
      'Le interesa': String(f.get('interes') ?? '—'),
      'Dirección': v.direccion || '—',
      'Código postal': v.cp,
      Municipio: v.municipio || '—',
      Tipo: TIPOS[v.tipo],
      'Metros construidos': String(v.m2),
      Habitaciones: v.habitaciones,
      Estado: ESTADOS[v.estado],
      Planta: v.tipo === 'piso' ? `${v.planta}${v.ascensor ? ' con ascensor' : ' sin ascensor'}` : '—',
      Extras: extras,
      'Acepta contacto de colaboradores': f.get('colaboradores') ? 'Sí' : 'No',
      'Rango mostrado': `${euros(e.min)} – ${euros(e.max)} (${euros(e.eurM2)}/m² de ${e.fuente === 'municipio' ? e.zona : `la provincia de ${e.provincia}`})`,
    }).catch(() => false);
    if (ok) setEstado('ok');
    else { setEstado('form'); setError('No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.'); }
  }

  return (
    <div>
      <div style={{ padding: 24, borderRadius: 16, background: 'var(--warm-2)', textAlign: 'center' }}>
        <p className="kicker" style={{ marginBottom: 6 }}>Valor estimado</p>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 6vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
          {euros(e.min)} – {euros(e.max)}
        </p>
        <p style={{ marginTop: 10, fontSize: 14, lineHeight: '20px', color: 'var(--body)' }}>
          {TIPOS[v.tipo]} de {v.m2} m² · {ESTADOS[v.estado].toLowerCase()} · {v.municipio || e.provincia}
        </p>
      </div>
      <p style={{ marginTop: 14, fontSize: 13, lineHeight: '19px', color: 'var(--brown)' }}>
        Calculado con el valor tasado medio de {e.fuente === 'municipio' ? e.zona : `la provincia de ${e.provincia}`} ({euros(e.eurM2)}/m², Ministerio de Vivienda, {PERIODO}) y las características que nos has indicado.
        Es una estimación orientativa, no una tasación oficial: el precio real depende de la calle, la orientación, las vistas y el estado concreto.{' '}
        <button type="button" onClick={onEditar} style={{ padding: 0, border: 0, background: 'none', color: 'var(--blue)', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}>Cambiar datos</button>
      </p>

      <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--divider)' }}>
        {estado === 'ok' ? (
          <div role="status" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <CheckCircle2 size={28} style={{ color: 'var(--green)', flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: 18, fontWeight: 500 }}>Recibido. Te contactamos en menos de 24 horas.</p>
              <p style={{ marginTop: 4, fontSize: 15, color: 'var(--body)' }}>Revisaremos tu vivienda con datos de la zona y te diremos un precio más ajustado.</p>
            </div>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <div>
              <p style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.03em' }}>¿Quieres una valoración precisa?</p>
              <p style={{ marginTop: 4, fontSize: 15, color: 'var(--body)' }}>Gratis y sin compromiso. Dinos qué te interesa y te llamamos.</p>
            </div>
            <label><span className="field-label">¿Qué te interesa?</span>
              <select name="interes" defaultValue={opciones[0]}>
                {opciones.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
            <label><span className="field-label">Nombre <b aria-hidden="true">*</b></span><input name="nombre" autoComplete="name" required maxLength={100} /></label>
            <div className="form-row">
              <label><span className="field-label">Teléfono</span><input name="telefono" type="tel" autoComplete="tel" maxLength={30} /></label>
              <label><span className="field-label">Email</span><input name="email" type="email" autoComplete="email" maxLength={255} /></label>
            </div>
            <div className="honeypot" aria-hidden="true"><label>Deja este campo vacío<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <label style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, fontSize: 14, lineHeight: '20px', color: 'var(--body)' }}>
              <input type="checkbox" name="colaboradores" style={{ width: 18, minHeight: 18, height: 18, marginTop: 1, padding: 0, flexShrink: 0, boxShadow: 'none', accentColor: 'var(--blue)' }} />
              <span>Si no podemos atenderte directamente, acepto que BROSALB pase mis datos y los de la vivienda a una inmobiliaria o empresa de reformas colaboradora de mi zona para que me contacte. Es opcional.</span>
            </label>
            <p className="privacy-note">Usamos tus datos para responderte sobre esta vivienda y, solo si marcas la casilla anterior, para pasarlos a un colaborador. Puedes retirar ese permiso cuando quieras. Consulta la <Link to="/politica-de-privacidad">Política de privacidad</Link>.</p>
            {error && <p role="alert" className="form-error">{error}</p>}
            <button type="submit" className="btn btn-primary send-button" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Quiero una valoración precisa'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
