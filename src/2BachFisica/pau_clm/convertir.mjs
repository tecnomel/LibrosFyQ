// Genera la sección «Ejercicios PAU CLM» de cada unidad a partir de pau.json (salida de extraer.mjs).
// La sección se escribe al final de cada Fisica2Bach_UDn_*_Ejercicios.tex, entre las marcas
//   % >>> PAU CLM (generado por pau_clm/convertir.mjs: no editar a mano) >>>   y   % <<< PAU CLM <<<
// así que se puede regenerar sin tocar el resto del fichero. Las preguntas que no encajan en ninguna
// unidad irían a Fisica2Bach_PAU_CLM_Otros.tex (UD 0 en ASIGNAR).
// Uso: node convertir.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { nodo, texto, tabla, plano } from './tex.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const LIBRO = path.join(AQUI, '..');
const datos = JSON.parse(fs.readFileSync(path.join(AQUI, 'pau.json'), 'utf8'));

const FICH = {
  1: 'Fisica2Bach_UD1_MAS_Ejercicios.tex', 2: 'Fisica2Bach_UD2_Ondas_Ejercicios.tex',
  3: 'Fisica2Bach_UD3_Optica_Ejercicios.tex', 4: 'Fisica2Bach_UD4_Gravitacion_Ejercicios.tex',
  5: 'Fisica2Bach_UD5_Electrico_Ejercicios.tex', 6: 'Fisica2Bach_UD6_Magnetismo_Ejercicios.tex',
  7: 'Fisica2Bach_UD7_Cuantica_Ejercicios.tex', 8: 'Fisica2Bach_UD8_Nuclear_Ejercicios.tex',
};
// Cambios manuales de unidad: clave → UD (0 = sin unidad, va a Fisica2Bach_PAU_CLM_Otros.tex)
const ASIGNAR = JSON.parse(fs.readFileSync(path.join(AQUI, 'asignar_unidad.json'), 'utf8'));

function unidad(clave, q) {
  if (clave in ASIGNAR) return ASIGNAR[clave];
  // varias partes de bloques distintos: la unidad más avanzada (p. ej. péndulo + gravitatorio → UD4)
  if (Array.isArray(q.bloque)) return Math.max(...q.bloque.map(b => unidad('', { ...q, bloque: b })));
  const s = plano([q.enunciado, q.apartados]);
  switch (q.bloque) {
    case 'ondas': return !/onda/i.test(s) && /muelle|resorte|péndulo|oscila|armónico simple|\bMAS\b/i.test(s) ? 1 : 2;
    case 'optica': return 3;
    case 'gravitatorio': return 4;
    case 'electrico': return 5;
    case 'magnetico': case 'induccion': return 6;
    case 'cuantica': return 7;
    case 'nuclear': case 'relatividad': return 8;
    default: return 0;
  }
}

const CONV = { o: 'ordinaria', e: 'extraordinaria', m: 'modelo' };
const ind = (s, n) => s.split('\n').map(l => (l ? ' '.repeat(n) + l : l)).join('\n');

function ejercicio(clave, anio, conv, q) {
  const ctx = {}, sol = { sol: true };
  const p = [];
  p.push(`\\ejlabel{pau:${clave}}\n\\pauorigen{${anio}}{${CONV[conv]}}`);
  p.push(nodo(q.enunciado, ctx));
  if (q.tabla) p.push(tabla(q.tabla, ctx));
  if (q.apartados && q.apartados.length) {
    p.push(['\\begin{enumerate}[label=\\letraminuscula]',
      ...q.apartados.map(a => ind('\\item ' + nodo(a.texto, ctx).replace(/^\s+/, ''), 4)),
      '\\end{enumerate}'].join('\n'));
  }
  if (q.datos) p.push('\\textit{Datos:} ' + nodo(q.datos, ctx));
  const s = nodo(q.solucion, sol);
  if (s) p.push(['\\begin{soluEVAU}', ind(s, 4), '\\end{soluEVAU}'].join('\n'));
  return ['\\begin{exerciseEVAU}', ind(p.filter(Boolean).join('\n\n'), 4), '\\end{exerciseEVAU}'].join('\n');
}

const porUD = {};
const lista = [];
const examenes = Object.keys(datos).sort((a, b) => b.localeCompare(a)); // más recientes primero
for (const ex of examenes) {
  const [anio, c] = ex.split('-');
  const conv = c[0];
  // «Elegir 2 de las siguientes cuestiones» con cuestiones de temas distintos: cada una por separado
  const preguntas = [];
  datos[ex].preguntas.forEach((q, i) => {
    if (Array.isArray(q.bloque) && /^Elegir/.test(plano(q.enunciado)) && q.apartados?.length === q.bloque.length) {
      const trozos = String(q.solucion).split(/\*\*([a-z])\)\*\*\s*/).slice(1); // [letra, texto, letra, texto…]
      q.apartados.forEach((a, j) => preguntas.push([`${i + 1}${'abcdefgh'[j]}`, {
        n: q.n, bloque: q.bloque[j], enunciado: a.texto, solucion: (trozos[2 * j + 1] ?? '').trim(),
      }]));
    } else preguntas.push([String(i + 1), q]);
  });
  preguntas.forEach(([num, q]) => {
    const clave = `${anio}${conv}-${num}`;
    const ud = unidad(clave, q);
    (porUD[ud] ??= []).push(ejercicio(clave, anio, conv, q));
    lista.push({ clave, ud, bloque: q.bloque, n: q.n, texto: plano([q.enunciado, q.apartados]).replace(/\s+/g, ' '), sol: plano(q.solucion).replace(/\s+/g, ' ') });
  });
}
fs.writeFileSync(path.join(AQUI, 'pau_lista.json'), JSON.stringify(lista, null, 1));

const INI = '% >>> PAU CLM (generado por pau_clm/convertir.mjs: no editar a mano) >>>';
const FIN = '% <<< PAU CLM <<<';
const cabecera = ud => [
  INI,
  '',
  `\\section{Ejercicios PAU CLM}\\label{sec:pau-UD${ud}}`,
  '',
  'Ejercicios de las pruebas de acceso a la universidad de Castilla-La Mancha (PAEG, EvAU y PAU) de los cursos 2009/2010',
  'a 2025/2026 y del modelo 2027, con las soluciones de los criterios de corrección. Van de los más recientes a los más antiguos.',
  '',
].join('\n');

for (const [ud, fich] of Object.entries(FICH)) {
  const f = path.join(LIBRO, fich);
  let txt = fs.readFileSync(f, 'utf8');
  const a = txt.indexOf(INI);
  if (a >= 0) txt = txt.slice(0, a).replace(/\s+$/, '\n');
  const ejs = porUD[ud] ?? [];
  txt += '\n' + cabecera(ud) + '\n' + ejs.join('\n\n') + '\n\n' + FIN + '\n';
  fs.writeFileSync(f, txt);
  console.log(`UD${ud}: ${ejs.length} ejercicios PAU`);
}
const otros = path.join(LIBRO, 'Fisica2Bach_PAU_CLM_Otros.tex');
if (porUD[0]?.length) {
  fs.writeFileSync(otros, [
    '%! Ejercicios PAU CLM que no corresponden a ninguna unidad del libro (generado por pau_clm/convertir.mjs)',
    '', '\\section{Ejercicios PAU CLM de otros temas}\\label{sec:pau-otros}', '', porUD[0].join('\n\n'), ''].join('\n'));
  console.log(`Sin unidad: ${porUD[0].length}`);
} else if (fs.existsSync(otros)) fs.unlinkSync(otros);
