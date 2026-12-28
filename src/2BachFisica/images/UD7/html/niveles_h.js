// Niveles de energía del hidrógeno y series de Lyman, Balmer y Paschen.
lienzo(600, 400);
const X0 = 90, X1 = 520, Y = n => 40 + (n === Infinity ? 0 : 0) + (n === 1 ? 320 : n === 2 ? 175 : n === 3 ? 100 : n === 4 ? 62 : n === 5 ? 42 : 20) - 0;
[[1, '−13,6 eV'], [2, '−3,40 eV'], [3, '−1,51 eV'], [4, '−0,85 eV'], [5, '−0,54 eV'], [9, '0']].forEach(([n, e]) => {
    linea(X0, Y(n), X1, Y(n), { c: n === 9 ? C.gris : C.tinta, w: n === 9 ? 1.4 : 2, dash: n === 9 ? '6 4' : undefined });
    texto(X0 - 10, Y(n) + 5, n === 9 ? 'n = ∞' : 'n = ' + n, { anchor: 'end', size: 15 }); texto(X1 + 8, Y(n) + 5, e, { anchor: 'start', size: 14.5 });
});
const serie = (x, nf, ns, c, nom, yl) => { ns.forEach((n, i) => flecha(x + i * 26, Y(n), x + i * 26, Y(nf) - 2, { c, w: 2.2, head: 9 })); texto(x + (ns.length - 1) * 13, yl, nom, { size: 15, c, halo: true }); };
serie(130, 1, [2, 3, 4, 5], '#7b1fa2', 'Lyman (ultravioleta)', 384);
serie(300, 2, [3, 4, 5], C.rojo, 'Balmer (visible)', 238);
serie(440, 3, [4, 5], '#6d4c41', 'Paschen (infrarrojo)', 162);
