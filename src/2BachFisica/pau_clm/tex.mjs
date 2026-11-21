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
};

function unicode(s, enMates) {
  s = s.replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, m => `\\ensuremath{^{${[...m].map(c => SUP[c]).join('')}}}`);
  s = s.replace(/[₀-₉ₙ]+/g, m => `\\ensuremath{_{${[...m].map(c => SUB[c]).join('')}}}`);
  return s.replace(/[αβγδεθλμµπτφωΩΔ→⇒−×≈∼±′·°≤≥∞]/g, c => {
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
function mates(m, ctx) {
  let s = unicode(m, true);
  s = s.replace(/(\d),(\d)/g, '$1{,}$2');
  // \ce{…} (mhchem) → \ch{…} (chemformula) dentro de \text
  let out = '', i = 0;
  while (true) {
    const k = s.indexOf('\\ce{', i);
    if (k < 0) { out += s.slice(i); break; }
    const f = llaveCierre(s, k + 3);
    // en chemformula las letras griegas (\alpha, \beta…) van en modo matemático: $\alpha$
    const quim = s.slice(k + 4, f).replace(/\{,\}/g, ',').replace(/\\[a-zA-Z]+/g, m => '$' + m + '$');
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
      if (f > 0) { flush(); out += s.slice(i, f + 1); i = f + 1; continue; }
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

export function figura(id) {
  return [
    '\\begin{center}',
    `    \\includegraphics[width=0.62\\linewidth,height=5.5cm,keepaspectratio]{images/PAU/${id}}`,
    '\\end{center}',
  ].join('\n');
}

/** Nodo serializado por extraer.mjs (cadena, txt, frag, fig, tabla). */
export function nodo(x, ctx = {}) {
  if (x == null) return '';
  if (typeof x === 'string') return texto(x, ctx);
  if (Array.isArray(x)) return x.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
  switch (x.t) {
    case 'txt': return texto(x.v, ctx);
    case 'frag': return x.c.map(y => nodo(y, ctx)).filter(Boolean).join('\n\n');
    case 'fig': return figura(x.id);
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
  if (x.t === 'tabla') return [...x.cab, ...x.filas.flat()].join(' ');
  if (x.t) return (x.c || []).map(plano).join(' ');
  return Object.values(x).map(plano).join(' ');
}
