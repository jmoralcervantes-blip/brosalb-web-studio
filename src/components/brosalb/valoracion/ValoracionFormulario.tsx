import type { FormEvent } from 'react';
import type { Vivienda } from '@/lib/valoracion';

type Props = {
  vivienda: Vivienda;
  buscando: boolean;
  error: string;
  onChange: (cambios: Partial<Vivienda>) => void;
  onSubmit: () => void;
};

// Paso 1: datos básicos de la vivienda.
export function ValoracionFormulario({ vivienda: v, buscando, error, onChange, onSubmit }: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit();
  }
  const check = (campo: 'ascensor' | 'terraza' | 'garaje' | 'trastero' | 'piscina', texto: string) => (
    <label style={{ flexDirection: 'row', alignItems: 'center', gap: 8, fontSize: 15 }}>
      <input type="checkbox" checked={v[campo]} onChange={e => onChange({ [campo]: e.target.checked })} style={{ width: 18, minHeight: 18, height: 18, padding: 0, boxShadow: 'none', accentColor: 'var(--blue)' }} />
      {texto}
    </label>
  );

  return (
    <form className="contact-form" onSubmit={submit}>
      <label><span className="field-label">Dirección</span>
        <input value={v.direccion} onChange={e => onChange({ direccion: e.target.value })} placeholder="Calle, número y ciudad" autoComplete="street-address" />
      </label>
      <div className="form-row">
        <label><span className="field-label">Código postal <b aria-hidden="true">*</b></span>
          <input value={v.cp} onChange={e => onChange({ cp: e.target.value.replace(/\D/g, '').slice(0, 5) })} inputMode="numeric" placeholder={buscando ? 'Buscando…' : '28001'} required pattern="\d{5}" autoComplete="postal-code" />
        </label>
        <label><span className="field-label">Municipio</span>
          <input value={v.municipio} onChange={e => onChange({ municipio: e.target.value })} placeholder={buscando ? 'Buscando…' : 'Madrid'} autoComplete="address-level2" />
        </label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Tipo de vivienda</span>
          <select value={v.tipo} onChange={e => onChange({ tipo: e.target.value as Vivienda['tipo'] })}>
            <option value="piso">Piso</option>
            <option value="atico">Ático</option>
            <option value="bajo">Bajo</option>
            <option value="casa">Casa o chalet</option>
          </select>
        </label>
        <label><span className="field-label">Metros construidos <b aria-hidden="true">*</b></span>
          <input type="number" min={15} max={2000} value={v.m2 || ''} onChange={e => onChange({ m2: Number(e.target.value) })} placeholder="90" required inputMode="numeric" />
        </label>
      </div>
      <div className="form-row">
        <label><span className="field-label">Habitaciones</span>
          <select value={v.habitaciones} onChange={e => onChange({ habitaciones: e.target.value })}>
            {['1', '2', '3', '4', '5 o más'].map(h => <option key={h} value={h}>{h}</option>)}
          </select>
        </label>
        <label><span className="field-label">Estado</span>
          <select value={v.estado} onChange={e => onChange({ estado: e.target.value as Vivienda['estado'] })}>
            <option value="reformar">Para reformar</option>
            <option value="bueno">Buen estado</option>
            <option value="reformado">Reformado</option>
            <option value="nuevo">Obra nueva</option>
          </select>
        </label>
      </div>
      {v.tipo === 'piso' && (
        <div className="form-row">
          <label><span className="field-label">Planta</span>
            <input type="number" min={0} max={40} value={v.planta} onChange={e => onChange({ planta: Number(e.target.value) })} inputMode="numeric" />
          </label>
          <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 14 }}>{check('ascensor', 'Tiene ascensor')}</div>
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 20px' }}>
        {check('terraza', 'Terraza')}
        {check('garaje', 'Garaje')}
        {check('trastero', 'Trastero')}
        {check('piscina', 'Piscina')}
      </div>
      {error && <p role="alert" className="form-error">{error}</p>}
      <button type="submit" className="btn btn-primary send-button">Calcular valoración</button>
    </form>
  );
}
