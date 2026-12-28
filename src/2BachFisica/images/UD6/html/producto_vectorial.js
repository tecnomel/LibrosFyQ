// Regla cíclica del producto vectorial de los vectores unitarios.
lienzo(330, 250);
const cx = 165, cy = 135, R = 78, P = [90, 330, 210].map(g => [cx + R * Math.cos(g * Math.PI / 180), cy - R * Math.sin(g * Math.PI / 180)]);
[[62, -2], [-58, -122], [182, 118]].forEach(([a0, a1]) => { // arcos en sentido horario
    arco(cx, cy, R, a1, a0, { c: C.morado, w: 2.6 });
    const t = a1 * Math.PI / 180, u = t + .12; flecha(cx + R * Math.cos(u), cy - R * Math.sin(u), cx + R * Math.cos(t), cy - R * Math.sin(t), { c: C.morado, w: 2.6, head: 13 });
});
['i', 'j', 'k'].forEach((s, n) => { E(S, 'circle', { cx: P[n][0], cy: P[n][1], r: 23, fill: C.moradoClaro ?? '#ede7f6', stroke: C.morado, 'stroke-width': 2 }); vecTexto(P[n][0], P[n][1] + 9, s, { size: 22 }); });
texto(cx, cy + 6, '+', { size: 28, bold: true, c: C.morado });
