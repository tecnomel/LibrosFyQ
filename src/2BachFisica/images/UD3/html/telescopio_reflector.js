// Telescopio reflector de Newton: espejo cóncavo (objetivo), espejo plano a 45° y ocular en el lateral del tubo.
lienzo(780, 370);
const Y = 255, XP = 660, f = 440, XS = 350, d = XS - (XP - f), fo = 34, YF = Y - d, YO = YF - fo, h0 = 80;
// tubo
E(S, 'rect', { x: 60, y: Y - h0, width: 625, height: 2 * h0, fill: '#f6f5fa' });
linea(60, Y + h0, 685, Y + h0, { w: 3 }); linea(60, Y - h0, XS - 26, Y - h0, { w: 3 }); linea(XS + 26, Y - h0, 685, Y - h0, { w: 3 }); linea(685, Y - h0, 685, Y + h0, { w: 3 });
[-26, 26].forEach(q => linea(XS + q, Y - h0, XS + q, YO - 6, { w: 3 }));
linea(30, Y, 690, Y, { c: C.gris, w: 1.1, dash: '6 4' });
// rayos
const a = [XS - 34, Y - 34], b = [XS + 34, Y + 34];
[[-62, C.rojo], [-48, C.naranja], [48, C.verde], [62, C.morado]].forEach(([h, c]) => {
    const x = XP - 0.0022 * h * h; flecha(25, Y + h, 120, Y + h, { c, w: 1.8, head: 9 }); linea(110, Y + h, x, Y + h, { c, w: 1.8 });
    const p = [x, Y + h], q = cortaSegmento(p, V.res([XP - f, Y], p), a, b);
    linea(p[0], p[1], q[0], q[1], { c, w: 1.8 });
    const r = V.res([XS, YF], q), t = (YO - q[1]) / r[1], o = [q[0] + r[0] * t, YO];
    linea(q[0], q[1], o[0], o[1], { c, w: 1.8 }); linea(o[0], o[1], o[0], YO - 40, { c, w: 1.8 });
});
espejo(XP, Y, 72, 0.0022);
linea(a[0], a[1], b[0], b[1], { c: C.azul, w: 5 });
// ocular (lente convergente horizontal) y ojo
linea(XS - 24, YO, XS + 24, YO, { c: C.azul, w: 2.6 }); [-1, 1].forEach(s => camino(`M${XS + s * 17},${YO - 7} L${XS + s * 24},${YO} L${XS + s * 17},${YO + 7}`, { c: C.azul, w: 2.4 }));
E(S, 'circle', { cx: XS, cy: YO - 58, r: 18, fill: '#fafafa', stroke: C.tinta, 'stroke-width': 1.8 }); E(S, 'ellipse', { cx: XS, cy: YO - 45, rx: 8, ry: 3.5, fill: '#bbdefb', stroke: C.azul, 'stroke-width': 1.3 });
punto(XS, YF, 4, C.tinta);
texto(XS + 40, YF + 6, 'F', { italic: true, size: 17, anchor: 'start' }); linea(XS + 5, YF, XS + 37, YF, { c: C.gris, w: 1 });
texto(XS + 40, YO + 4, 'ocular', { size: 15, anchor: 'start' });
texto(560, Y - h0 - 14, 'espejo cóncavo (objetivo)', { size: 15 }); linea(600, Y - h0 - 8, XP - 12, Y - 62, { c: C.gris, w: 1 });
texto(XS + 20, Y + h0 + 24, 'espejo plano a 45°', { size: 15 }); linea(XS + 24, Y + h0 + 8, XS + 28, Y + 32, { c: C.gris, w: 1 });
texto(80, Y + h0 + 24, 'luz del astro', { size: 15 });
