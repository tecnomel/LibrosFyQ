// Dos esferas iguales con la misma carga: la repulsión eléctrica equilibra a la atracción gravitatoria a cualquier distancia.
lienzo(560, 170);
E(S, 'rect', { x: 20, y: 40, width: 520, height: 74, fill: '#f3f6fa', stroke: 'none' });
linea(20, 40, 540, 40, { c: C.gris, w: 3 }); linea(20, 114, 540, 114, { c: C.gris, w: 3 });
[[130, 1], [430, -1]].forEach(([x, s]) => {
    flecha(x, 77, x + s * 74, 77, { c: C.verde, w: 2.6 }); vecTexto(x + s * 62, 66, 'F_g', { size: 17, c: C.verde });
    flecha(x, 77, x - s * 74, 77, { c: C.rojo, w: 2.6 }); vecTexto(x - s * 62, 66, 'F_e', { size: 17, c: C.rojo });
    bola(x, 77, 17, { fill: '#ef5350' }); texto(x, 83, '+', { c: '#fff', size: 20, bold: true }); texto(x, 32, 'm, q', { italic: true, size: 17 });
});
cota(130, 138, 430, 138, '', {}); texto(280, 160, 'r', { italic: true, size: 18 });
