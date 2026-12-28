// Dos cargas y un punto P en la misma recta, fuera del segmento que las une.
lienzo(520, 130);
linea(30, 55, 490, 55, { c: C.gris, w: 1.4, dash: '6 4' });
const X = c => 80 + 60 * c;
[[0, 'q_1'], [4, 'q_2']].forEach(([c, n]) => { bola(X(c), 55, 13, { fill: '#ffb74d' }); texto(X(c), 32, n, { italic: true, size: 19 }); });
punto(X(6), 55, 5); texto(X(6), 36, 'P', { italic: true, size: 19 });
cota(X(0), 92, X(4), 92, '', {}); texto(X(2), 114, '4 cm', { size: 16 }); cota(X(4), 92, X(6), 92, '', {}); texto(X(5), 114, '2 cm', { size: 16 });
