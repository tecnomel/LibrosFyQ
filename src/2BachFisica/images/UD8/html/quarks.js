// Composición en quarks del protón y del neutrón.
lienzo(460, 220);
function nucleon(cx, qs, n, f) {
    E(S, 'circle', { cx, cy: 92, r: 78, fill: f, stroke: C.gris, 'stroke-width': 1.6 });
    const P = [[-33, -24], [33, -24], [0, 36]].map(([a, b]) => [cx + a, 92 + b]);
    [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => linea(...P[a], ...P[b], { c: C.naranja, w: 3, dash: '3 4' }));
    qs.forEach((q, i) => { E(S, 'circle', { cx: P[i][0], cy: P[i][1], r: 21, fill: q === 'u' ? '#ef5350' : '#42a5f5', stroke: C.tinta, 'stroke-width': 1.4 }); texto(P[i][0], P[i][1] + 7, q, { italic: true, size: 22, c: '#fff' }); });
    texto(cx, 204, n, { size: 16 });
}
nucleon(115, ['u', 'u', 'd'], 'protón: uud', '#fdecea'); nucleon(345, ['d', 'd', 'u'], 'neutrón: udd', '#e8f1fb');
