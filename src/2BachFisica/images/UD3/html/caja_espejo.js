// Enunciado: caja con un espejo plano que desvía el rayo que entra por la izquierda. El ángulo del espejo es 25° y el de salida, 50°.
lienzo(620, 280);
const x0 = 90, y0 = 30, x1 = 560, y1 = 225, A = 25 * Math.PI / 180, xm = 180, yr = 125;
const xe = xm + (yr - y0 - 5) / Math.tan(A) - 6, xs = xe + (y1 - yr) / Math.tan(2 * A), g = { c: '#546e7a', w: 9 };
linea(x0, y0, x1, y0, g); linea(x1, y0, x1, y1, g); linea(x0, y0, x0, yr - 20, g); linea(x0, yr + 20, x0, y1, g); linea(x0, y1, xs - 24, y1, g); linea(xs + 24, y1, x1, y1, g);
const L = 395; linea(xm, y0 + 5, xm + L * Math.cos(A), y0 + 5 + L * Math.sin(A), { c: C.azul, w: 5 });
flecha(15, yr, 160, yr, { c: C.rojo, w: 2.4 }); linea(150, yr, xe, yr, { c: C.rojo, w: 2.4 });
flecha(xe, yr, xs + 34, y1 + 34 * Math.tan(2 * A), { c: C.rojo, w: 2.4 });
arco(xm, y0 + 2, 105, -25, 0, { c: C.tinta, w: 1.5 }); texto(xm + 124, y0 + 32, 'α', { italic: true, size: 20 });
linea(xs + 26, y1, 610, y1, { c: C.gris, w: 1.3, dash: '5 4' }); arco(xs, y1, 44, -50, 0, { c: C.tinta, w: 1.5 }); texto(xs + 66, y1 + 30, '50°', { size: 17 });
texto(400, 88, 'espejo', { size: 15, c: C.azul, anchor: 'start' });
