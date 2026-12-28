// Reloj de luz: en reposo (tiempo propio) y visto desde un sistema en el que se mueve con velocidad v.
lienzo(720, 300);
const Y0 = 60, Y1 = 220, espejo = (x, w = 44) => { linea(x - w, Y0, x + w, Y0, { c: C.azul, w: 5 }); linea(x - w, Y1, x + w, Y1, { c: C.azul, w: 5 }); };
espejo(100); flecha(94, Y1, 94, Y0 + 4, { c: C.naranja, w: 2.6 }); flecha(106, Y0, 106, Y1 - 4, { c: C.naranja, w: 2.6 }); cota(162, Y0, 162, Y1, '', {}); texto(178, 146, 'd', { italic: true, size: 20 });
texto(100, 28, '(a) Reloj en reposo', { size: 16, bold: true }); texto(100, 262, 'c Δt_0 = 2d', { italic: true, size: 18 });
const a = 320, b = 470, c = 620; [a, b, c].forEach(x => E(S, 'g', {}) && espejo(x, 34));
flecha(a, Y1, b, Y0 + 4, { c: C.naranja, w: 2.6 }); flecha(b, Y0, c, Y1 - 4, { c: C.naranja, w: 2.6 });
linea(b, Y0, b, Y1, { c: C.gris, w: 1.4, dash: '5 4' }); texto(b + 14, 150, 'd', { italic: true, size: 20 });
texto(372, 128, 'c Δt/2', { italic: true, size: 17 }); cota(a, 244, b, 244, '', {}); texto((a + b) / 2, 268, 'v Δt/2', { italic: true, size: 17 });
flecha(640, 32, 700, 32, { c: C.verde, w: 2.6 }); vecTexto(670, 24, 'v', { size: 18, c: C.verde });
texto(470, 28, '(b) Reloj en movimiento', { size: 16, bold: true });
