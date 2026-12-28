// Pone al final de cada sección de teoría (Fisica2Bach_UDn_*_Libro.tex) un cuadro «Ejercicios que ya puedes hacer»
// con los ejercicios del final de la unidad (ej:UDn-NN) y los PAU (pau:…) que se pueden resolver con lo visto hasta ahí.
// Cada ejercicio se asigna a la ÚLTIMA sección cuyo tema aparece en su enunciado (palabras clave de SECCIONES);
// si no aparece ninguna, a la sección POR_DEFECTO. Correcciones a mano en asignar_seccion.json  { "clave": "sec:…" }.
// Los cuadros van entre las marcas «% >>> ejercicios (pau_clm/referencias.mjs) >>>» y «% <<< ejercicios <<<»
// y se regeneran al volver a ejecutar el script.  Uso: node referencias.mjs   (antes: node convertir.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const LIBRO = path.join(AQUI, '..');
const FICH = {
  1: 'Fisica2Bach_UD1_MAS', 2: 'Fisica2Bach_UD2_Ondas', 3: 'Fisica2Bach_UD3_Optica', 4: 'Fisica2Bach_UD4_Gravitacion',
  5: 'Fisica2Bach_UD5_Electrico', 6: 'Fisica2Bach_UD6_Magnetismo', 7: 'Fisica2Bach_UD7_Cuantica', 8: 'Fisica2Bach_UD8_Nuclear',
};

// Secciones en orden y palabras clave de cada una (expresiones regulares, sin distinguir mayúsculas)
const SECCIONES = {
  1: [
    ['sec:mas-definicion', /movimiento armónico simple|\bm\.?a\.?s\.?\b|oscilador/],
    ['sec:mas-cinematica', /elongación|ecuación|posición|velocidad|aceleración|fase|amplitud|periodo|período|frecuencia|gráfica/],
    ['sec:mas-dinamica', /muelle|resorte|constante (elástica|recuperadora)|hooke|fuerza recuperadora|\bk\s*=|cuelga/],
    ['sec:mas-pendulo', /péndulo/],
    ['sec:mas-energia', /energía/],
  ],
  2: [
    ['sec:ond-concepto', /qué es una onda|transporte de energía/],
    ['sec:ond-clasificacion', /longitudinal|transversal(es)? y longitudinal|mecánica.*electromagnética/],
    ['sec:ond-velocidad', /tensión de la cuerda|densidad lineal/],
    ['sec:ond-magnitudes', /longitud de onda|frecuencia|periodo|período|número de onda/],
    ['sec:ond-ecuacion', /ecuación|función de onda|elongación|velocidad (de oscilación|transversal|máxima|de vibración)|aceleración/],
    ['sec:ond-periodicidad', /desfase|diferencia de fase|en fase|oposición de fase|distancia mínima entre dos puntos/],
    ['sec:ond-energia', /intensidad|potencia|w\/m|amortigua|absorbe/],
    ['sec:ond-sonido', /sonido|\bdb\b|decibel|nivel de (intensidad|presión)|sonor|acústic|ultrasonido|oído/],
    ['sec:ond-interferencias', /interferencia/],
    ['sec:ond-estacionarias', /estacionaria|nodo|vientre|armónico/],
    ['sec:ond-difraccion', /difracción/],
    ['sec:ond-reflexion', /reflexión|\beco\b/],
    ['sec:ond-refraccion', /refracción|snell|índice de refracción/],
    ['sec:ond-polarizacion', /polariza/],
    ['sec:ond-doppler', /doppler|se acerca|se aleja|ambulancia/],
  ],
  3: [
    ['sec:opt-naturaleza', /naturaleza de la luz|corpuscular/],
    ['sec:opt-propagacion', /índice de refracción|velocidad de (la luz|propagación)|longitud de onda|frecuencia/],
    ['sec:opt-reflexion-refraccion', /snell|refract|ángulo límite|reflexión total|lámina|prisma|dispersión|ángulo de incidencia|incide/],
    ['sec:opt-conceptos', /imagen (real|virtual)|convenio de signos|sistema óptico|paraxial/],
    ['sec:opt-dioptrio', /dioptrio|profundidad aparente|pecera|superficie esférica/],
    ['sec:opt-espejos', /espejo/],
    ['sec:opt-lentes', /lente|dioptría|convergente|divergente|potencia/],
    ['sec:opt-ojo', /\bojo|miop|hipermetrop|presbicia|gafas|visión|vista cansada/],
    ['sec:opt-instrumentos', /lupa|microscopio|telescopio|anteojo|cámara fotográfica/],
  ],
  4: [
    ['sec:grav-modelos', /geocéntric|heliocéntric|ptolomeo|copérnico/],
    ['sec:grav-kepler', /kepler|afelio|perihelio|elíptica|velocidad areolar/],
    ['sec:grav-momento', /momento angular/],
    ['sec:grav-newton', /fuerza|atracción|peso|gravitación universal/],
    ['sec:grav-campo', /campo gravitatorio|intensidad del campo|gravedad|aceleración de caída|\bg\s*=/],
    ['sec:grav-energia', /energía potencial|trabajo/],
    ['sec:grav-potencial', /potencial gravitatorio|potencial (en|creado|del campo)|equipotencial/],
    ['sec:grav-satelites', /satélite|órbita|orbital|escape|geoestacionari|energía mecánica|energía cinética|lanza|altura máxima|nave|sonda|estación espacial/],
  ],
  5: [
    ['sec:ele-carga', /electrización|cuantización de la carga/],
    ['sec:ele-coulomb', /fuerza|coulomb|equilibrio|repel|atrae/],
    ['sec:ele-campo', /campo eléctrico|intensidad del campo|líneas de campo|n\/c/],
    ['sec:ele-energia', /energía potencial|trabajo/],
    ['sec:ele-potencial', /potencial|equipotencial|placa|lámina|campo (eléctrico )?uniforme|entra con|se libera|acelera|penetra|desvía|v\/m|energía cinética/],
    ['sec:ele-gauss', /gauss|flujo|densidad (superficial|de carga|volumétrica)|plano (infinito|indefinido|cargado)|hilo (infinito|indefinido)|corteza|superficie (cerrada|gaussiana)|interior de (la|una) esfera/],
    ['sec:ele-esferas', /esfera[\s\S]*(se unen|unidas? (por|mediante)|se conectan|se ponen en contacto|conductor de capacidad|hilo conductor)|(se unen|unidas? (por|mediante)|se conectan)[\s\S]*esfera/],
  ],
  6: [
    ['sec:mag-imanes', /imán|imanes|brújula/],
    ['sec:mag-lorentz', /lorentz|fuerza magnética|electrón|protón|partícula|carga (que|en movimiento)|ion|ión/],
    ['sec:mag-movimiento', /radio|circular|trayectoria|periodo|período|ciclotrón|espectrómetro|selector|hélice|helicoidal|semicircunferencia|frecuencia/],
    ['sec:mag-laplace', /laplace|fuerza (sobre|que actúa sobre) (el|un|la|cada)? ?(hilo|conductor|cable|varilla|segmento|lado)|varilla|motor|par de fuerzas|momento.*espira/],
    ['sec:mag-creados', /(hilo|cable|conductor|corriente)e?s? (rectilíne|paralel|indefinid|infinit|largo)|campo (magnético )?creado|ampère|biot|centro de (la|una) espira|solenoide|bobina larga|se atraen|se repelen/],
    ['sec:mag-induccion', /inducción|inducid|flujo|f\.?e\.?m|fuerza electromotriz|faraday|lenz|henry|imán[\s\S]*bobina|bobina[\s\S]*(imán|amperímetro|galvanómetro|voltímetro)|voltaje/],
    ['sec:mag-aplicaciones', /alternador|transformador|generador|gira|rota|giratori|primario|secundario|corriente alterna/],
  ],
  7: [
    ['sec:cua-espectro', /onda electromagnética|espectro electromagnético|radiación (ultravioleta|infrarroja|visible)/],
    ['sec:cua-cuerpo-negro', /cuerpo negro|wien|stefan|máximo de intensidad/],
    ['sec:cua-planck', /fotón|fotones|planck|cuanto|cuántica|energía (de la radiación|de cada)|láser|emite.*w/],
    ['sec:cua-fotoelectrico', /fotoeléctric|umbral|función de trabajo|trabajo de (extracción|salida)|potencial de (frenado|detención)|fotoelectr|fotocélula|emit(e|ir|en) electrones|arrancar (un )?electr|electrones emitidos|extraer electrones|superficie metálica|potencial (de )?d|hace falta un potencial/],
    ['sec:cua-compton', /compton|se dispersa/],
    ['sec:cua-debroglie', /de broglie|longitud de onda (asociada|de de)|dualidad|onda asociada|difracción de electrones|microscopio electrónico|comportamiento ondulatorio|carácter ondulatorio|longitud de onda (de|asociada a) (un|una) (electrón|neutrón|protón|partícula|pelota)|longitud de onda[sS]*energía cinética|energía cinética[sS]*longitud de onda/],
    ['sec:cua-heisenberg', /incertidumbre|heisenberg|indeterminación/],
    ['sec:cua-relatividad', /relatividad|dilatación del tiempo|contracción de (la )?longitud|postulado/],
  ],
  8: [
    ['sec:nuc-nucleo', /isótopo|núcleo|nucleón|número másico|número atómico|radio nuclear/],
    ['sec:nuc-fuerzas', /fuerza nuclear|interacción (nuclear )?fuerte/],
    ['sec:nuc-enlace', /defecto de masa|energía de enlace|mc\^?2|mc²|equivalencia|aniquila|por nucleón|masa en energía|einstein|estabilidad|convierte[sS]*energía|energía contenida|formación de(l| su) núcleo|energía[sS]*formación/],
    ['sec:nuc-radiactividad', /radiactiv|desintegra|semivida|semidesintegración|vida media|actividad|\balfa\b|\bbeta\b|\bgamma\b|bq|becquerel|curio|datación|carbono-14|c-14|emisión/],
    ['sec:nuc-reacciones', /fisión|fusión|reacción nuclear|reactor|bombarde|central nuclear|uranio-235|u-235|fusiona/],
    ['sec:nuc-aplicaciones', /aplicaciones|medicina|radioterapia|trazador|diagnóstico|tomografía|esteriliza/],
  ],
};
const POR_DEFECTO = { 1: 'sec:mas-cinematica', 2: 'sec:ond-ecuacion', 3: 'sec:opt-reflexion-refraccion', 4: 'sec:grav-campo', 5: 'sec:ele-campo', 6: 'sec:mag-lorentz', 7: 'sec:cua-planck', 8: 'sec:nuc-radiactividad' };
const MANUAL = JSON.parse(fs.readFileSync(path.join(AQUI, 'asignar_seccion.json'), 'utf8'));

function seccion(ud, clave, txt) {
  if (MANUAL[clave]) return MANUAL[clave];
  const s = txt.replace(/\[a-zA-Z]+/g, ' ').toLowerCase(); // sin nombres de macros (ampere, milli…)
  let mejor = -1;
  SECCIONES[ud].forEach(([, re], i) => { if (new RegExp(re.source, 'i').test(s)) mejor = i; });
  return mejor >= 0 ? SECCIONES[ud][mejor][0] : POR_DEFECTO[ud];
}

// Ejercicios de cada unidad: los del final (de los ficheros *_Ejercicios.tex, con su \ejlabel) y los PAU (pau_lista.json)
const asignados = {}; // ud → sec → {ej:[], pau:[]}
const informe = [];
const pon = (ud, sec, tipo, clave, txt) => {
  ((asignados[ud] ??= {})[sec] ??= { ej: [], pau: [] })[tipo].push(clave);
  informe.push(`UD${ud}\t${sec}\t${clave}\t${txt.replace(/\s+/g, ' ').slice(0, 110)}`);
};
for (const [ud, base] of Object.entries(FICH)) {
  let t = fs.readFileSync(path.join(LIBRO, base + '_Ejercicios.tex'), 'utf8');
  t = t.split('% >>> PAU CLM')[0];
  for (const m of t.matchAll(/\\begin\{exercise\}\s*\\ejlabel\{([^}]+)\}([\s\S]*?)(\\begin\{solu\}|\\end\{exercise\})/g)) {
    pon(ud, seccion(ud, m[1], m[2]), 'ej', m[1], m[2]);
  }
}
for (const p of JSON.parse(fs.readFileSync(path.join(AQUI, 'pau_lista.json'), 'utf8'))) {
  pon(p.ud, seccion(p.ud, 'pau:' + p.clave, p.texto), 'pau', 'pau:' + p.clave, p.texto);
}
fs.writeFileSync(path.join(AQUI, 'informe_secciones.tsv'), informe.join('\n') + '\n');

// Escribe los cuadros al final de cada sección
const INI = '% >>> ejercicios (pau_clm/referencias.mjs) >>>', FIN = '% <<< ejercicios <<<';
const ordenPAU = (a, b) => b.localeCompare(a, 'es', { numeric: true }); // más recientes primero, como en la sección PAU
for (const [ud, base] of Object.entries(FICH)) {
  const f = path.join(LIBRO, base + '_Libro.tex');
  const original = fs.readFileSync(f, 'utf8'), crlf = original.includes('\r\n');
  let t = original.replace(/\r\n/g, '\n');
  // quita los cuadros anteriores
  t = t.replace(new RegExp(`\\n?${INI.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}[\\s\\S]*?${FIN}\\n`, 'g'), '');
  const ls = t.split('\n');
  const secs = SECCIONES[ud].map(s => s[0]);
  // fin de cada sección = línea anterior al siguiente \section (con o sin asterisco)
  const inicio = {};
  ls.forEach((l, i) => { const m = l.match(/^\\section\{.*\\label\{(sec:[^}]+)\}/); if (m) inicio[m[1]] = i; });
  const cortes = Object.entries(inicio).sort((a, b) => a[1] - b[1]);
  const inserciones = [];
  for (const sec of secs) {
    const a = asignados[ud]?.[sec];
    if (!a || (!a.ej.length && !a.pau.length)) continue;
    const k = cortes.findIndex(([s]) => s === sec);
    if (k < 0) throw new Error(`No encuentro ${sec} en ${base}_Libro.tex`);
    let fin = k + 1 < cortes.length ? cortes[k + 1][1] : ls.length;
    // el cuadro va antes de los comentarios «% [CURRÍCULO …]» del apartado siguiente
    while (fin > 0 && /^\s*(%.*)?$/.test(ls[fin - 1])) fin--;
    const cuerpo = [];
    if (a.ej.length) cuerpo.push('    \\ejgrupo{Ejercicios} ' + a.ej.map(c => `\\ejref{${c}}`).join(' '));
    if (a.pau.length) cuerpo.push('    \\ejgrupo{PAU} ' + a.pau.sort(ordenPAU).map(c => `\\ejref{${c}}`).join(' '));
    inserciones.push([fin, ['', INI, '\\begin{ejerciciosHasta}', ...cuerpo, '\\end{ejerciciosHasta}', FIN]]);
  }
  for (const [pos, bloque] of inserciones.sort((a, b) => b[0] - a[0])) ls.splice(pos, 0, ...bloque);
  fs.writeFileSync(f, ls.join(crlf ? '\r\n' : '\n'));
  console.log(`UD${ud}: ${inserciones.length} cuadros`);
}
