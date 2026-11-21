// Extrae los exámenes PAU CLM de Física de WebFyQ (JSX) a pau.json y las figuras a figuras/svg/*.svg.
// Uso (desde esta carpeta):  node extraer.mjs "<ruta del proyecto WebFyQ>"
// Usa el esbuild, react y react-dom instalados en WebFyQ/node_modules.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';

const WEB = process.argv[2];
if (!WEB) { console.error('Falta la ruta de WebFyQ'); process.exit(1); }
const req = createRequire(path.join(WEB, 'package.json'));
const esbuild = req('esbuild');
const DIR_EX = path.join(WEB, 'src/pau/examenes/fisica/castilla-la-mancha');
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const examenes = fs.readdirSync(DIR_EX).filter(f => f.endsWith('.jsx')).sort();

// Punto de entrada: importa todos los exámenes y serializa los elementos React
const entrada = `
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
${examenes.map((f, i) => `import ex${i} from ${JSON.stringify(path.join(DIR_EX, f).replace(/\\/g, '/'))};`).join('\n')}
const EX = { ${examenes.map((f, i) => `${JSON.stringify(f.replace('.jsx', ''))}: ex${i}`).join(', ')} };
const figuras = {};
function ser(n) {
  if (n == null || n === false || n === true) return null;
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return { t: 'frag', c: n.map(ser).filter(x => x != null) };
  if (n.$$typeof) {
    const tipo = typeof n.type === 'string' ? n.type : (n.type === React.Fragment ? 'Fragment' : (n.type.displayName || n.type.name));
    const p = n.props || {};
    if (tipo === 'Fragment') return { t: 'frag', c: [].concat(p.children ?? []).map(ser).filter(x => x != null) };
    if (tipo === 'Texto' || tipo === 'R') return { t: 'txt', v: [].concat(p.children ?? []).join('') };
    if (tipo === 'Tabla') return { t: 'tabla', cab: p.cab, filas: p.filas };
    if (typeof n.type === 'string') return { t: 'html', tag: tipo, props: Object.fromEntries(Object.entries(p).filter(([k]) => k !== 'children')), c: [].concat(p.children ?? []).map(ser).filter(x => x != null) };
    // figura
    const { children, ...resto } = p;
    const clave = tipo + (Object.keys(resto).length ? '_' + Object.entries(resto).map(([k, v]) => k + '-' + String(v)).join('_') : '');
    // nombre corto: componente + huella de sus props (si tiene)
    let h = 5381; for (const ch of clave) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
    const id = clave === tipo ? tipo : tipo + '_' + h.toString(36);
    if (!figuras[id]) figuras[id] = renderToStaticMarkup(n);
    return { t: 'fig', id, comp: tipo };
  }
  if (typeof n === 'object') return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, ser(v)]));
  return String(n);
}
const salida = {};
for (const [k, e] of Object.entries(EX)) {
  salida[k] = { curso: e.curso, preguntas: e.preguntas.map(q => Object.fromEntries(Object.entries(q).map(([kk, v]) => [kk, (typeof v === 'object' && v !== null && !v.$$typeof && !Array.isArray(v)) ? JSON.parse(JSON.stringify(v, (_, x) => (x && x.$$typeof) ? ser(x) : x)) : (Array.isArray(v) ? v.map(a => (a && typeof a === 'object' && !a.$$typeof) ? Object.fromEntries(Object.entries(a).map(([a1, a2]) => [a1, ser(a2)])) : ser(a)) : ser(v))]))) };
}
export default { examenes: salida, figuras };
`;
const tmp = path.join(AQUI, '_entrada.jsx');
fs.writeFileSync(tmp, entrada);
const out = path.join(AQUI, '_bundle.mjs');
await esbuild.build({
  entryPoints: [tmp], bundle: true, platform: 'node', format: 'esm', outfile: out,
  jsx: 'automatic', loader: { '.css': 'empty', '.png': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl' },
  nodePaths: [path.join(WEB, 'node_modules')], logLevel: 'warning',
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
});
const { default: datos } = await import(pathToFileURL(out).href);
fs.writeFileSync(path.join(AQUI, 'pau.json'), JSON.stringify(datos.examenes, null, 1));
fs.mkdirSync(path.join(AQUI, 'figuras/svg_web'), { recursive: true });
for (const [id, svg] of Object.entries(datos.figuras)) fs.writeFileSync(path.join(AQUI, 'figuras/svg_web', id + '.html.part'), svg);
fs.unlinkSync(tmp); fs.unlinkSync(out);
console.log(Object.keys(datos.examenes).length, 'exámenes;', Object.keys(datos.figuras).length, 'figuras');
