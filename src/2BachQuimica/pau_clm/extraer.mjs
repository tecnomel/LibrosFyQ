// Extrae los exámenes PAU CLM de Química de WebFyQ (.js/.jsx) a pau.json, las figuras SVG a figuras/svg_web/*.html.part
// y las imágenes recortadas del examen original (componente Estructura) a ../Images/PAU/*.png.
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
const DIR_EX = path.join(WEB, 'src/pau/examenes/quimica/castilla-la-mancha');
const MOLEC = path.join(WEB, 'src/components/Molecula.jsx').replace(/\\/g, '/');
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const examenes = fs.readdirSync(DIR_EX).filter(f => /\.jsx?$/.test(f)).sort();
const nombre = f => f.replace(/\.jsx?$/, '');

// Punto de entrada: importa todos los exámenes y serializa los elementos React
const entrada = `
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MoleculaSVG, infoTRPECV } from ${JSON.stringify(MOLEC)};
${examenes.map((f, i) => `import ex${i} from ${JSON.stringify(path.join(DIR_EX, f).replace(/\\/g, '/'))};`).join('\n')}
const EX = { ${examenes.map((f, i) => `${JSON.stringify(nombre(f))}: ex${i}`).join(', ')} };
const figuras = {}, imagenes = {};
function huella(clave) { let h = 5381; for (const ch of clave) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); }
function ser(n) {
  if (n == null || n === false || n === true) return null;
  if (typeof n === 'string' || typeof n === 'number') return String(n);
  if (Array.isArray(n)) return { t: 'frag', c: n.map(ser).filter(x => x != null) };
  if (n.$$typeof) {
    const tipo = typeof n.type === 'string' ? n.type : (n.type === React.Fragment ? 'Fragment' : (n.type.displayName || n.type.name));
    const p = n.props || {};
    const hijos = () => [].concat(p.children ?? []).map(ser).filter(x => x != null);
    if (tipo === 'Fragment') return { t: 'frag', c: hijos() };
    if (tipo === 'Texto' || tipo === 'R') return { t: 'txt', v: [].concat(p.children ?? []).join('') };
    if (tipo === 'Tabla') return { t: 'tabla', cab: p.cab, filas: p.filas };
    if (tipo === 'Moleculas' || tipo === 'Fila') return { t: 'fila', c: hijos() };
    if (tipo === 'FichaMolecula') {
      const inf = p.mol.centro ? infoTRPECV(p.mol, { polar: p.polar }) : null;
      const svg = renderToStaticMarkup(React.createElement(MoleculaSVG, { mol: p.mol, dipolos: p.dipolos ?? true, neto: inf ? inf.polar : true }))
        .replace(/dm-[a-z0-9]+/g, 'dm');
      const id = 'mol_' + String(p.formula).replace(/[^A-Za-z0-9]/g, '') + '_' + huella(svg);
      figuras[id] ??= '<figure>' + svg + '</figure>';
      return { t: 'mol', id, formula: p.formula, nota: p.nota ?? null, info: (inf && !p.sinTabla) ? inf : null };
    }
    if (tipo === 'Estructura') {
      const m = /^data:image\\/(png|jpe?g);base64,(.*)$/.exec(p.src);
      const id = 'img_' + huella(p.src);
      if (m) imagenes[id + '.' + m[1].replace('jpeg', 'jpg')] = m[2];
      return { t: 'img', id, ext: m ? m[1].replace('jpeg', 'jpg') : 'png', alt: p.alt ?? '', ancho: p.ancho ?? null };
    }
    if (typeof n.type === 'string') return { t: 'html', tag: tipo, props: Object.fromEntries(Object.entries(p).filter(([k]) => k !== 'children' && typeof p[k] !== 'object')), c: hijos() };
    // figura SVG (Alqueno…)
    const { children, ...resto } = p;
    const clave = tipo + '_' + JSON.stringify(resto);
    const id = tipo + '_' + huella(clave);
    figuras[id] ??= renderToStaticMarkup(n);
    return { t: 'fig', id, comp: tipo, titulo: p.titulo ?? null };
  }
  if (typeof n === 'object') return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, ser(v)]));
  return String(n);
}
const serCampo = v => (v && typeof v === 'object' && !v.$$typeof && !Array.isArray(v)) ? JSON.parse(JSON.stringify(v, (_, x) => (x && x.$$typeof) ? ser(x) : x))
  : Array.isArray(v) ? v.map(a => (a && typeof a === 'object' && !a.$$typeof) ? Object.fromEntries(Object.entries(a).map(([a1, a2]) => [a1, ser(a2)])) : ser(a)) : ser(v);
const salida = {};
for (const [k, e] of Object.entries(EX)) {
  salida[k] = { curso: e.curso, preguntas: e.preguntas.map(q => Object.fromEntries(Object.entries(q).map(([kk, v]) => [kk, kk === 'bloque' ? v : serCampo(v)]))) };
}
export default { examenes: salida, figuras, imagenes };
`;
const tmp = path.join(AQUI, '_entrada.jsx');
fs.writeFileSync(tmp, entrada);
const out = path.join(AQUI, '_bundle.mjs');
await esbuild.build({
  entryPoints: [tmp], bundle: true, platform: 'node', format: 'esm', outfile: out,
  jsx: 'automatic', loader: { '.css': 'empty', '.png': 'dataurl', '.jpg': 'dataurl', '.svg': 'dataurl', '.js': 'jsx' },
  nodePaths: [path.join(WEB, 'node_modules')], logLevel: 'warning',
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
});
const { default: datos } = await import(pathToFileURL(out).href);
fs.writeFileSync(path.join(AQUI, 'pau.json'), JSON.stringify(datos.examenes, null, 1));
fs.mkdirSync(path.join(AQUI, 'figuras/svg_web'), { recursive: true });
for (const [id, svg] of Object.entries(datos.figuras)) fs.writeFileSync(path.join(AQUI, 'figuras/svg_web', id + '.html.part'), svg);
const IMG = path.join(AQUI, '../Images/PAU');
fs.mkdirSync(IMG, { recursive: true });
for (const [f, b64] of Object.entries(datos.imagenes)) fs.writeFileSync(path.join(IMG, f), Buffer.from(b64, 'base64'));
fs.unlinkSync(tmp); fs.unlinkSync(out);
console.log(Object.keys(datos.examenes).length, 'exámenes;', Object.keys(datos.figuras).length, 'figuras;', Object.keys(datos.imagenes).length, 'imágenes');
