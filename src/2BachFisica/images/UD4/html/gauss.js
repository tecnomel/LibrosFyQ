// Teorema de Gauss: superficie esférica (discontinua) fuera de un astro de radio R y dentro de él.
lienzo(780, 330);
function panel(cx, cy, R, r, titulo, sub) {
    E(S, 'circle', { cx, cy, r: R, fill: C.moradoClaro, stroke: C.morado, 'stroke-width': 2 });
    if (r < R) E(S, 'circle', { cx, cy, r, fill: '#c5b3e6' });
    E(S, 'circle', { cx, cy, r, fill: 'none', stroke: C.tinta, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' });
    for (let k = 0; k < 8; k++) {
        const a = (k * 45 + 22.5) * Math.PI / 180, u = [Math.cos(a), -Math.sin(a)], L = 34;
        flecha(cx + u[0] * r, cy + u[1] * r, cx + u[0] * (r - L), cy + u[1] * (r - L), { c: C.verde, w: 2.2, head: 9 });
        if (k === 0) { flecha(cx + u[0] * r, cy + u[1] * r, cx + u[0] * (r + 36), cy + u[1] * (r + 36), { c: C.rojo, w: 2.2, head: 9 }); vecTexto(cx + u[0] * (r + 52), cy + u[1] * (r + 52) + 6, 'dS', { size: 18, c: C.rojo }); vecTexto(cx + u[0] * (r - 17) + 4, cy + u[1] * (r - 17) + 26, 'g', { size: 18, c: C.verde }); }
    }
    punto(cx, cy, 3.5);
    flecha(cx, cy, cx, cy + r, { c: C.tinta, w: 1.5, head: 9 }); texto(cx + 12, cy + (r > R ? r * .82 : r * .5) + 6, 'r', { italic: true, size: 18 });
    flecha(cx, cy, cx - R, cy, { c: C.morado, w: 1.5, head: 9 }); texto(cx - R * .5, cy - 7, 'R', { italic: true, size: 18, c: C.morado });
    texto(cx, 24, titulo, { size: 16, bold: true }); texto(cx, 320, sub, { size: 15 });
}
panel(190, 165, 72, 122, '(a) Fuera del astro (r > R)', 'encierra toda la masa');
panel(570, 165, 122, 78, '(b) Dentro del astro (r < R)', 'solo encierra la masa de la esfera de radio r');
