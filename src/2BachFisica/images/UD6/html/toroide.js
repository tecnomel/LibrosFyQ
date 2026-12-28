// Toroide con sus espiras y la circunferencia de radio R para aplicar la ley de Ampère.
lienzo(400, 350);
const cx = 200, cy = 175, a = 78, b = 142, M = 110;
E(S, 'circle', { cx, cy, r: b, fill: '#eceff1', stroke: C.gris, 'stroke-width': 1.4 }); E(S, 'circle', { cx, cy, r: a, fill: '#fff', stroke: C.gris, 'stroke-width': 1.4 });
for (let k = 0; k < 30; k++) { const t = k * 12 * Math.PI / 180, u = t + .1; linea(cx + (a - 5) * Math.cos(t), cy - (a - 5) * Math.sin(t), cx + (b + 5) * Math.cos(u), cy - (b + 5) * Math.sin(u), { c: C.naranja, w: 3 }); }
E(S, 'circle', { cx, cy, r: M, fill: 'none', stroke: C.morado, 'stroke-width': 2.2, 'stroke-dasharray': '7 5' });
const g = 250 * Math.PI / 180, P = [cx + M * Math.cos(g), cy - M * Math.sin(g)]; flecha(P[0], P[1], P[0] - 62 * Math.sin(g) * 1, P[1] - 62 * Math.cos(g), { c: C.azul, w: 3 }); vecTexto(P[0] + 32, P[1] - 46, 'B', { size: 20, c: C.azul });
flecha(cx, cy, cx + M * Math.cos(.6), cy - M * Math.sin(.6), { w: 1.8, head: 10 }); texto(cx + 34, cy - 34, 'R', { italic: true, size: 20 }); punto(cx, cy, 3.5);
