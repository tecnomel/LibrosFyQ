// Empareja los ejercicios PAU que ya tiene el libro con las preguntas de pau.json.
// Escribe emparejamiento.tsv (etiqueta, mejor pregunta, puntuaciones, segunda opción) para revisarlo.
// Correcciones a mano en emparejar_manual.json: { "pau:UD5-02": "2019-ordinaria#3" } o null (no es de un examen CLM).
import fs from 'node:fs';
import path from 'node:path';
import { AQUI, LIBRO, FICH, bloquesPAU, tokens, similitud, textoPregunta } from './comun.mjs';

const datos = JSON.parse(fs.readFileSync(path.join(AQUI, 'pau.json'), 'utf8'));
const preg = [];
for (const [ex, e] of Object.entries(datos)) e.preguntas.forEach((q, i) => preg.push({ id: `${ex}#${i}`, tok: tokens(textoPregunta(q)), q }));

const filas = [];
for (const [ud, f] of Object.entries(FICH)) {
  const txt = fs.readFileSync(path.join(LIBRO, f), 'utf8');
  for (const b of bloquesPAU(txt)) {
    const t = tokens(b.enun);
    const r = preg.map(p => ({ id: p.id, ...similitud(t, p.tok) })).sort((x, y) => (y.cont + y.jac) - (x.cont + x.jac));
    filas.push([ud, b.label, r[0].id, r[0].cont.toFixed(2), r[0].jac.toFixed(2), r[1].id, r[1].cont.toFixed(2), r[1].jac.toFixed(2), t.length,
      b.enun.replace(/\\ejlabel\{[^}]*\}/, '').replace(/\s+/g, ' ').slice(20, 140)].join('\t'));
  }
}
fs.writeFileSync(path.join(AQUI, 'emparejamiento.tsv'), filas.join('\n') + '\n');
console.log(filas.length, 'ejercicios');
