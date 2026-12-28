// Esquema de un colisionador circular: dos haces en sentidos opuestos que chocan en un detector.
lienzo(560, 330);
const cx = 250, cy = 165, R = 125;
E(S, 'circle', { cx, cy, r: R, fill: 'none', stroke: '#cfd8dc', 'stroke-width': 30 });
for (let k = 0; k < 12; k++) { const t = (k * 30 + 15) * Math.PI / 180; E(S, 'rect', { x: cx + R * Math.cos(t) - 14, y: cy - R * Math.sin(t) - 19, width: 28, height: 38, rx: 4, fill: '#90caf9', stroke: C.azul, 'stroke-width': 1.3, transform: `rotate(${-(k * 30 + 15)} ${cx + R * Math.cos(t)} ${cy - R * Math.sin(t)})` }); }
E(S, 'circle', { cx, cy, r: R + 5, fill: 'none', stroke: C.rojo, 'stroke-width': 2.2 }); E(S, 'circle', { cx, cy, r: R - 5, fill: 'none', stroke: C.verde, 'stroke-width': 2.2 });
const fl = (r, g, s, c) => { const t = g * Math.PI / 180, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t); flecha(x + s * 8 * Math.sin(t), y + s * 8 * Math.cos(t), x - s * 8 * Math.sin(t), y - s * 8 * Math.cos(t), { c, w: 2.2, head: 13 }); };
[60, 180, 300].forEach(g => { fl(R + 5, g, 1, C.rojo); fl(R - 5, g, -1, C.verde); });
E(S, 'rect', { x: cx + R - 30, y: cy - 24, width: 60, height: 48, rx: 6, fill: '#ffe0b2', stroke: C.naranja, 'stroke-width': 2 });
let p = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 7 : 18; p += (i ? ' L' : 'M') + (cx + R + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); } camino(p + ' Z', { fill: '#ffeb3b', c: C.rojo, w: 1.4 });
texto(cx + R + 42, cy - 4, 'choque y', { anchor: 'start', size: 16 }); texto(cx + R + 42, cy + 16, 'detector', { anchor: 'start', size: 16 });
texto(cx, cy - 10, 'los imanes', { size: 15, c: C.azul }); texto(cx, cy + 10, 'curvan los haces', { size: 15, c: C.azul });
