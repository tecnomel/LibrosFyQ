// Contracción de la longitud: la misma nave en reposo y con v = 0,8c (factor 0,6).
lienzo(640, 304);
function nave(x, y, k) {
    const g = G(S, { transform: `translate(${x} ${y}) scale(${k} 1)` });
    camino('M0,-24 L190,-24 C240,-24 280,-10 300,0 C280,10 240,24 190,24 L0,24 Z', { fill: '#eceff1', c: C.tinta, w: 1.8, p: g });
    camino('M0,-24 L-26,-46 L46,-24 Z', { fill: '#b39ddb', c: C.tinta, w: 1.5, p: g }); camino('M0,24 L-26,46 L46,24 Z', { fill: '#b39ddb', c: C.tinta, w: 1.5, p: g });
    [70, 115, 160].forEach(u => E(g, 'circle', { cx: u, cy: 0, r: 9, fill: '#90caf9', stroke: C.tinta, 'stroke-width': 1.3 }));
}
nave(150, 65, 1); cota(124, 126, 450, 126, '', {}); texto(287, 148, 'L_0', { italic: true, size: 19 }); texto(70, 70, 'en reposo', { size: 16 });
nave(150 + 0, 205, .6); cota(150 - 26 * .6, 264, 150 + 300 * .6, 264, '', {}); texto(232, 286, 'L = 0,6 L_0', { italic: true, size: 19 }); texto(70, 210, 'v = 0,8c', { italic: true, size: 17 });
flecha(365, 205, 450, 205, { c: C.verde, w: 2.8 }); vecTexto(410, 194, 'v', { size: 19, c: C.verde });
