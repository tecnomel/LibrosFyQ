// Evolución de las estrellas según su masa.
lienzo(860, 330);
const grad = (id, c0, c1) => { const g = E(DEFS, 'radialGradient', { id }); E(g, 'stop', { offset: '0%', 'stop-color': c0 }); E(g, 'stop', { offset: '100%', 'stop-color': c1 }); };
grad('sol', '#fff9c4', '#fbc02d'); grad('azul', '#ffffff', '#64b5f6'); grad('roja', '#ffcc80', '#e64a19'); grad('neb', '#d1c4e9', '#ede7f6');
const astro = (x, y, r, f, o = {}) => E(S, 'circle', { cx: x, cy: y, r, fill: f, stroke: o.c ?? 'none', 'stroke-width': o.w ?? 0 });
const T = (x, y, s, o = {}) => s.split('|').forEach((q, i) => texto(x, y + i * 17, q, { size: 14.5, ...o }));
const fl = (a, b, c, d) => flecha(a, b, c, d, { c: C.gris, w: 2, head: 11 });
// nebulosa
[[70, 165, 34], [48, 150, 24], [94, 152, 26], [58, 184, 24], [88, 184, 22]].forEach(([x, y, r]) => astro(x, y, r, 'url(#neb)'));
[[60, 160], [80, 172], [72, 148], [92, 160], [50, 178]].forEach(([x, y]) => punto(x, y, 2, C.morado));
T(70, 230, 'nube de gas|y polvo'); fl(122, 145, 186, 92); fl(122, 185, 186, 238);
// fila superior: masa parecida a la del Sol
astro(222, 80, 20, 'url(#sol)', { c: '#f9a825', w: 1.2 }); T(222, 122, 'estrella como|el Sol');
fl(262, 80, 330, 80); astro(385, 80, 42, 'url(#roja)'); T(385, 142, 'gigante roja'); fl(438, 80, 520, 80);
E(S, 'circle', { cx: 575, cy: 80, r: 30, fill: 'none', stroke: '#80cbc4', 'stroke-width': 11, opacity: .7 }); astro(575, 80, 6, '#ffffff', { c: C.azul, w: 1.6 }); T(575, 142, 'enana blanca y|nebulosa planetaria');
// fila inferior: masa grande
astro(222, 250, 29, 'url(#azul)', { c: C.azul, w: 1.2 }); T(222, 300, 'estrella de|gran masa');
fl(262, 250, 318, 250); astro(385, 250, 56, 'url(#roja)'); T(385, 324, 'supergigante roja'); fl(452, 250, 520, 250);
let p = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = i % 2 ? 18 : 42; p += (i ? ' L' : 'M') + (575 + r * Math.cos(a)).toFixed(1) + ',' + (250 + r * Math.sin(a)).toFixed(1); }
camino(p + ' Z', { fill: '#ffe082', c: C.naranja, w: 1.6 }); T(575, 312, 'supernova');
fl(628, 236, 694, 206); fl(628, 264, 694, 290);
astro(724, 198, 8, '#cfd8dc', { c: C.tinta, w: 1.5 }); T(742, 194, 'estrella|de neutrones', { anchor: 'start' });
E(S, 'ellipse', { cx: 724, cy: 294, rx: 27, ry: 8, fill: 'none', stroke: C.naranja, 'stroke-width': 3 }); astro(724, 294, 11, '#000'); T(760, 299, 'agujero negro', { anchor: 'start' });
