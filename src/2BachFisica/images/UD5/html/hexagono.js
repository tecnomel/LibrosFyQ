// Cinco cargas +Q y una carga −Q en los vértices de un hexágono regular; O es el centro.
lienzo(400, 340);
const cx = 200, cy = 170, a = 120, V = k => [cx + a * Math.cos(k * Math.PI / 3), cy - a * Math.sin(k * Math.PI / 3)];
camino('M' + [0, 1, 2, 3, 4, 5].map(k => V(k).map(n => n.toFixed(1)).join(',')).join(' L') + ' Z', { c: C.gris, w: 1.8 });
linea(cx, cy, ...V(2), { c: C.gris, w: 1.2, dash: '5 4' }); texto(cx - 42, cy - 44, 'a', { italic: true, size: 18, halo: true });
for (let k = 0; k < 6; k++) {
    const [x, y] = V(k), neg = k === 0;
    bola(x, y, 13, { fill: neg ? '#42a5f5' : '#ef5350' }); texto(x, y + 6, neg ? '−' : '+', { c: '#fff', size: 18, bold: true });
    texto(x + (k % 3 === 0 ? (neg ? 34 : -34) : 0), y + (k % 3 === 0 ? 6 : (k < 3 ? -20 : 32)), neg ? '−Q' : '+Q', { italic: true, size: 17 });
}
punto(cx, cy, 4.5); texto(cx + 14, cy + 20, 'O', { italic: true, size: 18 });
