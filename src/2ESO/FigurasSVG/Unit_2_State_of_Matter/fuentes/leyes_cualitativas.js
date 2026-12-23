// Figuras cualitativas de las leyes de los gases de 2.º ESO (sin fórmulas ni cálculos: eso es de 3.º).
// Cada HTML llama a ley('boyle' | 'gay_lussac' | 'charles', 'es' | 'en').
const TXT = {
    es: {
        boyle: { h1: 'Ley de Boyle-Mariotte: la temperatura no cambia', accion: 'empujamos<br>el émbolo', cte: 'La TEMPERATURA (T)', a: ['El volumen (V)', 'disminuye'], b: ['La presión (p)', 'aumenta'],
            ej: 'Una <b>jeringa tapada</b>: cuanto más apretamos, más cuesta empujar.' },
        gay_lussac: { h1: 'Ley de Gay-Lussac: el volumen no cambia', accion: 'calentamos', cte: 'El VOLUMEN (V)', a: ['La temperatura (T)', 'aumenta'], b: ['La presión (p)', 'aumenta'],
            ej: 'Un <b>aerosol</b> es rígido: si se calienta mucho, puede reventar.' },
        charles: { h1: 'Ley de Charles: la presión no cambia', accion: 'calentamos', cte: 'La PRESIÓN (p)', a: ['La temperatura (T)', 'aumenta'], b: ['El volumen (V)', 'aumenta'],
            ej: 'Un <b>globo</b> al sol se hincha; en el congelador se encoge.' },
        antes: 'Antes', despues: 'Después', igual: 'se mantiene constante', tapa: 'tapa fija', ejemplo: 'Ejemplo' },
    en: {
        boyle: { h1: "Boyle's law (Boyle-Mariotte): the temperature does not change", accion: 'we push<br>the plunger', cte: 'TEMPERATURE (T)', a: ['Volume (V)', 'decreases'], b: ['Pressure (p)', 'increases'],
            ej: 'A <b>closed syringe</b>: the further we push, the harder it gets.' },
        gay_lussac: { h1: "Gay-Lussac's law: the volume does not change", accion: 'we heat it', cte: 'VOLUME (V)', a: ['Temperature (T)', 'increases'], b: ['Pressure (p)', 'increases'],
            ej: 'An <b>aerosol can</b> is rigid: if it gets too hot, it can burst.' },
        charles: { h1: "Charles's law: the pressure does not change", accion: 'we heat it', cte: 'PRESSURE (p)', a: ['Temperature (T)', 'increases'], b: ['Volume (V)', 'increases'],
            ej: 'A <b>balloon</b> in the sun swells; in the freezer it shrinks.' },
        antes: 'Before', despues: 'After', igual: 'stays constant', tapa: 'fixed lid', ejemplo: 'Example' },
};
const NS = 'http://www.w3.org/2000/svg';
const add = (p, tag, a, t) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; p.appendChild(e); return e; };
// las mismas 10 partículas (fracciones del ancho y del alto del gas) y la dirección en que se mueven
const PTS = [[.12,.15,200],[.5,.1,330],[.88,.2,20],[.32,.36,150],[.7,.4,60],[.1,.58,250],[.5,.62,100],[.9,.65,300],[.28,.88,30],[.7,.9,190]];
const FONDO = 290, X = 20, W = 160;

function dibuja(id, tipo, { h, vel, T, p, caliente }, txt) {
    const s = document.getElementById(id), top = FONDO - h;
    const m = add(add(s, 'defs', {}), 'marker', { id: id + 'm', markerWidth: 8, markerHeight: 8, refX: 4, refY: 4, orient: 'auto' });
    add(m, 'path', { d: 'M0 0 L8 4 L0 8 Z', fill: '#C0392B' });
    add(s, 'rect', { x: X, y: top, width: W, height: h, fill: caliente ? '#FDEDEC' : '#EAF2F8' });
    if (tipo === 'gay_lussac') {
        add(s, 'rect', { x: X, y: top, width: W, height: h, fill: 'none', stroke: '#23373B', 'stroke-width': 6 });
        add(s, 'rect', { x: X - 8, y: top - 14, width: W + 16, height: 18, rx: 4, fill: '#23373B' });
        add(s, 'text', { x: X + W / 2, y: top - 22, 'font-size': 16, fill: '#525252', 'text-anchor': 'middle' }, txt.tapa);
    } else {
        add(s, 'path', { d: `M${X} 45 V${FONDO} H${X + W} V45`, fill: 'none', stroke: '#23373B', 'stroke-width': 6 });
        add(s, 'rect', { x: X + 4, y: top - 16, width: W - 8, height: 16, fill: '#7F8C8D' });
        if (tipo === 'boyle') {
            add(s, 'rect', { x: X + W / 2 - 8, y: top - 76, width: 16, height: 62, fill: '#7F8C8D' });
            add(s, 'rect', { x: X + W / 2 - 34, y: top - 84, width: 68, height: 12, rx: 4, fill: '#7F8C8D' });
            if (id === 's2') add(s, 'path', { d: `M${X + W / 2 - 8} 30 v40 h-12 l20 26 l20 -26 h-12 v-40 z`, fill: '#C0392B' });
        }
    }
    PTS.forEach(([fx, fy, a]) => {
        const cx = X + 24 + fx * (W - 48), cy = top + 20 + fy * (h - 40), r = a * Math.PI / 180;
        add(s, 'line', { x1: cx, y1: cy, x2: Math.min(Math.max(cx + vel * Math.cos(r), X + 12), X + W - 12), y2: Math.min(Math.max(cy + vel * Math.sin(r), top + 9), FONDO - 11), stroke: '#C0392B', 'stroke-width': 2.5, 'marker-end': `url(#${id}m)` });
        add(s, 'circle', { cx, cy, r: 8, fill: '#F5B041', stroke: '#9C640C', 'stroke-width': 1.5 });
    });
    if (caliente) add(s, 'text', { x: X + W / 2, y: 338, 'font-size': 36, 'text-anchor': 'middle' }, '🔥🔥🔥');
    // manómetro (p) y termómetro (T): se ve cuál cambia y cuál no
    const gx = 236, gy = 88;
    add(s, 'circle', { cx: gx, cy: gy, r: 32, fill: '#fff', stroke: '#23373B', 'stroke-width': 4 });
    for (let k = 0; k <= 4; k++) { const r = (180 + 45 * k) * Math.PI / 180; add(s, 'line', { x1: gx + 22 * Math.cos(r), y1: gy + 22 * Math.sin(r), x2: gx + 28 * Math.cos(r), y2: gy + 28 * Math.sin(r), stroke: '#23373B', 'stroke-width': 2 }); }
    const ang = (180 + 180 * p) * Math.PI / 180;
    add(s, 'line', { x1: gx, y1: gy, x2: gx + 22 * Math.cos(ang), y2: gy + 22 * Math.sin(ang), stroke: '#C0392B', 'stroke-width': 4, 'stroke-linecap': 'round' });
    add(s, 'circle', { cx: gx, cy: gy, r: 4, fill: '#23373B' });
    add(s, 'text', { x: gx, y: gy + 24, 'font-size': 17, 'font-weight': 800, fill: '#C0392B', 'text-anchor': 'middle' }, 'p');
    add(s, 'rect', { x: gx - 9, y: 150, width: 18, height: 116, rx: 9, fill: '#fff', stroke: '#23373B', 'stroke-width': 3 });
    add(s, 'rect', { x: gx - 4, y: 262 - 100 * T, width: 8, height: 100 * T + 8, fill: '#F36619' });
    add(s, 'circle', { cx: gx, cy: 274, r: 16, fill: '#F36619', stroke: '#23373B', 'stroke-width': 3 });
    add(s, 'text', { x: gx, y: 280, 'font-size': 16, 'font-weight': 800, fill: '#fff', 'text-anchor': 'middle' }, 'T');
}

const ESTADOS = {
    boyle:      [{ h: 200, vel: 24, T: .4, p: .25 }, { h: 100, vel: 24, T: .4, p: .7 }],
    gay_lussac: [{ h: 190, vel: 20, T: .25, p: .25 }, { h: 190, vel: 42, T: .85, p: .8, caliente: true }],
    charles:    [{ h: 110, vel: 20, T: .25, p: .4 }, { h: 200, vel: 38, T: .85, p: .4, caliente: true }],
};

function ley(tipo, idioma) {
    const g = TXT[idioma], t = g[tipo], baja = tipo === 'boyle';
    document.body.innerHTML = `<div class="canvas"><h1>${t.h1}</h1><div class="row">
        <div class="state"><div class="t">${g.antes}</div><svg id="s1" width="285" height="350"></svg></div>
        <div class="arrow"><b>➜</b>${t.accion}</div>
        <div class="state"><div class="t">${g.despues}</div><svg id="s2" width="285" height="350"></svg></div>
        <div class="side">
            <div class="cte"><span class="i">🔒</span><span><b>${t.cte}</b><br>${g.igual}</span></div>
            <div class="mag"><span class="f ${baja ? 'baja' : 'sube'}">${baja ? '▼' : '▲'}</span><span>${t.a[0]} <b>${t.a[1]}</b></span></div>
            <div class="mag"><span class="f sube">▲</span><span>${t.b[0]} <b>${t.b[1]}</b></span></div>
            <div class="ex"><b>${g.ejemplo}.</b> ${t.ej}</div>
        </div></div></div>`;
    dibuja('s1', tipo, ESTADOS[tipo][0], g);
    dibuja('s2', tipo, ESTADOS[tipo][1], g);
}
