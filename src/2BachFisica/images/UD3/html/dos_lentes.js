// Sistema de dos lentes (1 cm = 7 px): convergente de f' = 12 cm y divergente de f' = -10 cm separadas 45 cm, objeto a 20 cm.
// La imagen y'_1 de la primera lente hace de objeto de la segunda. Las alturas están a otra escala.
lienzo(780, 300);
const Y = 130, X1 = 190, X2 = X1 + 45 * 7, caja_ = [0, 0, 780, 300];
const r1 = sistema({ tipo: 'convergente', X0: X1, Y0: Y, f: 84, s: -140, y: 44, h: 80, caja: caja_, hastaX: X2, etiquetas: { F: 'F_1', Fp: "F_1'" } });
const r2 = sistema({ tipo: 'divergente', X0: X2, Y0: Y, f: -70, s: r1.Bp[0] - X2, y: Y - r1.Bp[1], h: 90, caja: caja_, sinObjeto: true, etiquetas: { F: 'F_2', Fp: '' } });
texto(X2 - 70, Y - 12, "F_2'", { italic: true, size: 17, halo: true });
texto(X1, 30, 'lente 1', { size: 15 }); texto(X2, 22, 'lente 2', { size: 15 });
texto(r1.B[0] - 8, r1.B[1] + 4, 'y', { italic: true, anchor: 'end', size: 17, c: C.verde });
texto(r1.Bp[0] - 6, r1.Bp[1] + 20, "y'_1", { italic: true, anchor: 'end', size: 17, c: C.naranja, halo: true });
texto(r2.Bp[0] - 6, r2.Bp[1] + 22, "y'_2", { italic: true, size: 17, c: C.naranja, halo: true });
const yc = 270;
[[X1 - 140, X1, 's_1'], [X1, r1.Bp[0], "s'_1"], [r1.Bp[0], X2, 's_2']].forEach(([a, b, t]) => {
    flecha(a + 2, yc, b - 2, yc, { c: C.gris, w: 1.3, head: 8, doble: true }); texto((a + b) / 2, yc - 7, t, { italic: true, size: 16 });
});
[X1 - 140, X1, r1.Bp[0], X2].forEach(x => linea(x, yc - 6, x, yc + 6, { c: C.gris, w: 1.2 }));
