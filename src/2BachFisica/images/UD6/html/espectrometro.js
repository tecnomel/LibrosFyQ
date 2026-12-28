// Espectrómetro de masas: iones acelerados con V que describen semicircunferencias en un campo entrante.
lienzo(600, 330);
aspas(150, 100, 580, 300, 40, false); E(S, 'rect', { x: 130, y: 84, width: 450, height: 230, fill: 'none', stroke: C.gris, 'stroke-width': 1.5, 'stroke-dasharray': '6 4' });
const x0 = 500, y0 = 84; // entrada por arriba moviéndose hacia abajo; B entrante, q > 0 -> F hacia la derecha: se dibuja con entrada a la izquierda
const xe = 170;
[[130, C.rojo, 'm_1'], [165, C.azul, 'm_2']].forEach(([R, c, n]) => { camino(`M${xe},${y0} A${R},${R} 0 0 0 ${xe + 2 * R},${y0}`, { c, w: 2.4 }); punto(xe + 2 * R, y0, 5, c); texto(xe + 2 * R, y0 - 14, n, { italic: true, c, size: 18 }); });
linea(400, y0, 545, y0, { c: C.tinta, w: 4 }); texto(472, 36, 'detector', { size: 15 });
flecha(xe, 26, xe, 82, { c: C.verde, w: 2.4 }); vecTexto(xe + 16, 76, 'v', { size: 18, c: C.verde });
E(S, 'rect', { x: xe - 34, y: 4, width: 68, height: 20, fill: '#ffe0b2', stroke: C.naranja, 'stroke-width': 1.4 }); texto(xe + 44, 20, 'fuente de iones', { size: 15, anchor: 'start' });
linea(xe - 36, 48, xe - 8, 48, { w: 3 }); linea(xe + 8, 48, xe + 36, 48, { w: 3 }); texto(xe - 52, 42, 'V', { italic: true, size: 18 });
vecTexto(555, 290, 'B', { size: 19 });
flecha(xe, y0, xe + 58, y0, { c: C.naranja, w: 2.2 }); vecTexto(xe + 68, y0 + 22, 'F', { size: 17, c: C.naranja });
