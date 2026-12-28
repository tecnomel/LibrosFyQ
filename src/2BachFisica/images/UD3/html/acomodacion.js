// Zona de visión nítida (entre el punto remoto R y el punto próximo P) de un ojo normal, uno miope y uno hipermétrope sin gafas.
lienzo(780, 330);
function fila(y, nombre, xR, xP, virtual) {
    const cx = 610, r = 34;
    linea(150, y, 770, y, { c: C.gris, w: 1.2, dash: '4 4' });
    E(S, 'rect', { x: xR, y: y - 11, width: xP - xR, height: 22, fill: C.moradoClaro, stroke: C.morado, 'stroke-width': 1.4 });
    E(S, 'circle', { cx, cy: y, r, fill: '#fafafa', stroke: C.tinta, 'stroke-width': 2 });
    arco(cx, y, r - 3, -55, 55, { c: '#e57373', w: 4 });
    E(S, 'ellipse', { cx: cx - r + 9, cy: y, rx: 5, ry: 13, fill: '#bbdefb', stroke: C.azul, 'stroke-width': 1.5 });
    texto(16, y + 6, nombre, { size: 16, bold: true, anchor: 'start' });
    punto(xP, y, 5, C.rojo); texto(xP, y + 32, 'P', { italic: true, size: 17, c: C.rojo });
    if (virtual) { punto(720, y, 5, C.azul); texto(720, y + 32, 'R', { italic: true, size: 17, c: C.azul }); texto(720, y - 14, '(virtual)', { size: 13, c: C.azul }); }
    else if (xR > 150) { punto(xR, y, 5, C.azul); texto(xR, y + 32, 'R', { italic: true, size: 17, c: C.azul }); }
    if (xR === 150) { flecha(200, y, 156, y, { c: C.morado, w: 1.8, head: 9 }); texto(178, y + 32, virtual ? '∞' : 'R en el ∞', { size: 15, c: virtual ? C.tinta : C.azul }); }
}
texto(330, 22, 'zona de visión nítida', { size: 15, c: C.morado });
fila(62, 'Ojo normal', 150, 505);
fila(166, 'Ojo miope', 385, 545);
fila(270, 'Hipermétrope', 150, 370, true);
