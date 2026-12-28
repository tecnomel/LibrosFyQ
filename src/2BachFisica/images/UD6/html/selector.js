// Selector de velocidades: E hacia abajo y B entrante; las fuerzas se compensan si v = E/B.
lienzo(620, 270);
aspas(160, 80, 480, 200, 40, false);
E(S, 'rect', { x: 120, y: 42, width: 380, height: 14, fill: '#ef9a9a', stroke: C.rojo }); texto(310, 34, '+  +  +  +  +  +  +  +', { size: 17, bold: true, c: C.rojo });
E(S, 'rect', { x: 120, y: 214, width: 380, height: 14, fill: '#90caf9', stroke: C.azul }); texto(310, 250, '−  −  −  −  −  −  −  −', { size: 17, bold: true, c: C.azul });
[80, 540].forEach(x => { linea(x, 60, x, 125, { w: 5 }); linea(x, 145, x, 210, { w: 5 }); });
flecha(20, 135, 606, 135, { c: C.verde, w: 2.4 }); vecTexto(46, 124, 'v', { size: 18, c: C.verde }); texto(580, 118, 'v = E/B', { italic: true, size: 16, c: C.verde });
camino('M120,135 C260,135 390,120 480,62', { c: C.gris, w: 1.8, dash: '6 4' }); texto(420, 78, 'más rápidas', { size: 14.5, halo: true });
camino('M120,135 C260,135 390,150 480,208', { c: C.gris, w: 1.8, dash: '6 4' }); texto(420, 202, 'más lentas', { size: 14.5, halo: true });
bola(230, 135, 11, { fill: '#ef5350' }); texto(230, 141, '+', { c: '#fff', size: 16, bold: true });
flecha(230, 124, 230, 76, { c: C.rojo, w: 2.4 }); vecTexto(262, 92, 'F_m', { size: 17, c: C.rojo }); flecha(230, 146, 230, 194, { c: C.azul, w: 2.4 }); vecTexto(262, 194, 'F_e', { size: 17, c: C.azul });
