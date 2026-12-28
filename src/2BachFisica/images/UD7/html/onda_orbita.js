// Onda estacionaria del electrón en una órbita: solo cabe un número entero de longitudes de onda.
lienzo(560, 280);
function orbita(cx, n, titulo, c, vueltas = 1) {
    const cy = 125, R = 82, A = 13;
    E(S, 'circle', { cx, cy, r: R, fill: 'none', stroke: C.gris, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' });
    let d = ''; for (let t = 0; t <= 2 * Math.PI * vueltas + 1e-6; t += .02) { const r = R + A * Math.sin(n * t); d += (d ? ' L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ',' + (cy - r * Math.sin(t)).toFixed(1); }
    camino(d, { c, w: 2.4 }); bola(cx, cy, 9, { fill: '#ef5350' }); texto(cx, cy + 5, '+', { c: '#fff', bold: true, size: 14 });
    titulo.forEach((s, i) => texto(cx, 246 + 20 * i, s, { size: 15.5 }));
}
orbita(140, 4, ['(a) Permitida: 2πr = 4λ'], C.azul);
orbita(420, 4.4, ['(b) No permitida: la onda no', 'encaja y se anula'], C.rojo, 2);
