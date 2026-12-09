// Valor tasado medio de la vivienda libre (€/m² construido).
// Fuente: Ministerio de Vivienda y Agenda Urbana, Estadística de Valor Tasado de Vivienda.
// Para actualizar: cambia PERIODO y los valores con la última publicación trimestral.
export const PERIODO = '2.º trimestre de 2026';

// Provincias por los dos primeros dígitos del código postal.
export const PROVINCIAS: Record<string, { nombre: string; eur: number }> = {
  '01': { nombre: 'Álava', eur: 2531 },
  '02': { nombre: 'Albacete', eur: 1236 },
  '03': { nombre: 'Alicante', eur: 2021 },
  '04': { nombre: 'Almería', eur: 1493 },
  '05': { nombre: 'Ávila', eur: 1167 },
  '06': { nombre: 'Badajoz', eur: 1029 },
  '07': { nombre: 'Illes Balears', eur: 3981 },
  '08': { nombre: 'Barcelona', eur: 3204 },
  '09': { nombre: 'Burgos', eur: 1500 },
  '10': { nombre: 'Cáceres', eur: 951 },
  '11': { nombre: 'Cádiz', eur: 2043 },
  '12': { nombre: 'Castellón', eur: 1465 },
  '13': { nombre: 'Ciudad Real', eur: 854 },
  '14': { nombre: 'Córdoba', eur: 1307 },
  '15': { nombre: 'A Coruña', eur: 1750 },
  '16': { nombre: 'Cuenca', eur: 950 },
  '17': { nombre: 'Girona', eur: 2163 },
  '18': { nombre: 'Granada', eur: 1673 },
  '19': { nombre: 'Guadalajara', eur: 1755 },
  '20': { nombre: 'Gipuzkoa', eur: 3515 },
  '21': { nombre: 'Huelva', eur: 1567 },
  '22': { nombre: 'Huesca', eur: 1493 },
  '23': { nombre: 'Jaén', eur: 913 },
  '24': { nombre: 'León', eur: 1087 },
  '25': { nombre: 'Lleida', eur: 1277 },
  '26': { nombre: 'La Rioja', eur: 1477 },
  '27': { nombre: 'Lugo', eur: 1173 },
  '28': { nombre: 'Madrid', eur: 4090 },
  '29': { nombre: 'Málaga', eur: 3084 },
  '30': { nombre: 'Región de Murcia', eur: 1350 },
  '31': { nombre: 'Navarra', eur: 1936 },
  '32': { nombre: 'Ourense', eur: 1070 },
  '33': { nombre: 'Asturias', eur: 1799 },
  '34': { nombre: 'Palencia', eur: 1128 },
  '35': { nombre: 'Las Palmas', eur: 2263 },
  '36': { nombre: 'Pontevedra', eur: 1826 },
  '37': { nombre: 'Salamanca', eur: 1504 },
  '38': { nombre: 'Santa Cruz de Tenerife', eur: 2297 },
  '39': { nombre: 'Cantabria', eur: 2122 },
  '40': { nombre: 'Segovia', eur: 1530 },
  '41': { nombre: 'Sevilla', eur: 1890 },
  '42': { nombre: 'Soria', eur: 1193 },
  '43': { nombre: 'Tarragona', eur: 1818 },
  '44': { nombre: 'Teruel', eur: 1052 },
  '45': { nombre: 'Toledo', eur: 1261 },
  '46': { nombre: 'Valencia', eur: 1980 },
  '47': { nombre: 'Valladolid', eur: 1658 },
  '48': { nombre: 'Bizkaia', eur: 3025 },
  '49': { nombre: 'Zamora', eur: 1006 },
  '50': { nombre: 'Zaragoza', eur: 1944 },
  '51': { nombre: 'Ceuta', eur: 2215 },
  '52': { nombre: 'Melilla', eur: 2165 },
};

// Municipios de más de 25.000 habitantes. Clave: código de provincia + nombre normalizado (ver normaliza()).
// Se irá completando con la tabla oficial de municipios; si un municipio no está, se usa el valor de su provincia.
export const MUNICIPIOS: Record<string, number> = {
  // Comunidad de Madrid
  '28|madrid': 5418, '28|pozuelo de alarcon': 5206, '28|majadahonda': 5006, '28|alcobendas': 4914,
  '28|las rozas de madrid': 4486, '28|tres cantos': 4391, '28|boadilla del monte': 4304,
  '28|san sebastian de los reyes': 4041, '28|alcorcon': 3562, '28|villaviciosa de odon': 3524,
  '28|rivas-vaciamadrid': 3521, '28|coslada': 3299, '28|getafe': 3272, '28|leganes': 3254,
  '28|colmenar viejo': 3115, '28|mostoles': 3075, '28|torrejon de ardoz': 3043, '28|collado villalba': 2994,
  '28|pinto': 2952, '28|alcala de henares': 2942, '28|san fernando de henares': 2929, '28|fuenlabrada': 2922,
  '28|galapagar': 2850, '28|arganda del rey': 2704, '28|valdemoro': 2681, '28|navalcarnero': 2487,
  '28|parla': 2410, '28|aranjuez': 2185,
  // Cádiz
  '11|cadiz': 3021, '11|rota': 2878, '11|san roque': 2569, '11|el puerto de santa maria': 2559,
  '11|chiclana de la frontera': 2229, '11|sanlucar de barrameda': 2065, '11|san fernando': 1963,
  '11|puerto real': 1934, '11|jerez de la frontera': 1815, '11|la linea de la concepcion': 1624,
  '11|algeciras': 1595, '11|arcos de la frontera': 1326,
};

export function normaliza(texto: string) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    // "Rozas de Madrid (Las)" -> "las rozas de madrid"
    .replace(/^(.*) \((el|la|los|las|l'|els|les|o|a|os|as)\)$/, '$2 $1');
}
