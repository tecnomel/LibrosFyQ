// Dos espejos planos perpendiculares devuelven cualquier rayo paralelo a sí mismo y en sentido contrario.
lienzo(560, 290);
const X = 440, Y = 145, L = 120, k = 68;
[-1, 1].forEach(s => { linea(X, Y, X - L, Y + s * L, { c: C.azul, w: 4.5 });
    for (let t = 8; t < L; t += 12) linea(X - t + 2, Y + s * t, X - t + 12, Y + s * (t + 1), { c: C.gris, w: 1.2 });
    linea(X - k, Y + s * k, X - k - 62, Y + s * (k - 62), { c: C.gris, w: 1.3, dash: '5 4' }); });
flecha(40, Y - k, 210, Y - k, { c: C.rojo, w: 2.4 }); linea(200, Y - k, X - k, Y - k, { c: C.rojo, w: 2.4 });
flecha(X - k, Y - k, X - k, Y + 8, { c: C.rojo, w: 2.4 }); linea(X - k, Y, X - k, Y + k, { c: C.rojo, w: 2.4 });
flecha(X - k, Y + k, 190, Y + k, { c: C.rojo, w: 2.4 }); linea(200, Y + k, 40, Y + k, { c: C.rojo, w: 2.4 });
arco(X - k, Y - k, 30, 180, 270, { c: C.tinta, w: 1.3 }); arco(X - k, Y + k, 30, 90, 180, { c: C.tinta, w: 1.3 });
[-1, 1].forEach(s => { texto(X - k - 44, Y + s * (k - 14) + 5, '45°', { size: 14, halo: true }); texto(X - k - 15, Y + s * (k - 42) + 5, '45°', { size: 14, halo: true }); });
camino(`M${X - 14},${Y - 14} L${X - 28},${Y} L${X - 14},${Y + 14}`, { c: C.tinta, w: 1.3 });
texto(30, Y - k + 6, 'a', { italic: true, size: 19, c: C.rojo }); texto(30, Y + k + 6, 'b', { italic: true, size: 19, c: C.rojo });
