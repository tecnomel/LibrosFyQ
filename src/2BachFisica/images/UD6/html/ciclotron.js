// Ciclotrón visto desde arriba: B saliente, protones; semicircunferencias de radio creciente.
lienzo(560, 370);
const cx = 260, cy = 185, h = 13, R = 150;
[[-1], [1]].forEach(([s]) => camino(`M${cx + s * h},${cy - R} A${R},${R} 0 0 ${s > 0 ? 1 : 0} ${cx + s * h},${cy + R} Z`, { fill: '#eef3fa', c: C.tinta, w: 2 }));
for (let x = -120; x <= 120; x += 40) for (let y = -120; y <= 120; y += 40) if (Math.abs(x) > 20 && Math.hypot(x, y) < 138) { E(S, 'circle', { cx: cx + x, cy: cy + y, r: 5, fill: '#fff', stroke: '#90a4ae', 'stroke-width': 1.1 }); punto(cx + x, cy + y, 1.6, '#90a4ae'); }
// B saliente y q > 0: giro horario
let y = cy + 12, r = 24, s = -1, d = `M${cx},${y}`;
const cr = [];
for (let n = 0; n < 9; n++) { d += ` L${cx + s * h},${y.toFixed(1)}`; const y2 = y + (s < 0 ? -2 * r : 2 * r); d += ` A${r},${r} 0 0 1 ${cx + s * h},${y2.toFixed(1)}`; cr.push([y2, s]); y = y2; r = Math.sqrt(r * r + 1900); s = -s; if (r > 138) break; }
const ys = y; d += ` L${cx + s * 0},${y.toFixed(1)}`; camino(d, { c: C.rojo, w: 2.2 });
flecha(cx - 0, ys, cx + (cr.at(-1)[1] < 0 ? 1 : -1) * 215, ys, { c: C.rojo, w: 2.4 });
punto(cx, cy + 12, 4.5, C.rojo);
texto(cx - 175, 60, 'D_1', { italic: true, size: 20 }); texto(cx + 172, 312, 'D_2', { italic: true, size: 20 });
linea(cx - h, cy + R, cx - h, 350, { w: 1.6 }); linea(cx + h, cy + R, cx + h, 350, { w: 1.6 }); linea(cx - h, 350, cx - 60, 350, { w: 1.6 }); linea(cx + h, 350, cx + 34, 350, { w: 1.6 });
texto(cx - 68, 356, 'tensión alterna', { anchor: 'end', size: 15 }); texto(cx + 34, 356, '~', { size: 26, anchor: 'start' });
vecTexto(500, 200, 'B', { size: 20 }); E(S, 'circle', { cx: 530, cy: 193, r: 8, fill: '#fff', stroke: C.tinta, 'stroke-width': 1.5 }); punto(530, 193, 2.4);
