// Convierte las figuras de los exámenes PAU (figuras/svg_web/*.html.part, salida de extraer.mjs) en
//   figuras/html/<id>.html  (página con los colores claros de WebFyQ y la página recortada a la figura)
//   ../Images/PAU/<id>.pdf  (PDF vectorial que incluye LaTeX)   y   ../images/PAU/svg/<id>.svg
// Uso: node figuras.mjs [id ...]      Requiere Google Chrome y pdftocairo (MiKTeX).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const ORIG = path.join(AQUI, 'figuras/svg_web');
const HTML = path.join(AQUI, 'figuras/html');
const PDF = path.join(AQUI, '../Images/PAU');
const SVG = path.join(PDF, 'svg');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
for (const d of [HTML, PDF, SVG]) fs.mkdirSync(d, { recursive: true });

const CSS = `
:root { --paper:#ffffff; --surface:#ffffff; --surface-2:#eaf0f2; --ink:#16212a; --ink-2:#4b5b68; --ink-3:#7b8a96; --line:#d6dfe4;
  --rojo:#c0184a; --azul:#1f5f9a; --verde:#1d7a47; --p-radio:#d86f00; --p-ei:#b98900; --ocre:#c27a12; --accent:#1b8a99;
  --f-ui: 'IBM Plex Sans Condensed', 'Arial Narrow', Arial, sans-serif; }
html, body { margin:0; padding:0; background:#fff; }
figure { margin:0 !important; display:block; width:fit-content; }
svg { display:block; }
figcaption { display:none; }
.pau-alqueno { margin:0; width:190px; font-family: var(--f-ui); } .pau-alqueno svg { overflow: visible; }
.pau-svg-l { stroke: var(--ink); stroke-width: 2; stroke-linecap: round; }
.pau-svg-t { fill: var(--ink); font-family: var(--f-ui); font-size: 16px; }
`;
// Ajusta el viewBox al contenido (las figuras tienen overflow visible) y la página a la figura
const JS = `
const svg = document.querySelector('svg');
const b = svg.getBBox(), m = 4;
const vb = [b.x - m, b.y - m, b.width + 2 * m, b.height + 2 * m];
svg.setAttribute('viewBox', vb.join(' '));
svg.setAttribute('width', vb[2]); svg.setAttribute('height', vb[3]);
svg.style.width = vb[2] + 'px'; svg.style.height = vb[3] + 'px';
document.querySelector('figure').style.maxWidth = 'none';
const st = document.createElement('style');
st.textContent = '@page { size: ' + vb[2] + 'px ' + (vb[3] + 2) + 'px; margin: 0; }';
document.head.appendChild(st);
`;

const pedidos = process.argv.slice(2);
for (const f of fs.readdirSync(ORIG).filter(f => f.endsWith('.html.part')).sort()) {
  const id = f.replace('.html.part', '');
  if (pedidos.length && !pedidos.includes(id)) continue;
  const cuerpo = fs.readFileSync(path.join(ORIG, f), 'utf8');
  const html = `<!DOCTYPE html>\n<!-- Figura PAU ${id} (Química 2.º Bach). Exportada por figuras.mjs a Images/PAU/${id}.pdf -->\n<html lang="es"><head><meta charset="utf-8"><title>${id}</title><style>${CSS}</style></head>\n<body>${cuerpo}<script>${JS}</script></body></html>\n`;
  const h = path.join(HTML, id + '.html');
  fs.writeFileSync(h, html);
  const pdf = path.join(PDF, id + '.pdf');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--print-to-pdf-no-header',
    '--virtual-time-budget=2000', `--print-to-pdf=${pdf}`, pathToFileURL(h).href], { stdio: 'ignore' });
  execFileSync('pdftocairo', ['-svg', pdf, path.join(SVG, id + '.svg')], { stdio: 'ignore' });
  console.log(id);
}
