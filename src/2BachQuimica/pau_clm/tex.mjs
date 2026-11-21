// Conversión del marcado de WebFyQ (Markdown sencillo + KaTeX, ver components/Tex.jsx) a LaTeX del libro.
//   $…$ → \( … \)    $$…$$ → \[ … \]    **x** → \textbf    *x* → \emph    __x__ → \negsubro    \ch{…} se deja
//   Párrafos separados por línea en blanco; listas «- », «a) »/«(a) » y «1. ».

// Caracteres Unicode que pdflatex no conoce (en texto o en fórmulas)
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n' };
const UNI = {
  'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'θ': '\\theta', 'λ': '\\lambda',
  'μ': '\\mu', 'µ': '\\mu', 'π': '\\pi', 'τ': '\\tau', 'φ': '\\varphi', 'ω': '\\omega', 'Ω': '\\Omega', 'Δ': '\\Delta',
  '→': '\\rightarrow', '⇒': '\\Rightarrow', '−': '-', '×': '\\times', '≈': '\\approx', '∼': '\\sim', '±': '\\pm',
  '′': '\\prime', '·': '\\cdot', '°': '^{\\circ}', '≤': '\\le', '≥': '\\ge', '∞': '\\infty',
  'σ': '\\sigma', 'ρ': '\\rho', 'ν': '\\nu', '≡': '\\equiv', '↑': '\\uparrow', '↓': '\\downarrow', '⇌': '\\rightleftharpoons',
  '←': '\\leftarrow', '≠': '\\neq', '∝': '\\propto', '√': '\\surd', '⟶': '\\longrightarrow', '∆': '\\Delta',
};

function unicode(s, enMates) {
  s = s.replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, m => `\\ensuremath{^{${[...m].map(c => SUP[c]).join('')}}}`);
  s = s.replace(/[₀-₉ₙ]+/g, m => `\\ensuremath{_{${[...m].map(c => SUB[c]).join('')}}}`);
  return s.replace(/[αβγδεθλμµπτφωΩΔ→⇒−×≈∼±′·°≤≥∞σρν≡↑↓⇌←≠∝√⟶∆]/g, c => {
    if (!enMates && c === '°') return '\\textdegree{}';
    if (!enMates && c === '·') return '\\textperiodcentered{}';
    if (!enMates && c === '−') return '\\ensuremath{-}';
    if (enMates && c === '′') return "'";
    return enMates ? `{${UNI[c]}}` : `\\ensuremath{${UNI[c]}}`;
  });
}

function llaveCierre(s, abre) {
  let prof = 0;
  for (let i = abre; i < s.length; i++) {
    if (s[i] === '{') prof++;
    else if (s[i] === '}') { prof--; if (prof === 0) return i; }
  }
  return -1;
}

// Fórmulas: coma decimal, \ce → \ch, resultados en negrita en rojo (en las soluciones)
// Macros de KaTeX de WebFyQ (components/Tex.jsx)
const MACROS = [[/\\kjmol(?![a-zA-Z])/g, '\\;\\mathrm{kJ\\,mol^{-1}}'], [/\\kj(?![a-zA-Z])/g, '\\;\\mathrm{kJ}'],
  [/\\el(?![a-zA-Z])/g, '\\mathrm{e}^-'], [/\\Zef(?![a-zA-Z])/g, 'Z_{\\text{ef}}'], [/\\bm(?![a-zA-Z])/g, '\\boldsymbol'],
  [/\\num\{([^{}]*)\}/g, '$1'], [/\\entalpia\{([^{}]*)\}/g, '\\Delta H_{\\text{$1}}'], [/\\ch\{/g, '\\ce{']];
function mates(m, ctx) {
  for (const [a, b] of MACROS) m = m.replace(a, b);
  let s = unicode(m, true);
  s = s.replace(/(\d),(\d)/g, '$1{,}$2');
  // \ce{…} (mhchem) → \ch{…} (chemformula) dentro de \text
  let out = '', i = 0;
  while (true) {
    const k = s.indexOf('\\ce{', i);
    if (k < 0) { out += s.slice(i); break; }
    const f = llaveCierre(s, k + 3);
    // en chemformula las letras griegas (\alpha, \beta…) van en modo matemático: $\alpha$
    // el enlace triple de mhchem (#) en chemformula es ~
    const quim = s.slice(k + 4, f).replace(/\{,\}/g, ',').replace(/#/g, '~').replace(/\\[a-zA-Z]+/g, m => '$' + m + '$');
    out += s.slice(i, k) + `\\text{\\ch{${quim}}}`;
    i = f + 1;
  }
  s = out;
  if (ctx.sol) {
    out = ''; i = 0;
    while (true) {
      const k = s.indexOf('\\mathbf{', i);
      if (k < 0) { out += s.slice(i); break; }
      const f = llaveCierre(s, k + 7);
      out += s.slice(i, k) + `\\textcolor{red}{${s.slice(k, f + 1)}}`;
      i = f + 1;
    }
    s = out;
  }
  return s;
}

function escapaTexto(s) {
  s = s.replace(/\\(?![a-zA-Z{}%&$#_ ,;])/g, '\\textbackslash{}');
  s = s.replace(/([%&#_])/g, '\\$1').replace(/\^/g, '\\^{}').replace(/~/g, '\\~{}');
  s = s.replace(/</g, '\\(<\\)').replace(/>/g, '\\(>\\)');
  s = s.replace(/"([^"]*)"/g, '«$1»');
  return unicode(s, false);
}

/** Texto en línea (equivale a R de Tex.jsx). */
export function linea(s, ctx = {}) {
  let out = '', buf = '', i = 0;
  const flush = () => { if (buf) { out += escapaTexto(buf); buf = ''; } };
  while (i < s.length) {
    if (s.startsWith('$$', i)) {
      const f = s.indexOf('$$', i + 2);
      if (f > 0) { flush(); out += `\\[ ${mates(s.slice(i + 2, f).trim(), ctx)} \\]`; i = f + 2; continue; }
    }
    if (s[i] === '$') {
      const f = s.indexOf('$', i + 1);
      if (f > 0) { flush(); out += `\\(${mates(s.slice(i + 1, f), ctx)}\\)`; i = f + 1; continue; }
    }
    if (s.startsWith('\\ch{', i)) {
      const f = llaveCierre(s, i + 3);
      if (f > 0) { flush(); out += unicode(s.slice(i, f + 1), false).replace(/#/g, '~'); i = f + 1; continue; }
    }
    if (s.startsWith('**', i)) {
      const f = s.indexOf('**', i + 2);
      if (f > 0) { flush(); out += `\\textbf{${linea(s.slice(i + 2, f), ctx)}}`; i = f + 2; continue; }
    }
    if (s.startsWith('__', i)) {
      const f = s.indexOf('__', i + 2);
      if (f > 0) { flush(); out += `\\negsubro{${linea(s.slice(i + 2, f), ctx)}}`; i = f + 2; continue; }
    }
    if (s[i] === '*' && s[i + 1] !== ' ' && s[i + 1] !== '*') {
      const f = s.indexOf('*', i + 1);
      if (f > 0) { flush(); out += `\\emph{${linea(s.slice(i + 1, f), ctx)}}`; i = f + 1; continue; }
    }
    buf += s[i]; i++;
  }
  flush();
  return out;
}

const LETRAS = /^\(?([a-h])\)\s+/;
/** Bloque de texto (equivale a Texto de Tex.jsx). Devuelve líneas de LaTeX. */
export function texto(s, ctx = {}) {
  s = String(s ?? '').trim();
  if (!s) return '';
  // los $$…$$ que ocupan varias líneas se protegen para no partirlos por líneas en blanco
  const bloques = s.split(/\n\s*\n/);
  const res = [];
  for (const b of bloques) {
    const ls = b.split('\n').map(x => x.trim()).filter(Boolean);
    if (!ls.length) continue;
    if (ls.every(l => l.startsWith('- ') || l.startsWith('• '))) {
      res.push('\\begin{itemize}', ...ls.map(l => '    \\item ' + linea(l.slice(2), ctx)), '\\end{itemize}');
    } else if (ls.length > 1 && ls.every(l => LETRAS.test(l))) {
      res.push('\\begin{enumerate}[label=\\letraminuscula]', ...ls.map(l => '    \\item ' + linea(l.replace(LETRAS, ''), ctx)), '\\end{enumerate}');
    } else if (ls.length > 1 && ls.every(l => /^\d+\.\s/.test(l))) {
      res.push('\\begin{enumerate}[label=\\arabic*.]', ...ls.map(l => '    \\item ' + linea(l.replace(/^\d+\.\s+/, ''), ctx)), '\\end{enumerate}');
    } else {
      res.push(linea(ls.join('\n'), ctx));
    }
    res.push('');
  }
  while (res.length && res[res.length - 1] === '') res.pop();
  return res.join('\n');
}

export function tabla(t, ctx = {}) {
  const n = t.cab.length;
  const fila = (cs, neg) => cs.map(c => neg ? `\\textbf{${linea(String(c), ctx)}}` : linea(String(c), ctx)).join(' & ');
  return [
    '\\begin{center}',
    '    \\small',
    `    \\begin{tabular}{@{}${'c'.repeat(n)}@{}}`,
    '        \\toprule',
    `        ${fila(t.cab, true)} \\\\`,
    '        \\midrule',
    ...t.filas.map((f, i) => `        ${fila(f)} \\\\${i < t.filas.length - 1 ? '[3pt]' : ''}`),
    '        \\bottomrule',
    '    \\end{tabular}',
    '\\end{center}',
  ].join('\n');
}

export function figura(id, titulo, ctx = {}) {
  return [
    '\\begin{center}',
    `    \\includegraphics[width=0.62\\linewidth,height=5.5cm,keepaspectratio]{Images/PAU/${id}}`,
    ...(titulo ? [`    \\\\[2pt] {\\small ${linea(titulo, ctx)}}`] : []),
    '\\end{center}',
  ].join('\n');
}

// Figura pequeña para poner varias en fila (Alqueno, Estructura)
function figuraFila(x, ctx) {
  if (x.t === 'img') return `\\includegraphics[width=\\linewidth,height=3.5cm,keepaspectratio]{Images/PAU/${x.id}.${x.ext}}`;
  return [`\\includegraphics[width=\\linewidth,height=3cm,keepaspectratio]{Images/PAU/${x.id}}`,
    ...(x.titulo ? [`\\\\[2pt] {\\small ${linea(x.titulo, ctx)}}`] : [])].join('\n');
}

// Ficha de una molécula (dibujo de Lewis con dipolos + datos de la TRPECV)
function molecula(x, ctx) {
  const l = [`{\\small\\textbf{\\ch{${x.formula}}}}\\\\[2pt]`,
    `\\includegraphics[width=\\linewidth,height=3cm,keepaspectratio]{Images/PAU/${x.id}}`];
  const i = x.info;
  if (i) {
    l.push('\\\\[2pt]', '{\\scriptsize', '\\begin{tabular}{@{}ll@{}}',
      `Tipo & \\(\\mathrm{${i.tipo}}\\) \\\\`,
      `Pares enlazantes / libres & ${i.enlazantes} / ${i.noEnlazantes} \\\\`,
      `Geom. electrónica & ${i.geomElectronica} \\\\`,
      `Geom. molecular & ${i.geometria} \\\\`,
      `Hibridación & \\(${i.hibridacion}\\) \\\\`,
      `Polaridad & \\textbf{${i.polar ? 'polar' : 'apolar'}}`,
      '\\end{tabular}}');
  }
  if (x.nota) l.push(`\\\\[2pt] {\\scriptsize ${linea(x.nota, ctx)}}`);
  return l.join('\n');
}

// Varias fichas o figuras en fila (Moleculas, Fila): minipáginas de 2 o 3 por línea
function fila(x, ctx) {
  const hijos = x.c.filter(y => y && typeof y === 'object' && ['mol', 'fig', 'img'].includes(y.t));
  if (hijos.length !== x.c.filter(y => !(typeof y === 'string' && !y.trim())).length) return x.c.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
  const porLinea = hijos.length % 3 === 0 || hijos.length > 4 ? 3 : 2;
  const ancho = porLinea === 3 ? '0.31' : '0.46';
  const out = ['\\begin{center}'];
  hijos.forEach((y, k) => {
    out.push(`\\begin{minipage}[t]{${ancho}\\linewidth}`, '\\centering', y.t === 'mol' ? molecula(y, ctx) : figuraFila(y, ctx), '\\end{minipage}');
    if (k < hijos.length - 1) out.push((k + 1) % porLinea === 0 ? '\\par\\medskip' : '\\hfill');
  });
  out.push('\\end{center}');
  return out.join('\n');
}

/** Nodo serializado por extraer.mjs (cadena, txt, frag, fig, tabla, mol, fila, img). */
export function nodo(x, ctx = {}) {
  if (x == null) return '';
  if (typeof x === 'string') return texto(x, ctx);
  if (Array.isArray(x)) return x.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
  switch (x.t) {
    case 'txt': return texto(x.v, ctx);
    case 'frag': return x.c.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
    case 'fig': return figura(x.id, x.titulo, ctx);
    case 'img': return ['\\begin{center}', `    \\includegraphics[width=0.6\\linewidth,height=5cm,keepaspectratio]{Images/PAU/${x.id}.${x.ext}}`, '\\end{center}'].join('\n');
    case 'mol': return fila({ c: [x] }, ctx);
    case 'fila': return fila(x, ctx);
    case 'tabla': return tabla(x, ctx);
    case 'html': return x.c.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
    default: throw new Error('Nodo desconocido ' + JSON.stringify(x).slice(0, 100));
  }
}

/** Texto plano para clasificar (sin marcado). */
export function plano(x) {
  if (x == null) return '';
  if (typeof x === 'string') return x;
  if (Array.isArray(x)) return x.map(plano).join(' ');
  if (x.t === 'txt') return x.v;
  if (x.t === 'fig') return ` [figura ${x.comp}] `;
  if (x.t === 'mol') return ` ${x.formula} `;
  if (x.t === 'img') return ' [figura] ';
  if (x.t === 'tabla') return [...x.cab, ...x.filas.flat()].join(' ');
  if (x.t) return (x.c || []).map(plano).join(' ');
  return Object.values(x).map(plano).join(' ');
}
