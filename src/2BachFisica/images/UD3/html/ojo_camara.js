// Comparación entre la cámara fotográfica y el ojo: lente, diafragma y superficie sensible.
lienzo(800, 280);
const Y = 130;
function rayos(xo, xl, xi, y) { // objeto en xo, lente en xl, imagen en xi (rayo por el centro y dos por los bordes)
    const yi = y * (xi - xl) / (xl - xo);
    [-18, 0, 18].forEach(h => { linea(xo, Y - y, xl, Y + h, { c: C.naranja, w: 1.6 }); linea(xl, Y + h, xi, Y + yi, { c: C.naranja, w: 1.6 }); });
    flechaObj(xo, Y, Y - y); flechaObj(xi, Y, Y + yi, { c: C.rojo, w: 2.6 });
}
linea(20, Y, 372, Y, { c: C.gris, w: 1.1 }); linea(420, Y, 760, Y, { c: C.gris, w: 1.1 });
// cámara
caja(222, Y - 72, 142, 144, { fill: '#f3f3f6', c: C.tinta, rx: 8 });
caja(190, Y - 42, 34, 84, { fill: '#e3e3ea', c: C.tinta, rx: 3 });
E(S, 'ellipse', { cx: 206, cy: Y, rx: 9, ry: 36, fill: '#bbdefb', stroke: C.azul, 'stroke-width': 1.8 });
[-1, 1].forEach(s => linea(230, Y + s * 22, 230, Y + s * 58, { c: '#6d4c41', w: 6 }));
linea(350, Y - 52, 350, Y + 52, { c: '#e57373', w: 7 });
rayos(40, 206, 346, 48);
// ojo
const cx = 660, R = 80, xl = cx - R + 26;
E(S, 'circle', { cx, cy: Y, r: R, fill: '#fafafa', stroke: C.tinta, 'stroke-width': 2.2 });
arco(cx, Y, R - 4, -58, 58, { c: '#e57373', w: 7 });
camino(`M${cx - R + 11},${Y - 40} Q${cx - R - 30},${Y} ${cx - R + 11},${Y + 40}`, { c: C.azul, w: 2.4, fill: '#e3f2fd' });
E(S, 'ellipse', { cx: xl, cy: Y, rx: 10, ry: 28, fill: '#bbdefb', stroke: C.azul, 'stroke-width': 1.8 });
[-1, 1].forEach(s => linea(xl - 15, Y + s * 22, xl - 15, Y + s * 44, { c: '#6d4c41', w: 6 }));
rayos(436, xl, cx + R - 9, 48);
texto(200, 26, '(a) Cámara fotográfica', { size: 16, bold: true }); texto(600, 26, '(b) Ojo', { size: 16, bold: true });
const et = (x1, y1, x2, y2, t, a) => { linea(x1, y1, x2, y2, { c: C.gris, w: 1 }); texto(x2 + (a === 'end' ? -4 : a === 'start' ? 4 : 0), y2 + (a ? 5 : 16), t, { size: 15, anchor: a, halo: true }); };
et(206, Y + 34, 176, Y + 88, 'objetivo'); et(230, Y + 58, 262, Y + 112, 'diafragma'); et(350, Y + 52, 345, Y + 88, 'sensor');
et(cx - R - 6, Y + 14, 545, Y + 78, 'córnea', 'end'); et(xl, Y + 26, 596, Y + 112, 'cristalino', 'end'); et(xl - 15, Y - 42, 560, Y - 78, 'iris', 'end'); et(cx + 48, Y + 58, 725, Y + 98, 'retina', 'start');
