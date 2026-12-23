// Dibujos de laboratorio (cadenas SVG) de las figuras de separación de mezclas. Sirve para los dos idiomas:
// el idioma se lee de <html lang="…"> y cada texto se escribe L('inglés', 'español').
// Los paneles se dibujan en una caja de 260 x 210; la «mesa» está en y = 196.
const ES = document.documentElement.lang === 'es';
const L = (en, es) => ES ? es : en;
const C = { line: '#6B8496', text: '#23373B', grey: '#5F6B73', red: '#C0392B', green: '#1E8449', blue: '#1F6FA8', oil: '#A87800', sand: '#9A5B1E', iron: '#2C3540' };

// ---------- degradados (todas las figuras los comparten) ----------
const H = (id, ...c) => `<linearGradient id="${id}">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
const V = (id, ...c) => H(id, ...c).replace('<linearGradient ', '<linearGradient x2="0" y2="1" ');
const R = (id, ...c) => `<radialGradient id="${id}" cx=".36" cy=".3" r=".8">${c.map((k, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${k}"/>`).join('')}</radialGradient>`;
const LIQ = { // [izquierda, centro, derecha, superficie]
    water: ['#7DBDE6', '#C6E6F8', '#6FB1DE', '#DDF1FC'], oil: ['#E3AE1C', '#FBE27C', '#D69F10', '#FDEFA9'],
    sand: ['#C58D4C', '#EBC488', '#B87E3E', '#F2D3A0'], mud: ['#8D6D4F', '#BC9C7C', '#7F6045', '#CDB195'],
    mix: ['#D9BE62', '#F1E6B0', '#CDB155', '#F8F1CB'], blood: ['#9C1F1F', '#D9483F', '#8C1919', '#E4685F'],
    cells: ['#701212', '#A52A25', '#631010', '#B8403A'], plasma: ['#E9C757', '#FBEBA8', '#DDB944', '#FDF4CB'],
    honey: ['#D98A12', '#F8BE4A', '#CC7A08', '#FBD27A'],
    alcohol: ['#B79AD6', '#E3D5F2', '#AC8DCE', '#F0E8F8'], spirit: ['#CDB8E4', '#EFE6F8', '#C3ABDE', '#F7F2FC'],
};
document.addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute"><defs>
${Object.entries(LIQ).map(([k, c]) => H('q_' + k, c[0], c[1], c[2])).join('')}
${H('metal', '#7E8B95', '#E9EEF1', '#9AA7B0', '#6E7B85')}${V('metalV', '#EDF1F3', '#9FACB5', '#75828C')}
${H('steel', '#8795A0', '#DCE4E9', '#F6F9FA', '#AEBAC2', '#76848F')}${H('porc', '#CBD3D8', '#FFFFFF', '#E8EDEF', '#B9C3C9')}
${H('red3', '#8E1F17', '#E5574A', '#C0392B', '#8A1C14')}${V('redV', '#EC6A5C', '#B52F22')}${H('dark', '#2F3B45', '#697782', '#28333C')}
${R('stone0', '#D9D3CB', '#A0978C', '#6B6259')}${R('stone1', '#D8B996', '#A87C53', '#6F4C2E')}${R('stone2', '#C7D0D6', '#8A969E', '#58646C')}
${V('flameO', '#FFE27A', '#F9A825', '#EF6C00')}${V('flameB', '#D8F1FF', '#5DADE2', '#2E7FC2')}${R('drop', '#E8F6FE', '#7FC1EA', '#3E93CC')}
${R('dropS', '#FBF8FE', '#D2BFE8', '#A587C9')}${R('bowl', '#F7FAFB', '#CBD5DB', '#93A1AB')}${R('rotor', '#8A98A3', '#5A6873', '#36424C')}
${V('panel', '#EEF6FB', '#FFFFFF')}${V('bench', '#D5DEE3', '#EFF3F5')}${V('paperG', '#FFFFFF', '#EEF1F3')}${H('filt', '#EFE4CF', '#FFFBF2', '#E6D8BD')}
${R('sun', '#FFF4B8', '#FFD23F', '#F7A400')}${H('copper', '#8C4A22', '#F0B083', '#C2703D', '#83431D')}
</defs></svg>`));

// ---------- textos y flechas ----------
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.fs || 14}" font-weight="${o.fw || 700}" fill="${o.c || C.text}">${s}</text>`;
const arrowD = (x1, y1, x2, y2, c = '#5F6B73', w = 3) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 4 * w;
    const p = s => [x2 - h * Math.cos(a + s), y2 - h * Math.sin(a + s)];
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - .7 * h * Math.cos(a)}" y2="${y2 - .7 * h * Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(-.45)} ${p(.45)}" fill="${c}"/>`;
};
const lead = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="1.8"/><circle cx="${x1}" cy="${y1}" r="3.6" fill="${c}"/>`;
const tag = (x, y, kind, s) => {
    const col = kind === 'keep' ? C.green : kind === 'out' ? C.red : C.blue, w = 18 + s.length * 7.9;
    return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="22" rx="11" fill="${col}"/>` + T(x, y + 1, s, { fs: 14, c: '#fff' });
};
const at = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})">${inner}</g>`;
const rnd = (n, x0, x1, y0, y1, seed = 1) => { const a = []; let s = seed * 7919 % 233280; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; r(); for (let i = 0; i < n; i++) a.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), r()]); return a; };
let _id = 0;
const clip = (d, inner) => { const id = 'c' + (_id++); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };

// ---------- materiales ----------
const grains = pts => pts.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1 + r * 1.1).toFixed(1)}" fill="${['#8F5A22', '#F8E2BC', '#A9713A', '#D9A766'][Math.floor(r * 3.99)]}"/>`).join('');
const saltDots = pts => pts.map(([x, y, r]) => `<rect x="${x - 2.4}" y="${y - 2.4}" width="4.8" height="4.8" rx=".8" fill="#fff" stroke="#8FA0AB" stroke-width=".9" transform="rotate(${r * 90} ${x} ${y})"/>`).join('');
const ions = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#fff" stroke="#4E95C6" stroke-width="1"/>`).join('');
const stone = (x, y, r, k = 0) => at(x, y, r / 12, `<path d="M-12 2 Q-12 -8 -3 -10 Q8 -12 11 -3 Q14 6 6 9 Q-6 13 -12 2 Z" fill="url(#stone${k % 3})" stroke="#5E554C" stroke-width=".8"/>`, k * 47);
const filings = pts => pts.map(([x, y, r]) => { const a = r * Math.PI, dx = 5 * Math.cos(a), dy = 5 * Math.sin(a) * .6; return `<line x1="${x - dx}" y1="${y - dy}" x2="${x + dx}" y2="${y + dy}" stroke="${C.iron}" stroke-width="2" stroke-linecap="round"/>`; }).join('');
const chips = pts => pts.map(([x, y, r]) => `<rect x="${x - 6}" y="${y - 2.2}" width="12" height="4.4" rx="1.6" fill="${['#E2BC82', '#CC9C58', '#F0D3A4'][Math.floor(r * 2.99)]}" stroke="#A97B3E" stroke-width=".6" transform="rotate(${r * 120 - 60} ${x} ${y})"/>`).join('');
const drop = (x, y, s = 1, g = 'drop') => `<path d="M${x} ${y - 8 * s} C${x + 1.5 * s} ${y - 3 * s} ${x + 5 * s} ${y} ${x + 5 * s} ${y + 3 * s} A${5 * s} ${5 * s} 0 0 1 ${x - 5 * s} ${y + 3 * s} C${x - 5 * s} ${y} ${x - 1.5 * s} ${y - 3 * s} ${x} ${y - 8 * s} Z" fill="url(#${g})"/>`;
const vapour = (x, y, n = 3, sep = 24, c = '#7CBDE4') => Array.from({ length: n }, (_, i) => `<path d="M${x + i * sep} ${y} c8 -9 -8 -17 0 -27 c7 -8 -5 -13 0 -20" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('');
const cube = (x, y, s, rot = 0) => at(x, y, s / 10, '<path d="M0 -8 L9 -4 L9 6 L0 11 L-9 6 L-9 -4 Z" fill="#F4FAFD" stroke="#8299A8" stroke-width="1"/><path d="M-9 -4 L0 0 L9 -4 L0 -8 Z" fill="#fff" stroke="#8299A8" stroke-width=".8"/><path d="M0 0 L0 11 L9 6 L9 -4 Z" fill="#CFE2EC" stroke="#8299A8" stroke-width=".8"/>', rot);
const sunIcon = (x, y, r) => Array.from({ length: 12 }, (_, i) => `<path d="M${x - 3} ${y - r - 3} L${x} ${y - r - 13} L${x + 3} ${y - r - 3} Z" fill="#F7B21B" transform="rotate(${i * 30} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sun)"/>`;
const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${Math.min(7, w / 16)}" fill="#B9C5CC"/>`;

// ---------- vidrio ----------
// cilindro de líquido entre las alturas yt (arriba) e yb (abajo)
const cyl = (x, w, yt, yb, ry, k) => `<path d="M${x} ${yt} L${x} ${yb} A${w / 2} ${ry} 0 0 0 ${x + w} ${yb} L${x + w} ${yt} Z" fill="url(#q_${k})"/><ellipse cx="${x + w / 2}" cy="${yt}" rx="${w / 2}" ry="${ry}" fill="${LIQ[k][3]}"/>`;
// vaso de precipitados: esquina superior izquierda (x, y); capas desde el fondo [alto, material]
function beaker(x, y, w, h, layers = [], o = {}) {
    const ry = w * .075, m = 2; let yb = y + h - 1, s = o.noShadow ? '' : shadow(x + w / 2 + 3, y + h + ry, w * 1.12);
    s += `<path d="M${x} ${y} L${x} ${y + h} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h} L${x + w} ${y} Z" fill="#F3F9FC"/><ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${ry}" fill="#FAFDFE" stroke="${C.line}" stroke-width="1.2"/>`;
    layers.forEach(([lh, k]) => { s += cyl(x + m, w - 2 * m, yb - lh, yb, ry, k); if (k === 'sand') s += grains(rnd(w * lh / 45, x + 6, x + w - 6, yb - lh - 1, yb + 2, w + lh)); yb -= lh; });
    s += (o.inside || '');
    const marks = [.35, .5, .65, .8].map(f => `<path d="M${x + w - 5} ${y + h * f} h${-w * .11}" stroke="#fff" stroke-width="2.6"/><path d="M${x + w - 5} ${y + h * f} h${-w * .11}" stroke="#8AA0AF" stroke-width="1.3"/>`).join('');
    return s + `<path d="M${x} ${y} L${x} ${y + h} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h} L${x + w} ${y}" fill="none" stroke="${C.line}" stroke-width="2.4"/>
        <path d="M${x} ${y} A${w / 2} ${ry} 0 0 0 ${x + w} ${y}" fill="none" stroke="${C.line}" stroke-width="2.4"/><path d="M${x} ${y} l-6 -3 l7 -2" fill="#F3F9FC" stroke="${C.line}" stroke-width="2" stroke-linejoin="round"/>
        ${o.noMarks ? '' : marks}<path d="M${x + w * .1} ${y + ry + 6} V${y + h - 6}" stroke="#fff" stroke-width="${Math.max(2.5, w * .035)}" stroke-linecap="round" opacity=".75"/>`;
}
// vaso inclinado que vierte; (x, y) = pico; k = líquido
function pouring(x, y, s, k, toX, toY, col) {
    return `<path d="M${x} ${y} Q${toX + 1} ${y + 3} ${toX} ${toY}" stroke="${col}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>` +
        at(x, y, s, `<g transform="rotate(-58)"><path d="M0 0 L0 74 A29 5 0 0 0 58 74 L58 0 Z" fill="#F3F9FC"/><path d="M1 2 L1 74 A28 5 0 0 0 57 74 L57 38 Z" fill="url(#q_${k})"/><path d="M1 2 L57 38" stroke="${LIQ[k][3]}" stroke-width="4"/><path d="M0 0 L0 74 A29 5 0 0 0 58 74 L58 0" fill="none" stroke="${C.line}" stroke-width="2.6"/><ellipse cx="29" cy="0" rx="29" ry="4.5" fill="none" stroke="${C.line}" stroke-width="2.2"/><path d="M49 8 V68" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>`);
}
// embudo de vidrio con papel de filtro: x = centro, y = borde superior. residue: montón de sólido; level: líquido
function funnel(x, y, o = {}) {
    let s = `<path d="M${x - 46} ${y} L${x - 6} ${y + 62} L${x - 6} ${y + 104} L${x + 5} ${y + 110} L${x + 6} ${y + 62} L${x + 46} ${y} Z" fill="#F1F8FC" stroke="${C.line}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y}" rx="46" ry="8" fill="#FBFDFE" stroke="${C.line}" stroke-width="2.2"/>`;
    if (o.paper !== false) {
        const cone = `M${x - 39} ${y + 2} L${x} ${y + 60} L${x + 39} ${y + 2} A39 6.5 0 0 0 ${x - 39} ${y + 2} Z`;
        s += `<path d="${cone}" fill="url(#filt)" stroke="#BFA878" stroke-width="1.3"/><ellipse cx="${x}" cy="${y + 2}" rx="39" ry="6.5" fill="#FFFDF7" stroke="#BFA878" stroke-width="1.3"/>`;
        if (o.liquid) s += clip(cone, `<path d="M${x - 40} ${y + 15} H${x + 40} V${y + 62} H${x - 40} Z" fill="url(#q_${o.liquid})"/>`) + `<ellipse cx="${x}" cy="${y + 15}" rx="30" ry="4.6" fill="${LIQ[o.liquid][3]}"/>`;
        if (o.residue) s += clip(cone, `<path d="M${x - 26} ${y + 32} Q${x} ${y + 22} ${x + 26} ${y + 32} L${x} ${y + 62} Z" fill="url(#q_sand)"/>` + grains(rnd(55, x - 22, x + 22, y + 28, y + 58, 5)));
        s += `<path d="M${x + 14} ${y + 8} L${x + 3} ${y + 52}" stroke="#D9C79F" stroke-width="1"/>`;
    }
    return s + `<path d="M${x - 35} ${y + 12} L${x - 9} ${y + 54}" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
}
// soporte metálico con aro: base en (x, 196) y aro a la altura ay centrado en ax
const stand = (x, y0, ay, ax, r = 30, base = 196) => `${shadow(x + 24, base + 4, 100)}<rect x="${x - 20}" y="${base - 8}" width="88" height="10" rx="3" fill="url(#metalV)" stroke="#66737D" stroke-width="1"/><rect x="${x - 3}" y="${y0}" width="6" height="${base - 8 - y0}" rx="2" fill="url(#metal)"/><rect x="${x - 7}" y="${ay - 6}" width="14" height="13" rx="3" fill="url(#dark)"/><path d="M${x + 6} ${ay} H${ax - r}" stroke="#7E8B95" stroke-width="5"/>`;
const ring = (x, y, r) => `<path d="M${x - r} ${y} A${r} ${r * .17} 0 0 0 ${x + r} ${y}" fill="none" stroke="#6E7B85" stroke-width="4.5"/>`;
// embudo de decantación: x = centro, y = boca. topH/botH = altura de cada capa medida desde la llave
const SF = (x, y) => `M${x - 9} ${y} L${x - 9} ${y + 12} C${x - 9} ${y + 24} ${x - 40} ${y + 28} ${x - 40} ${y + 54} C${x - 40} ${y + 80} ${x - 8} ${y + 92} ${x - 5} ${y + 112} L${x - 5} ${y + 150} L${x + 5} ${y + 145} L${x + 5} ${y + 112} C${x + 8} ${y + 92} ${x + 40} ${y + 80} ${x + 40} ${y + 54} C${x + 40} ${y + 28} ${x + 9} ${y + 24} ${x + 9} ${y + 12} L${x + 9} ${y} Z`;
function sfHalf(dy) { // semianchura a la profundidad dy
    const bz = (a, b, c, d, t) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;
    const seg = dy < 54 ? [[9, 9, 40, 40], [12, 24, 28, 54]] : [[40, 40, 8, 5], [54, 80, 92, 112]];
    if (dy <= 12) return 9; if (dy >= 112) return 5;
    let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; bz(...seg[1], m) < dy ? a = m : b = m; } return bz(...seg[0], a);
}
function sepFunnel(x, y, top, bottom, topH, botH, o = {}) {
    const d = SF(x, y), base = y + 118, surf = (yy, k) => { const r = sfHalf(yy - y) - 1; return `<ellipse cx="${x}" cy="${yy}" rx="${r}" ry="${r * .13}" fill="${LIQ[k][3]}"/>`; };
    let s = `<path d="${d}" fill="#F3F9FC"/>`, f = '';
    if (botH) f += `<rect x="${x - 42}" y="${base - botH}" width="84" height="${botH + (o.open ? 34 : 0)}" fill="url(#q_${bottom})"/>`;
    if (topH) f += `<rect x="${x - 42}" y="${base - botH - topH}" width="84" height="${topH + .5}" fill="url(#q_${top})"/>`;
    s += clip(d, f);
    if (topH) s += surf(base - botH - topH, top);
    if (topH && botH) { const r = sfHalf(118 - botH) - 1; s += `<path d="M${x - r} ${base - botH} A${r} ${r * .13} 0 0 0 ${x + r} ${base - botH}" fill="url(#q_${top})" stroke="#fff" stroke-width="1.2"/>`; }
    s += `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x - 32} ${y + 48} C${x - 32} ${y + 66} ${x - 22} ${y + 74} ${x - 15} ${y + 84}" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>`;
    if (!o.noStopper) s += `<path d="M${x - 11} ${y - 12} H${x + 11} L${x + 8} ${y + 3} H${x - 8} Z" fill="url(#dark)"/>`;
    const k = o.open ? C.green : C.red;
    return s + `<rect x="${x - 9}" y="${y + 113}" width="18" height="11" rx="3" fill="#EEF3F5" stroke="${C.line}" stroke-width="1.6"/>` + (o.open ? `<rect x="${x + 9}" y="${y + 105}" width="8" height="27" rx="4" fill="${k}"/>` : `<rect x="${x + 7}" y="${y + 114.5}" width="26" height="8" rx="4" fill="${k}"/>`);
}

// ---------- otros aparatos ----------
// imán de herradura con los polos hacia abajo: (x, y) = centro del arco; fil = limaduras pegadas
function magnet(x, y, s = 1, fil = true) {
    const br = fil ? [-25, 25].flatMap((cx, j) => Array.from({ length: 15 }, (_, i) => { const a = (i - 7) * .19, l = 9 + (i * 7 + j * 3) % 7; return `<line x1="${cx + (i - 7) * 1.25}" y1="55" x2="${cx + (i - 7) * 1.25 + Math.sin(a) * l}" y2="${55 + Math.cos(a) * l}" stroke="${C.iron}" stroke-width="1.7" stroke-linecap="round"/>`; })).join('') : '';
    return at(x, y, s, br + `<path d="M-36 56 V0 A36 36 0 0 1 36 0 V56 H14 V0 A14 14 0 0 0 -14 0 V56 Z" fill="url(#redV)" stroke="#8A1C14" stroke-width="1.4"/><path d="M-36 40 H-14 V56 H-36 Z M14 40 H36 V56 H14 Z" fill="url(#steel)" stroke="#66737D" stroke-width="1.2"/><path d="M-30 34 V0 A30 30 0 0 1 -8 -28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>` + T(-25, 32, 'N', { fs: 13, c: '#fff' }) + T(25, 32, 'S', { fs: 13, c: '#fff' }));
}
const sheet = (x, y, w) => `<path d="M${x + 14} ${y - 26} H${x + w - 4} L${x + w + 8} ${y + 6} H${x} Z" fill="#C9D3D9" transform="translate(3 4)"/><path d="M${x + 14} ${y - 26} H${x + w - 4} L${x + w + 8} ${y + 6} H${x} Z" fill="url(#paperG)" stroke="#B4C0C7" stroke-width="1.2"/>`;
// tamiz visto un poco desde arriba: (x, y) = centro del borde superior
function sieve(x, y, w, on = '') {
    const rx = w / 2, ry = w * .15, h = w * .13; let g = '';
    for (let i = -rx; i <= rx; i += 9) g += `<path d="M${x + i} ${y - ry} V${y + ry + h}"/>`;
    for (let i = -ry; i <= ry; i += 5) g += `<path d="M${x - rx} ${y + i + h * .45} H${x + rx}"/>`;
    return `<path d="M${x - rx} ${y} V${y + h} A${rx} ${ry} 0 0 0 ${x + rx} ${y + h} V${y} Z" fill="url(#steel)" stroke="#66737D" stroke-width="1.6"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#B4C0C8" stroke="#66737D" stroke-width="1.6"/>` +
        clip(`M${x - rx + 5} ${y + 1} A${rx - 5} ${ry - 3} 0 0 1 ${x + rx - 5} ${y + 1} A${rx - 5} ${ry - 3} 0 0 1 ${x - rx + 5} ${y + 1} Z`, `<rect x="${x - rx}" y="${y - ry}" width="${w}" height="${2 * ry}" fill="#F2F6F8"/><g stroke="#8A98A2" stroke-width="1.1">${g}</g>`) + on;
}
const burner = (x, y) => `<rect x="${x - 6}" y="${y}" width="12" height="34" fill="url(#metal)" stroke="#66737D" stroke-width="1"/><rect x="${x - 8}" y="${y + 20}" width="16" height="8" rx="2" fill="url(#dark)"/><path d="M${x - 20} ${y + 42} Q${x - 18} ${y + 34} ${x - 6} ${y + 33} H${x + 6} Q${x + 18} ${y + 34} ${x + 20} ${y + 42} Z" fill="url(#dark)"/><path d="M${x} ${y - 32} C${x + 4} ${y - 18} ${x + 10} ${y - 12} ${x + 6} ${y} H${x - 6} C${x - 10} ${y - 12} ${x - 4} ${y - 18} ${x} ${y - 32} Z" fill="url(#flameO)"/><path d="M${x} ${y - 17} C${x + 2} ${y - 9} ${x + 5} ${y - 6} ${x + 3} ${y} H${x - 3} C${x - 5} ${y - 6} ${x - 2} ${y - 9} ${x} ${y - 17} Z" fill="url(#flameB)"/>`;
const tripod = (x, y, base = 196) => `<path d="M${x - 40} ${y} L${x - 52} ${base} M${x + 40} ${y} L${x + 52} ${base} M${x + 6} ${y} L${x + 10} ${base - 8}" stroke="#6E7B85" stroke-width="4" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="50" ry="5" fill="url(#metal)" stroke="#66737D" stroke-width="1"/>`;
// cápsula de porcelana: x = centro, y = borde; liq = líquido; extra = cristales
function dish(x, y, w, liq, extra = '') {
    const r = w / 2, ry = w * .12;
    return `<path d="M${x - r} ${y} C${x - r * .85} ${y + r * .62} ${x - r * .4} ${y + r * .66} ${x} ${y + r * .66} C${x + r * .4} ${y + r * .66} ${x + r * .85} ${y + r * .62} ${x + r} ${y} Z" fill="url(#porc)" stroke="#8C9AA4" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="#F2F5F6" stroke="#8C9AA4" stroke-width="1.8"/>` +
        (liq ? `<ellipse cx="${x}" cy="${y + 2.5}" rx="${r * .88}" ry="${ry * .74}" fill="url(#q_${liq})"/>` : `<ellipse cx="${x}" cy="${y + 3}" rx="${r * .74}" ry="${ry * .6}" fill="#DDE4E8"/>`) + extra;
}
const crystals = (x, y, s = 1) => [[-34, 1, 7, 8], [-20, 5, 9, -10], [-4, 2, 11, 6], [13, 6, 9, 20], [27, 2, 8, -14], [40, 1, 5, 9], [-46, 0, 5, 0], [4, -5, 8, -20], [-14, -4, 6, 30]].map(([a, b, r, k]) => cube(x + a * s, y + b * s, r * s, k)).join('');
// tubo de centrífuga con tapón: (x, y) = centro de la boca
function tube(x, y, layers, o = {}) {
    const d = `M-13 0 V78 L-4 104 A4 4 0 0 0 4 104 L13 78 V0 Z`; let f = '', yb = 110;
    layers.forEach(([h, k]) => { f += `<rect x="-14" y="${yb - h}" width="28" height="${h + .5}" fill="url(#q_${k})"/><ellipse cx="0" cy="${yb - h}" rx="13" ry="2.6" fill="${LIQ[k][3]}"/>`; yb -= h; });
    return at(x, y, o.s || 1, `<path d="${d}" fill="#F3F9FC"/>` + clip(d, f) + `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-8 8 V76" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".7"/><path d="M13 30 h-6 M13 44 h-6 M13 58 h-6" stroke="#8AA0AF" stroke-width="1.2"/>` + (o.open ? '' : `<rect x="-16" y="-13" width="32" height="15" rx="3" fill="${o.cap || '#2F7FB8'}"/><path d="M-9 -11 v11 M-3 -11 v11 M3 -11 v11 M9 -11 v11" stroke="#fff" stroke-width="1" opacity=".5"/>`), o.rot || 0);
}
// centrífuga vista desde arriba
function centrifuge(x, y, r) {
    const holes = Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60 - 30} ${x} ${y})">` + (i % 3 === 0 ? `<rect x="${x + r * .3}" y="${y - r * .115}" width="${r * .46}" height="${r * .23}" rx="${r * .1}" fill="#F3F9FC" stroke="#43505A" stroke-width="1.4"/><path d="M${x + r * .52} ${y - r * .095} h${r * .14} a${r * .095} ${r * .095} 0 0 1 0 ${r * .19} h${-r * .14} z" fill="#A52A25"/><rect x="${x + r * .42}" y="${y - r * .095}" width="${r * .11}" height="${r * .19}" fill="#FBEBA8"/><rect x="${x + r * .26}" y="${y - r * .13}" width="${r * .1}" height="${r * .26}" rx="2" fill="#2F7FB8"/>` : `<circle cx="${x + r * .54}" cy="${y}" r="${r * .1}" fill="#1F2930" stroke="#A5B1B9" stroke-width="1.2"/>`) + '</g>').join('');
    return `<rect x="${x - r * 1.14}" y="${y - r * 1.08}" width="${r * 2.28}" height="${r * 2.3}" rx="${r * .24}" fill="url(#porc)" stroke="#8C9AA4" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#bowl)" stroke="#7D8B95" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .82}" fill="url(#rotor)" stroke="#2C3740" stroke-width="1.4"/>${holes}<circle cx="${x}" cy="${y}" r="${r * .15}" fill="url(#metal)" stroke="#43505A" stroke-width="1.2"/>`;
}
const spin = (x, y, r, c = C.red) => { // dos flechas de giro
    const one = a => { const p = t => [x + r * Math.cos(t), y + r * Math.sin(t)], [x1, y1] = p(a), [x2, y2] = p(a + .95), [x3, y3] = p(a + 1.12); return `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>` + arrowD(x2 - (x3 - x2) * .2, y2 - (y3 - y2) * .2, x3 + (x3 - x2) * .2, y3 + (y3 - y2) * .2, c, 3.6); };
    return one(-2.1) + one(1.04);
};
// tira de cromatografía: (x, y) esquina superior izquierda; spots = [columna, altura, color, radio]
const strip = (x, y, w, h, spots = [], o = {}) => `<rect x="${x + 3}" y="${y + 3}" width="${w}" height="${h}" fill="#C9D3D9"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFEFA" stroke="#B4BDC3" stroke-width="1.4"/>` + (o.wet ? `<rect x="${x + 1}" y="${o.wet}" width="${w - 2}" height="${y + h - o.wet - 1}" fill="#E1F0F9"/><path d="M${x + 1} ${o.wet} H${x + w - 1}" stroke="#8FC3E4" stroke-width="1.6" stroke-dasharray="3 2"/>` : '') + `<path d="M${x + 6} ${y + h - 30} H${x + w - 6}" stroke="#8A949B" stroke-width="1.6" stroke-dasharray="5 3"/>` +
    spots.map(([c, yy, col, r = 6]) => (yy < y + h - 34 ? `<path d="M${x + c - r * .8} ${yy} L${x + c - r * .35} ${yy + 17} H${x + c + r * .35} L${x + c + r * .8} ${yy} Z" fill="${col}" opacity=".3"/>` : '') + `<ellipse cx="${x + c}" cy="${yy}" rx="${r * 1.2}" ry="${r}" fill="${col}"/>`).join('');
const DYE = { y: '#F2C21A', r: '#E0463A', b: '#2F86CC', p: '#8E44AD', k: '#2B3036' };
const rod = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#8FA6B5" stroke-width="6.5" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#EAF4FA" stroke-width="3.6" stroke-linecap="round"/>`;
const sandHeap = (x, y, w, h) => `<path d="M${x - w / 2} ${y} C${x - w * .25} ${y - h * .2} ${x - w * .14} ${y - h} ${x} ${y - h} C${x + w * .14} ${y - h} ${x + w * .25} ${y - h * .2} ${x + w / 2} ${y} Z" fill="url(#q_sand)"/>` + grains(rnd(w * h / 40, x - w * .16, x + w * .16, y - h * .75, y - 2, 3)) + grains(rnd(w * h / 90, x - w * .36, x + w * .36, y - h * .15, y - 1, 8));

// ---------- composición ----------
const bench = (w = 260, y = 190) => `<rect x="0" y="0" width="${w}" height="${y}" fill="url(#panel)"/><rect x="0" y="${y}" width="${w}" height="40" fill="url(#bench)"/>`;
// Figura por pasos: título, propiedad en la que se basa y una fila de paneles [dibujo, pie]
function buildSteps(title, property, mixture, panels, label = L('Property used', 'Propiedad en la que se basa')) {
    document.title = title.replace(/<[^>]*>/g, '');
    document.querySelector('h1').innerHTML = title;
    document.getElementById('prop').innerHTML = `<span><b>${L('Mixture', 'Mezcla')}</b> ${mixture}</span><span><b>${label}</b> ${property}</span>`;
    const row = document.getElementById('row'); row.classList.add('n' + panels.length);
    panels.forEach(([svg, cap], i) => {
        if (i) row.insertAdjacentHTML('beforeend', '<div class="arrow"><svg viewBox="0 0 20 24"><path d="M3 3 L16 12 L3 21" fill="none" stroke="#1F8A52" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>');
        row.insertAdjacentHTML('beforeend', `<div class="panel"><svg viewBox="0 0 260 210">${bench()}${svg}</svg><div class="n">${i + 1}</div><div class="cap">${cap}</div></div>`);
    });
}
const legend = () => document.querySelector('.canvas').insertAdjacentHTML('beforeend', `<div class="legend"><div><span style="background:${C.green}">✔ ${L('KEEP', 'GUARDAR')}</span>${L('what we want to obtain', 'lo que queremos obtener')}</div><div><span style="background:${C.blue}">→ ${L('NEXT', 'SIGUIENTE')}</span>${L('goes on to the next step', 'pasa al siguiente paso')}</div><div><span style="background:${C.red}">✘ ${L('DISCARD', 'DESECHAR')}</span>${L('we do not need it', 'no lo necesitamos')}</div></div>`);
