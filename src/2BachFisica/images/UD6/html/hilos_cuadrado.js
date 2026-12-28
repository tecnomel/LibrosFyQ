// Cuatro hilos con corrientes salientes en los vértices de un cuadrado; O centro y P punto medio de un lado.
lienzo(360, 330);
const a = 180, x = 90, y = 50;
E(S, 'rect', { x, y, width: a, height: a, fill: 'none', stroke: C.gris, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' });
[[x, y, 'A', -26, -8], [x + a, y, 'B', 26, -8], [x + a, y + a, 'C', 26, 14], [x, y + a, 'D', -26, 14]].forEach(([X, Y, n, dx, dy]) => { corriente(X, Y, 13, true); texto(X + dx, Y + dy, n, { italic: true, size: 18 }); });
punto(x + a / 2, y + a / 2, 4.5); texto(x + a / 2 + 14, y + a / 2 + 5, 'O', { italic: true, size: 18, anchor: 'start' }); punto(x + a / 2, y + a, 4.5); texto(x + a / 2, y + a - 12, 'P', { italic: true, size: 18 });
cota(x, y + a + 42, x + a, y + a + 42, '', {}); texto(x + a / 2, y + a + 66, '20 cm', { size: 16 });
