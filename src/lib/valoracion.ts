import { MUNICIPIOS, PROVINCIAS, normaliza } from './valoracion-datos';

export type Estado = 'reformar' | 'bueno' | 'reformado' | 'nuevo';
export type Tipo = 'piso' | 'atico' | 'bajo' | 'casa';

export type Vivienda = {
  direccion: string;
  cp: string;
  municipio: string;
  tipo: Tipo;
  m2: number;
  habitaciones: string;
  estado: Estado;
  planta: number;
  ascensor: boolean;
  terraza: boolean;
  garaje: boolean;
  trastero: boolean;
  piscina: boolean;
};

export type Estimacion = {
  min: number;
  max: number;
  eurM2: number;
  fuente: 'municipio' | 'provincia';
  zona: string;
  provincia: string;
};

const ESTADO: Record<Estado, number> = { reformar: 0.85, bueno: 1, reformado: 1.08, nuevo: 1.15 };
const TIPO: Record<Tipo, number> = { piso: 1, atico: 1.05, bajo: 0.95, casa: 1 };

export function provinciaDeCP(cp: string) {
  return PROVINCIAS[cp.trim().slice(0, 2)];
}

// Estimación orientativa: €/m² de la zona × superficie × ajustes por estado, tipo y extras.
export function estimar(v: Vivienda): Estimacion | null {
  const cp = v.cp.trim();
  const prov = provinciaDeCP(cp);
  if (!/^\d{5}$/.test(cp) || !prov || !(v.m2 > 10)) return null;
  const muni = MUNICIPIOS[`${cp.slice(0, 2)}|${normaliza(v.municipio)}`];
  const eurM2 = muni ?? prov.eur;

  let factor = ESTADO[v.estado] * TIPO[v.tipo];
  if (v.tipo === 'piso' && v.planta >= 2 && !v.ascensor) factor *= 0.92;
  if (v.terraza) factor *= 1.03;
  if (v.garaje) factor *= 1.04;
  if (v.trastero) factor *= 1.01;
  if (v.piscina) factor *= 1.03;

  const centro = eurM2 * v.m2 * factor;
  const margen = muni ? 0.1 : 0.15; // con dato de provincia el rango es más amplio
  const redondea = (n: number) => Math.round(n / 1000) * 1000;
  return {
    min: redondea(centro * (1 - margen)),
    max: redondea(centro * (1 + margen)),
    eurM2,
    fuente: muni ? 'municipio' : 'provincia',
    zona: muni ? v.municipio.trim() : prov.nombre,
    provincia: prov.nombre,
  };
}

// Busca la dirección en OpenStreetMap (Nominatim) para rellenar código postal y municipio.
export async function localizar(direccion: string): Promise<{ cp: string; municipio: string } | null> {
  if (direccion.trim().length < 4) return null;
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=es&limit=1&accept-language=es&q=${encodeURIComponent(direccion)}`;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;
    const [r] = (await res.json()) as { address?: Record<string, string> }[];
    const a = r?.address;
    if (!a) return null;
    return { cp: a.postcode ?? '', municipio: a.city ?? a.town ?? a.village ?? a.municipality ?? '' };
  } catch {
    return null;
  }
}

export const euros = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
