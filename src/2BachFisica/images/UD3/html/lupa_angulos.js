// Aumento angular de la lupa: el objeto a 25 cm del ojo se ve con un ángulo pequeño; en el foco de una lupa, con uno mayor.
lienzo(800, 250);
const Y = 130, y = 48;
function ojoP(x, yy) { const r = 17; E(S, 'circle', { cx: x + r, cy: yy, r, fill: '#fafafa', stroke: C.tinta, 'stroke-width': 1.8 }); E(S, 'ellipse', { cx: x + 5, cy: yy, rx: 3.5, ry: 8, fill: '#bbdefb', stroke: C.azul, 'stroke-width': 1.3 }); }
function cota(a, b, yc, t) { flecha(a + 1, yc, b - 1, yc, { c: C.gris, w: 1.3, head: 8, doble: true }); texto((a + b) / 2, yc + 19, t, { size: 15, italic: t.length < 4 }); [a, b].forEach(x => linea(x, yc - 6, x, yc + 6, { c: C.gris, w: 1.2 })); }
// (a) a simple vista
linea(20, Y, 360, Y, { c: C.gris, w: 1.1 });
linea(45, Y - y, 325, Y, { c: C.rojo, w: 1.8 }); flechaObj(45, Y, Y - y);
const a = Math.atan(y / 280) * 180 / Math.PI; arco(325, Y, 90, 180 - a, 180, { c: C.azul, w: 2 }); texto(218, Y - 4, 'ω', { italic: true, size: 17, c: C.azul });
ojoP(325, Y); cota(45, 325, Y + 50, '25 cm'); texto(36, Y - y / 2 + 6, 'y', { italic: true, size: 17, c: C.verde, anchor: 'end' });
// (b) con la lupa y el objeto en el foco
const X = 580, f = 92, m = y / f; linea(410, Y, 790, Y, { c: C.gris, w: 1.1 });
linea(X - f, Y - y, X, Y, { c: C.naranja, w: 1.8 }); linea(X, Y, X + 118, Y + 118 * m, { c: C.naranja, w: 1.8 });
linea(X - f, Y - y, X, Y - y, { c: C.rojo, w: 1.8 }); linea(X, Y - y, X + 118, Y - y + 118 * m, { c: C.rojo, w: 1.8 });
[[0, C.naranja], [-y, C.rojo]].forEach(([h, c]) => linea(X, Y + h, X - 150, Y + h - 150 * m, { c, w: 1.2, dash: '5 4' }));
lente(X, Y, 76, true); flechaObj(X - f, Y, Y - y);
const b = Math.atan(m) * 180 / Math.PI; arco(X, Y, 44, 180 - b, 180, { c: C.azul, w: 2 }); texto(X - 58, Y - 8, "ω'", { italic: true, size: 17, c: C.azul, halo: true });
marcaEje(X - f, Y, 'F', { dx: -12 }); marcaEje(X + f, Y, "F'", { dx: 10, dy: -9 });
ojoP(X + 122, Y + 38); cota(X - f, X, Y + 88, "f'");
texto(190, 24, '(a) A simple vista', { size: 16, bold: true }); texto(590, 24, '(b) Con la lupa', { size: 16, bold: true });
