// Dos masas iguales en (-4, 0) y (4, 0) m y campo en P(0, 3): las componentes horizontales se anulan.
lienzo(560, 330);
const k = 52, ox = 280, oy = 235, X = x => ox + k * x, Y = y => oy - k * y;
flecha(20, oy, 540, oy, { c: C.gris, w: 1.5, head: 10 }); flecha(ox, 315, ox, 18, { c: C.gris, w: 1.5, head: 10 });
texto(534, oy + 24, 'x (m)', { italic: true, size: 16 }); texto(ox + 28, 24, 'y (m)', { italic: true, size: 16 });
[-4, 4].forEach(x => { linea(X(0), Y(3), X(x), Y(0), { c: C.gris, w: 1.3, dash: '5 4' }); bola(X(x), Y(0), 14); texto(X(x), Y(0) + 38, `(${x < 0 ? '−4' : '4'}, 0)`, { size: 15 }); });
texto(X(-4), Y(0) - 22, 'm', { italic: true, size: 18 }); texto(X(4), Y(0) - 22, 'm', { italic: true, size: 18 });
const g = 92; [-1, 1].forEach(s => { const x1 = X(0) + s * .8 * g, y1 = Y(3) + .6 * g; flecha(X(0), Y(3), x1, y1, { c: C.azul, w: 2.8 }); linea(x1, y1, X(0), Y(3) + 1.2 * g, { c: C.azul, w: 1.1, dash: '4 4' }); });
flecha(X(0), Y(3), X(0), Y(3) + 1.2 * g, { c: C.rojo, w: 3.2 });
vecTexto(X(0) - 92, Y(3) + 46, 'g_1', { size: 18, c: C.azul }); vecTexto(X(0) + 92, Y(3) + 46, 'g_2', { size: 18, c: C.azul }); vecTexto(X(0) + 18, Y(3) + 100, 'g', { size: 19, c: C.rojo });
punto(X(0), Y(3), 5); texto(X(0) - 40, Y(3) - 10, 'P(0, 3)', { size: 16 }); texto(X(-2) - 24, Y(1.5) + 2, '5 m', { size: 15, halo: true });
