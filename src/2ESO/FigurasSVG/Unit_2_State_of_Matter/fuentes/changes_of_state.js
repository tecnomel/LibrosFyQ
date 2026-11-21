// Figura «changes_of_state» (ES y EN): los tres estados en línea y los seis cambios de estado.
// Código de colores: ROJO = hay que calentar (cambios progresivos); AZUL = hay que enfriar (cambios regresivos).
// Cada HTML define antes la constante TXT con los textos en su idioma.
(function () {
    const NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('c');
    const RED = '#C0392B', BLUE = '#2471A3', INK = '#23373B', GREY = '#566573';
    const P_FILL = '#A569BD', P_LINE = '#5B2C6F';   // partículas: la misma sustancia en los tres estados
    const add = (tag, a, t, parent) => {
        const e = document.createElementNS(NS, tag);
        for (const k in a) e.setAttribute(k, a[k]);
        if (t !== undefined) e.textContent = t;
        (parent || svg).appendChild(e); return e;
    };
    const defs = add('defs', {});
    [['r', RED], ['b', BLUE], ['g', GREY]].forEach(([id, c]) => {
        const m = add('marker', { id, viewBox: '0 0 10 10', refX: 5, refY: 5, markerWidth: id === 'g' ? 12 : 22, markerHeight: id === 'g' ? 12 : 22, orient: 'auto', markerUnits: 'userSpaceOnUse' }, undefined, defs);
        add('path', { d: 'M0 0 L10 5 L0 10 Z', fill: c }, undefined, m);
    });
    const particle = (x, y) => add('circle', { cx: x, cy: y, r: 10, fill: P_FILL, stroke: P_LINE, 'stroke-width': 2 });
    // texto con contorno blanco; admite varias líneas (array)
    function label(x, y, lines, color, size) {
        [].concat(lines).forEach((l, i) => add('text', {
            x, y: y + i * (size + 4), 'text-anchor': 'middle', 'font-size': size, 'font-weight': 800, fill: color,
            stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke', 'stroke-linejoin': 'round'
        }, l));
    }

    const X = { s: 140, l: 520, g: 900 };    // centros de los tres estados
    const TOP = 150, BOT = 330;              // dibujos entre estas alturas

    // ---------- SÓLIDO: bloque con red ordenada de partículas que vibran ----------
    (function () {
        const cx = X.s;
        add('rect', { x: cx - 82, y: TOP + 8, width: 164, height: 164, rx: 14, fill: '#EBF5FB', stroke: '#85929E', 'stroke-width': 3 });
        for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
            const x = cx - 56 + i * 28, y = TOP + 34 + j * 28;
            // marcas de vibración solo hacia fuera del bloque
            const arc = (d) => add('path', { d, fill: 'none', stroke: GREY, 'stroke-width': 1.8, 'stroke-linecap': 'round' });
            if (i === 0) arc(`M${x - 14} ${y - 6} Q${x - 19} ${y} ${x - 14} ${y + 6}`);
            if (i === 4) arc(`M${x + 14} ${y - 6} Q${x + 19} ${y} ${x + 14} ${y + 6}`);
            if (j === 0) arc(`M${x - 6} ${y - 14} Q${x} ${y - 19} ${x + 6} ${y - 14}`);
            if (j === 4) arc(`M${x - 6} ${y + 14} Q${x} ${y + 19} ${x + 6} ${y + 14}`);
            particle(x, y);
        }
    })();

    // ---------- LÍQUIDO: vaso con partículas juntas y desordenadas ----------
    (function () {
        const cx = X.l, L = cx - 85, R = cx + 85, surf = TOP + 70;
        add('path', { d: `M${L + 6} ${surf} L${R - 6} ${surf} L${R - 6} ${BOT - 14} Q${R - 6} ${BOT - 2} ${R - 18} ${BOT - 2} L${L + 18} ${BOT - 2} Q${L + 6} ${BOT - 2} ${L + 6} ${BOT - 14} Z`, fill: '#F4ECF7' });
        // partículas: rejilla desordenada (semilla fija)
        let s = 7; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280 - 0.5);
        const skip = new Set(['0,2', '1,5', '2,0', '3,4']);
        for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
            if (skip.has(`${r},${c}`)) continue;
            const x = L + 25 + c * 20.5 + (r % 2 ? 10 : 0) + rnd() * 3, y = surf + 14 + r * 21 + rnd() * 3;
            if (x > R - 18) continue;
            particle(x, y);
        }
        // vaso (abierto por arriba)
        add('path', { d: `M${L} ${TOP} L${L} ${BOT - 14} Q${L} ${BOT + 4} ${L + 18} ${BOT + 4} L${R - 18} ${BOT + 4} Q${R} ${BOT + 4} ${R} ${BOT - 14} L${R} ${TOP}`, fill: 'none', stroke: '#85929E', 'stroke-width': 5, 'stroke-linecap': 'round' });
        add('line', { x1: L - 8, y1: TOP, x2: L + 6, y2: TOP, stroke: '#85929E', 'stroke-width': 5, 'stroke-linecap': 'round' });
        add('line', { x1: R - 6, y1: TOP, x2: R + 8, y2: TOP, stroke: '#85929E', 'stroke-width': 5, 'stroke-linecap': 'round' });
        // flechas de deslizamiento sobre la superficie
        add('path', { d: `M${cx - 55} ${surf - 14} Q${cx - 35} ${surf - 30} ${cx - 15} ${surf - 14}`, fill: 'none', stroke: GREY, 'stroke-width': 2.5, 'marker-end': 'url(#g)' });
        add('path', { d: `M${cx + 50} ${surf - 14} Q${cx + 30} ${surf - 30} ${cx + 10} ${surf - 14}`, fill: 'none', stroke: GREY, 'stroke-width': 2.5, 'marker-end': 'url(#g)' });
    })();

    // ---------- GAS: recipiente cerrado con pocas partículas muy separadas y rápidas ----------
    (function () {
        const cx = X.g;
        add('rect', { x: cx - 85, y: TOP, width: 170, height: BOT - TOP + 4, rx: 14, fill: '#FDFEFE', stroke: '#85929E', 'stroke-width': 5 });
        [[-50, 32, 30, 14], [25, 26, -26, 18], [55, 85, -10, -30], [-20, 90, 30, -14], [-55, 140, 22, 22], [20, 150, 28, -16], [55, 165, -20, 10]]
            .forEach(([dx, dy, vx, vy]) => {
                const x = cx + dx, y = TOP + dy;
                add('line', { x1: x, y1: y, x2: x + vx, y2: y + vy, stroke: GREY, 'stroke-width': 2.5, 'marker-end': 'url(#g)' });
                particle(x, y);
            });
    })();

    // nombres y propiedades de cada estado
    [['s', 0], ['l', 1], ['g', 2]].forEach(([k, i]) => {
        add('text', { x: X[k], y: BOT + 42, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: INK }, TXT.states[i]);
        TXT.props[i].forEach((t, j) => add('text', { x: X[k], y: BOT + 68 + j * 22, 'text-anchor': 'middle', 'font-size': 17, fill: GREY }, t));
    });

    // ---------- flechas de los cambios de estado ----------
    const straight = (x1, x2, y, c) => add('line', { x1, y1: y, x2, y2: y, stroke: c === 'r' ? RED : BLUE, 'stroke-width': 5, 'marker-end': `url(#${c})` });
    const gapL = (a, b) => [X[a] + 100, X[b] - 102];
    // sólido <-> líquido
    let [a, b] = gapL('s', 'l');
    straight(a, b, 215, 'r'); label((a + b) / 2, 200, TXT.melt, RED, 20);
    straight(b, a, 275, 'b'); label((a + b) / 2, 304, TXT.freeze, BLUE, 20);
    // líquido <-> gas
    [a, b] = gapL('l', 'g');
    straight(a, b, 215, 'r'); label((a + b) / 2, TXT.vap.length > 1 ? 178 : 200, TXT.vap, RED, 20);
    straight(b, a, 275, 'b'); label((a + b) / 2, 304, TXT.cond, BLUE, 20);
    // sólido <-> gas: arcos por encima y por debajo
    add('path', { d: `M${X.s} ${TOP - 12} C${X.s + 40} 30, ${X.g - 40} 30, ${X.g} ${TOP - 18}`, fill: 'none', stroke: RED, 'stroke-width': 5, 'marker-end': 'url(#r)' });
    label(X.l, 50, TXT.subl, RED, 20);
    const yb = BOT + 118;
    add('path', { d: `M${X.g} ${yb} C${X.g - 40} ${yb + 72}, ${X.s + 40} ${yb + 72}, ${X.s} ${yb + 6}`, fill: 'none', stroke: BLUE, 'stroke-width': 5, 'marker-end': 'url(#b)' });
    label(X.l, yb + 84, TXT.desubl, BLUE, 20);
})();
