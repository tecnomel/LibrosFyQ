// Partículas elementales del modelo estándar.
lienzo(800, 400);
const w = 92, h = 74, X = i => 96 + i * 100, Y = j => 52 + j * 84;
const casilla = (i, j, s, n, q, f, b) => { E(S, 'rect', { x: X(i), y: Y(j), width: w, height: h, rx: 8, fill: f, stroke: b, 'stroke-width': 1.6 }); texto(X(i) + w / 2, Y(j) + 38, s, { italic: true, size: 26 }); texto(X(i) + w / 2, Y(j) + 62, n, { size: 12.5 }); texto(X(i) + w - 7, Y(j) + 16, q, { size: 12, anchor: 'end' }); };
const Q = ['#e1d5f5', '#5e35b1'], L = ['#d4edd6', '#2e7d32'], B = ['#ffe3c7', '#ef6c00'], H = ['#fff3b0', '#b28704'];
[['u', 'arriba'], ['c', 'encanto'], ['t', 'cima']].forEach(([s, n], i) => casilla(i, 0, s, n, '+2/3', ...Q));
[['d', 'abajo'], ['s', 'extraño'], ['b', 'fondo']].forEach(([s, n], i) => casilla(i, 1, s, n, '−1/3', ...Q));
[['e', 'electrón'], ['μ', 'muon'], ['τ', 'tau']].forEach(([s, n], i) => casilla(i, 2, s, n, '−1', ...L));
[['ν_e', 'neutrino e'], ['ν_{μ}', 'neutrino μ'], ['ν_{τ}', 'neutrino τ']].forEach(([s, n], i) => casilla(i, 3, s, n, '0', ...L));
[['g', 'gluon', '0'], ['γ', 'fotón', '0'], ['W^{±}', 'bosón W', '±1'], ['Z', 'bosón Z', '0']].forEach(([s, n, q], j) => casilla(3.35, j, s, n, q, ...B));
casilla(5.85, 1.5, 'H', 'bosón de Higgs', '0', ...H);
['1.ª', '2.ª', '3.ª'].forEach((s, i) => texto(X(i) + w / 2, 40, s, { size: 14 })); texto(X(1) + w / 2, 18, 'Fermiones (materia): tres familias', { size: 15.5, bold: true }); texto(X(4) + 6, 18, 'Bosones (interacciones)', { size: 15.5, bold: true });
texto(84, Y(1) - 4, 'Quarks', { anchor: 'end', size: 16, bold: true, c: Q[1] }); texto(84, Y(3) - 4, 'Leptones', { anchor: 'end', size: 16, bold: true, c: L[1] });
[['fuerte', 0], ['electromagnética', 1], ['débil', 2.5]].forEach(([s, j]) => texto(X(3.35) + w + 10, Y(j) + 42, s, { anchor: 'start', size: 13.5, c: B[1] }));
