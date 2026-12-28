// Ondas estacionarias en tubos sonoros: abierto por los dos extremos (n = 1, 2, 3) y cerrado por uno (n = 1, 3, 5).
lienzo(800, 330);
const h = 22, alto = 27;
function tubo(x0, L, y, f, cerrado) {
    E(S, 'rect', { x: x0, y: y - alto, width: L, height: 2 * alto, fill: C.moradoClaro, opacity: .6 });
    linea(x0, y - alto, x0 + L, y - alto, { w: 3 }); linea(x0, y + alto, x0 + L, y + alto, { w: 3 });
    if (cerrado) linea(x0, y - alto, x0, y + alto, { w: 6 });
    linea(x0, y, x0 + L, y, { c: C.gris, w: 1, dash: '3 4' });
    camino(curva(x => y - h * f((x - x0) / L), x0, x0 + L, 1.5), { c: C.morado, w: 2.6 });
    camino(curva(x => y + h * f((x - x0) / L), x0, x0 + L, 1.5), { c: C.morado, w: 1.6, dash: '5 4' });
}
texto(200, 24, 'Abierto por los dos extremos', { size: 17, bold: true });
['L = λ_1/2  (fundamental)', 'L = 2 λ_2/2', 'L = 3 λ_3/2'].forEach((s, i) => {
    const n = i + 1, y = 72 + i * 98;
    tubo(70, 260, y, u => Math.cos(n * Math.PI * u), false);
    for (let j = 0; j < n; j++) punto(70 + 260 * (2 * j + 1) / (2 * n), y, 4, C.azul);
    texto(200, y + 48, s, { italic: true, size: 15 });
});
texto(600, 24, 'Cerrado por un extremo', { size: 17, bold: true });
['L = λ_1/4  (fundamental)', 'L = 3 λ_3/4', 'L = 5 λ_5/4'].forEach((s, i) => {
    const n = 2 * i + 1, y = 72 + i * 98;
    tubo(470, 260, y, u => Math.sin(n * Math.PI * u / 2), true);
    for (let j = 0; j <= i; j++) punto(470 + 260 * 2 * j / n, y, 4, C.azul);
    texto(600, y + 48, s, { italic: true, size: 15 });
});
