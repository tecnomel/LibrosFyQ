// Organiza la sección «Ejercicios PAU» de cada unidad (Quimica2Bach_UDn_*_Ejercicios.tex):
//   1. Identifica el examen de cada ejercicio PAU del libro (emparejamiento.tsv + emparejar_manual.json) y le pone
//      \pauorigen{año}{convocatoria} y una línea «% pau-id: 2024-ordinaria#3» (índice de la pregunta en pau.json).
//   2. Elimina los ejercicios repetidos (la misma pregunta de examen dos veces en el libro) y cambia sus \ejref
//      en la teoría por la etiqueta del que se conserva.
//   3. Añade las preguntas de pau.json que no están en el libro (etiqueta pau:<año><o|e|m|r1|r2>-<n.º><opción>).
//   4. Ordena los ejercicios de cada unidad de los más recientes a los más antiguos.
// Es idempotente: los ejercicios que ya tienen «% pau-id:» no se vuelven a emparejar.
// Uso: node extraer.mjs <WebFyQ> && node emparejar.mjs && node organizar.mjs [--seco]
import fs from 'node:fs';
import path from 'node:path';
import { AQUI, LIBRO, FICH, bloquesPAU, convocatoria } from './comun.mjs';
import { nodo, plano } from './tex.mjs';

const SECO = process.argv.includes('--seco');
const datos = JSON.parse(fs.readFileSync(path.join(AQUI, 'pau.json'), 'utf8'));
const leeJSON = f => fs.existsSync(path.join(AQUI, f)) ? JSON.parse(fs.readFileSync(path.join(AQUI, f), 'utf8')) : {};
const MANUAL = leeJSON('emparejar_manual.json');      // etiqueta → id | [id, id…] | null
const REPETIDAS = leeJSON('repetidas.json');           // id antiguo → id que se conserva (misma pregunta en dos exámenes)
const ASIGNAR = leeJSON('asignar_unidad.json');        // id → unidad (para preguntas nuevas)
const PARTES = new Set(leeJSON('partes.json').etiquetas ?? []); // ejercicios que son partes de una misma pregunta (no son repetidos)
delete MANUAL._comentario; delete REPETIDAS._comentario; delete ASIGNAR._comentario;
const AUTO = Object.fromEntries(fs.readFileSync(path.join(AQUI, 'emparejamiento.tsv'), 'utf8').trim().split('\n')
  .map(l => l.split('\t')).map(c => [c[1], c[2]]));

const preg = id => { const [ex, i] = id.split('#'); return datos[ex].preguntas[+i]; };
const canon = id => REPETIDAS[id] ?? id;
// Otras convocatorias en que salió la misma pregunta
const tambien = id => Object.entries(REPETIDAS).filter(([, v]) => v === id).map(([k]) => k);

// ---------- unidad de cada pregunta ----------
function unidad(id, q = preg(id)) {
  if (id in ASIGNAR) return ASIGNAR[id];
  if (Array.isArray(q.bloque)) return Math.max(...q.bloque.map(b => unidad('', { ...q, bloque: b })));
  const s = plano([q.enunciado, (q.apartados ?? []).map(a => a?.texto ?? a)]);
  switch (q.bloque) {
    case 'estructura':
      return /ionizaci|electronegativ|radio|afinidad|period|grupo|tabla periódica|metál|carácter/i.test(s) ? 2 : 1;
    case 'enlace': return 3;
    case 'termoquimica': return 4;
    case 'cinetica': return 5;
    case 'equilibrio': case 'solubilidad': return 6;
    case 'acidobase': return 7;
    case 'redox': return 8;
    case 'organica': case 'formulacion': return 9;
    default: throw new Error('bloque ' + q.bloque);
  }
}

// ---------- orden y origen ----------
function claveOrden(id) {
  const [ex, i] = id.split('#');
  const c = convocatoria(ex);
  return [-c.anio, c.orden, +i];
}
const cmp = (a, b) => { for (let k = 0; k < 3; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; };
const conv = ex => convocatoria(ex);
function origen(ids) {
  // ids: preguntas de las que sale el ejercicio (normalmente una). La principal es la más reciente.
  const todas = [...new Set(ids.flatMap(id => [canon(id), ...tambien(canon(id))]))].sort((a, b) => cmp(claveOrden(a), claveOrden(b)));
  const [p, ...resto] = todas;
  const cp = conv(p.split('#')[0]);
  const tb = resto.map(id => { const c = conv(id.split('#')[0]); return `${c.anio} (${c.nombre})`; });
  return `\\pauorigen${tb.length ? `[también ${tb.join(', ')}]` : ''}{${cp.anio}}{${cp.nombre}}`;
}

// ---------- conversión de una pregunta nueva ----------
const ind = (s, n) => s.split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');
function etiquetaNueva(id, usadas) {
  const [ex, i] = id.split('#');
  const q = preg(id);
  const c = conv(ex);
  let base = `pau:${c.anio}${c.c}-${q.n ?? +i + 1}${q.opcion ?? ''}`;
  let lab = base, k = 1;
  while (usadas.has(lab)) lab = base + 'abcdefgh'[k++ - 1];
  usadas.add(lab);
  return lab;
}
function ejercicioNuevo(id, lab) {
  const q = preg(id);
  const ctx = {}, sol = { sol: true };
  const p = [`\\ejlabel{${lab}}\n% pau-id: ${id}\n${origen([id])}`];
  if (q.titulo) p.push(`\\textit{${q.titulo}}`);
  p.push(nodo(q.enunciado, ctx));
  if (q.tabla) p.push(nodo({ t: 'tabla', ...q.tabla }, ctx));
  if (q.apartados?.length) {
    p.push(['\\begin{enumerate}[label=\\letraminuscula]',
      ...q.apartados.map(a => ind('\\item ' + nodo(a?.texto ?? a, ctx).replace(/^\s+/, ''), 4)),
      '\\end{enumerate}'].join('\n'));
  }
  if (q.datos) p.push('\\textit{Datos:} ' + nodo(q.datos, ctx));
  const s = nodo(q.solucion, sol);
  if (s) p.push(['\\begin{solu}', ind(s, 4), '\\end{solu}'].join('\n'));
  return ['\\begin{exerciseEVAU}', ind(p.filter(Boolean).join('\n\n'), 4), '\\end{exerciseEVAU}'].join('\n');
}

// ---------- 1. ejercicios del libro ----------
const fich = {}, ejercicios = [];
for (const [ud, f] of Object.entries(FICH)) {
  const txt = fs.readFileSync(path.join(LIBRO, f), 'utf8');
  const eol = txt.includes('\r\n') ? '\r\n' : '\n';
  const t = txt.replace(/\r\n/g, '\n');
  const bs = bloquesPAU(t);
  const m = /\\(sub)?section\{Ejercicios PAU[^}]*\}[^\n]*\n/.exec(t);
  if (!m || m.index > bs[0].ini) throw new Error('No encuentro la sección PAU en ' + f);
  fich[ud] = { f, eol, antes: t.slice(0, m.index + m[0].length), despues: t.slice(bs.at(-1).fin) };
  bs.forEach((b, k) => {
    // comentarios que preceden al ejercicio (cabeceras «% EJERCICIO: …»): van con él
    let previo = t.slice(k ? bs[k - 1].fin : m.index + m[0].length, b.ini).trim();
    if (!k) previo = previo.replace(/^(Ejercicios de las pruebas[\s\S]*?antiguos\.)/, '').trim(); // introducción de una pasada anterior
    previo = previo.split('\n').filter(l => /^\s*%/.test(l) && !/^\s*%\s*AÑO \d+\s*$/.test(l)).join('\n');
    let ids;
    const pid = /% pau-id: ([^\n]+)/.exec(b.texto);
    if (pid) ids = pid[1].trim().split(/\s*\+\s*/);
    else if (b.label in MANUAL) ids = MANUAL[b.label] == null ? null : [].concat(MANUAL[b.label]);
    else ids = [AUTO[b.label]];
    ejercicios.push({ ud: +ud, label: b.label, texto: b.texto, previo, ids, orden: ejercicios.length });
  });
}

// ---------- 2. repetidos ----------
const porPregunta = {};
for (const e of ejercicios) if (e.ids) for (const id of e.ids) (porPregunta[canon(id)] ??= []).push(e);
const quitar = new Map(); // etiqueta eliminada → etiqueta que se conserva
const largoSol = e => (e.texto.split('\\begin{solu}')[1] ?? '').replace(/\s+/g, ' ').length;
for (const [id, es] of Object.entries(porPregunta)) {
  const vivos = es.filter(e => !quitar.has(e.label));
  if (vivos.length < 2 || vivos.every(e => PARTES.has(e.label))) continue;
  const casa = unidad(id);
  vivos.sort((a, b) => ((b.ud === casa) - (a.ud === casa)) || (largoSol(b) - largoSol(a)) || (a.orden - b.orden));
  const [queda, ...fuera] = vivos;
  for (const e of fuera) {
    // si el eliminado cubría además otra pregunta (ejercicio combinado), no se elimina
    if (e.ids.length > 1) continue;
    quitar.set(e.label, queda.label);
  }
}

// ---------- 3. preguntas que faltan ----------
const cubiertas = new Set(ejercicios.filter(e => e.ids && !quitar.has(e.label)).flatMap(e => e.ids.map(canon)));
const usadas = new Set(ejercicios.map(e => e.label));
const nuevos = [];
for (const [ex, e] of Object.entries(datos)) e.preguntas.forEach((q, i) => {
  const id = `${ex}#${i}`;
  if (canon(id) !== id || cubiertas.has(id)) return;
  const lab = etiquetaNueva(id, usadas);
  nuevos.push({ ud: unidad(id), label: lab, texto: ejercicioNuevo(id, lab), previo: '', ids: [id], nuevo: true });
});

// ---------- 4. preparar el texto de los ejercicios existentes ----------
function actualizar(e) {
  let t = e.texto;
  if (!e.ids || /% pau-id:/.test(t)) return t;
  // quita las marcas de año antiguas al principio del enunciado: \textbf{Año 2022}. / \textbf{ 2018 } / \textbf{2018 (continuación)}.
  t = t.replace(/(\\ejlabel\{[^}]*\}\s*)\\textbf\{\s*(?:Año\s+)?\d{4}\s*(\(continuación\))?\s*\}\.?[ \t]*/, (m, a, cont) => a + (cont ? '\\textit{(Continuación del ejercicio anterior.)} ' : ''));
  t = t.replace(/(\\ejlabel\{[^}]*\})/, `$1\n    % pau-id: ${e.ids.join(' + ')}\n    ${origen(e.ids)}\n`);
  return t.replace(/\n\s*\n(\s*\n)+/g, '\n\n');
}

// ---------- 5. escribir ----------
const INTRO = [
  'Ejercicios de las pruebas de acceso a la universidad de Castilla-La Mancha (Selectividad/PAU 2000-2009, PAEG 2010-2016,',
  'EvAU 2017-2024 y PAU desde 2025, con los exámenes de reserva y los modelos 2020 y 2027).',
  'Van de los más recientes a los más antiguos.',
].join('\n');
const resumen = [];
for (const [ud, F] of Object.entries(fich)) {
  const lista = [...ejercicios.filter(e => e.ud === +ud && !quitar.has(e.label)), ...nuevos.filter(e => e.ud === +ud)];
  const clave = e => e.ids ? e.ids.map(canon).map(claveOrden).sort(cmp)[0] : [-0, 9, 0];
  lista.sort((a, b) => cmp(clave(a), clave(b)) || ((a.orden ?? 1e9) - (b.orden ?? 1e9)));
  const cuerpo = lista.map(e => (e.previo ? e.previo + '\n' : '') + (e.nuevo ? e.texto : actualizar(e))).join('\n\n');
  const txt = F.antes + '\n' + INTRO + '\n\n' + cuerpo + F.despues;
  if (!SECO) fs.writeFileSync(path.join(LIBRO, F.f), F.eol === '\r\n' ? txt.replace(/\n/g, '\r\n') : txt);
  const n0 = ejercicios.filter(e => e.ud === +ud).length;
  resumen.push(`UD${ud}: ${n0} en el libro, ${ejercicios.filter(e => e.ud === +ud && quitar.has(e.label)).length} repetidos quitados, ${nuevos.filter(e => e.ud === +ud).length} nuevos → ${lista.length}`);
}
console.log(resumen.join('\n'));
console.log('Sin examen identificado:', ejercicios.filter(e => !e.ids).map(e => e.label).join(', ') || 'ninguno');
console.log('Repetidos quitados:', [...quitar].map(([a, b]) => `${a}→${b}`).join(', '));

// ---------- 6. \ejref de los eliminados en la teoría ----------
const cambios = [...quitar];
for (const f of fs.readdirSync(LIBRO).filter(f => f.endsWith('.tex') && !f.includes('_Ejercicios'))) {
  const p = path.join(LIBRO, f);
  let t = fs.readFileSync(p, 'utf8');
  const t0 = t;
  for (const [a, b] of cambios) t = t.split(`\\ejref{${a}}`).join(`\\ejref{${b}}`);
  if (t === t0) continue;
  // dentro de cada cuadro, una misma referencia solo una vez (se juntan los apartados)
  t = t.replace(/\\begin\{ejerciciosHasta\}[\s\S]*?\\end\{ejerciciosHasta\}/g, caja => {
    const RE = /([ \t]*)\\ejref\{([^}]*)\}(\[([^\]]*)\])?([ \t]*\r?\n)?/g;
    const aps = new Map(); // etiqueta → Set de apartados (null = todo el ejercicio)
    for (const [, , lab, , ap] of caja.matchAll(RE)) {
      const prev = aps.has(lab) ? aps.get(lab) : undefined;
      if (prev === null || ap == null) aps.set(lab, prev === undefined && ap != null ? new Set(ap.split(/\s*,\s*/)) : null);
      else aps.set(lab, new Set([...(prev ?? []), ...ap.split(/\s*,\s*/)]));
    }
    const hecho = new Set();
    return caja.replace(RE, (m, sp, lab, _o, ap, fin) => {
      if (hecho.has(lab)) return '';
      hecho.add(lab);
      const s = aps.get(lab);
      return `${sp}\\ejref{${lab}}${s ? `[${[...s].sort().join(', ')}]` : ''}${fin ?? ''}`;
    });
  });
  if (!SECO) fs.writeFileSync(p, t);
  console.log('Referencias cambiadas en', f);
}
fs.writeFileSync(path.join(AQUI, 'organizar_informe.json'), JSON.stringify({
  quitados: Object.fromEntries(quitar),
  nuevos: nuevos.map(e => ({ ud: e.ud, label: e.label, id: e.ids[0] })),
  libro: ejercicios.map(e => ({ ud: e.ud, label: e.label, ids: e.ids })),
}, null, 1));
