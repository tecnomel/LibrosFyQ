// Anteojos de Kepler (ocular convergente, imagen invertida) y de Galileo (ocular divergente, imagen derecha).
// Haz paralelo que llega de un punto muy lejano; el foco imagen del objetivo coincide con el foco objeto del ocular.
lienzo(800, 520);
const X1 = 190, f1 = 300, f2 = 80, m = 0.13, yi = m * f1;
function anteojo(Y, kepler, titulo) {
    const F = X1 + f1, X2 = kepler ? F + f2 : F - f2, k = yi / f2 * (kepler ? -1 : 1), fin = kepler ? 150 : 170;
    linea(20, Y, 785, Y, { c: C.gris, w: 1.1 });
    [[-34, C.rojo], [0, C.naranja], [34, C.morado]].forEach(([h, c]) => {
        const p2 = h + (yi - h) * (X2 - X1) / f1;
        linea(20, Y + h - m * (X1 - 20), X1, Y + h, { c, w: 1.8 });
        linea(X1, Y + h, X2, Y + p2, { c, w: 1.8 });
        if (!kepler) linea(X2, Y + p2, F, Y + yi, { c, w: 1.2, dash: '5 4' });
        flecha(X2, Y + p2, X2 + fin, Y + p2 + k * fin, { c, w: 1.8, head: 9 });
    });
    lente(X1, Y, 78, true); lente(X2, Y, kepler ? 74 : 58, kepler);
    flechaObj(F, Y, Y + yi, { c: C.verde });
    texto(X1, Y - 90, 'objetivo', { size: 15 }); texto(X2, Y - (kepler ? 86 : 70), 'ocular', { size: 15 });
    texto(F + (kepler ? -8 : 10), Y - 12, "F'_{ob} = F_{oc}", { italic: true, size: 16, halo: true }); punto(F, Y, 4);
    texto(F + (kepler ? -8 : 8), Y + yi + 18, "y'_1", { italic: true, size: 16, c: C.verde, halo: true, anchor: kepler ? 'end' : 'start' });
    texto(20, Y - 98, titulo, { size: 16, bold: true, anchor: 'start' });
    const yc = Y + 112; flecha(X1 + 1, yc, X2 - 1, yc, { c: C.gris, w: 1.3, head: 8, doble: true });
    [X1, X2].forEach(x => linea(x, yc - 6, x, yc + 6, { c: C.gris, w: 1.2 }));
    texto((X1 + X2) / 2, yc - 8, kepler ? "f'_{ob} + f'_{oc}" : "f'_{ob} − |f'_{oc}|", { italic: true, size: 16 });
}
anteojo(120, true, '(a) Kepler'); anteojo(385, false, '(b) Galileo');
