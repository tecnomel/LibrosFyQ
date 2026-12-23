// Todas las figuras de separación de mezclas (dibujos de lab.js). Cada .html llama a FIG.<nombre>().
const FIG = {};
const mixSand = (x, y, w, n, seed) => rnd(n, x + 7, x + w - 7, y - 24, y + 1, seed);

FIG.sieving_steps = () => buildSteps(L('How to separate by sieving', 'Cómo separar por tamizado'), L('the <b>size</b> of the particles', 'el <b>tamaño</b> de las partículas'), L('pebbles + sand', 'piedras + arena'), [
    [beaker(66, 76, 128, 106, [[44, 'sand']], { inside: [[88, 150, 13, 0], [118, 141, 15, 1], [150, 149, 13, 2], [174, 143, 12, 0], [104, 171, 11, 2], [138, 170, 13, 0], [166, 172, 10, 1]].map(a => stone(...a)).join('') }) + T(130, 48, L('pebbles + sand', 'piedras + arena')),
        L('Put the mixture in a container.', 'Pon la mezcla en un recipiente.')],
    [grains(rnd(85, 82, 178, 88, 150, 7)) + beaker(66, 132, 128, 52, [[17, 'sand']], { noMarks: 1 }) + grains(rnd(26, 84, 176, 100, 150, 4)) + sieve(130, 56, 176, [[82, 53, 13, 0], [112, 46, 15, 1], [146, 54, 13, 2], [176, 48, 12, 0]].map(a => stone(...a)).join('')) + arrowD(66, 22, 42, 22, C.red, 3) + arrowD(194, 22, 218, 22, C.red, 3) + T(130, 27, L('shake', 'agitar'), { c: C.red }),
        L('Pour it onto the <b>sieve</b> and shake it: the small grains fall through the holes.', 'Échala en el <b>tamiz</b> y agítalo: los granos pequeños caen por los agujeros.')],
    [sieve(130, 62, 176, [[82, 59, 13, 0], [112, 52, 15, 1], [146, 60, 13, 2], [176, 54, 12, 0]].map(a => stone(...a)).join('')) + tag(130, 24, 'keep', L('✔ pebbles', '✔ piedras')) + beaker(66, 126, 128, 58, [[32, 'sand']], { noMarks: 1 }) + tag(130, 115, 'keep', L('✔ sand', '✔ arena')),
        L('The <b>big</b> pebbles stay on the sieve; the <b>sand</b> is collected below.', 'Las piedras <b>grandes</b> se quedan en el tamiz; la <b>arena</b> se recoge debajo.')],
]);

const SFX = 112;
FIG.decantation_steps = () => buildSteps(L('How to separate by decantation (separating funnel)', 'Cómo separar por decantación (embudo de decantación)'), L('the <b>density</b> of liquids that do not mix', 'la <b>densidad</b> de líquidos que no se mezclan'), L('oil + water', 'aceite + agua'), [
    [stand(40, 14, 84, SFX, 36) + sepFunnel(SFX, 38, 'oil', 'mix', 0, 34, { noStopper: 1 }) + ring(SFX, 88, 38) + pouring(142, 14, .62, 'mix', SFX + 1, 118, '#E9D88F') + T(200, 163, L('tap closed', 'llave cerrada'), { c: C.red, fs: 14.5 }),
        L('Pour the mixture into the separating funnel with the <b>tap closed</b>.', 'Vierte la mezcla en el embudo de decantación con la <b>llave cerrada</b>.')],
    [stand(40, 14, 84, SFX, 36) + sepFunnel(SFX, 38, 'oil', 'water', 30, 56) + ring(SFX, 88, 38) + T(204, 72, L('oil', 'aceite'), { c: C.oil, fs: 16 }) + T(204, 88, L('less dense', 'menos denso'), { fs: 14.5, fw: 500 }) + T(204, 118, L('water', 'agua'), { c: C.blue, fs: 16 }) + T(204, 134, L('more dense', 'más densa'), { fs: 14.5, fw: 500 }),
        L('Wait: the liquids form <b>two layers</b>. The less dense one (oil) floats on top.', 'Espera: los líquidos forman <b>dos capas</b>. El menos denso (aceite) flota encima.')],
    [stand(40, 6, 62, SFX, 36) + sepFunnel(SFX, 16, 'oil', 'water', 34, 30, { open: 1, noStopper: 1 }) + ring(SFX, 66, 38) + beaker(82, 158, 60, 30, [[15, 'water']], { noMarks: 1 }) + drop(SFX, 172, .7) + tag(200, 172, 'keep', L('✔ water', '✔ agua')) + T(196, 128, L('tap open', 'llave abierta'), { c: C.green, fs: 14.5 }),
        L('Open the tap: the <b>bottom</b> liquid (water) comes out. Close it when the oil reaches the tap.', 'Abre la llave: sale el líquido de <b>abajo</b> (agua). Ciérrala cuando el aceite llegue a la llave.')],
    [stand(40, 6, 62, SFX, 36) + sepFunnel(SFX, 16, 'oil', 'water', 54, 0, { noStopper: 1 }) + ring(SFX, 66, 38) + tag(204, 84, 'keep', L('✔ oil', '✔ aceite')) + beaker(172, 146, 58, 42, [[24, 'water']], { noMarks: 1 }) + T(201, 138, L('water', 'agua'), { c: C.blue, fs: 14.5 }),
        L('The <b>oil</b> stays in the funnel. Pour it out through the top into another beaker.', 'El <b>aceite</b> se queda en el embudo. Viértelo por arriba en otro vaso.')],
]);

const fil = rnd(34, 62, 198, 160, 182, 5), saw = rnd(58, 58, 204, 158, 184, 11);
FIG.magnetic_steps = () => buildSteps(L('How to separate with a magnet', 'Cómo separar con un imán'), L('<b>magnetism</b>: only some metals (iron, nickel, cobalt) are attracted', 'el <b>magnetismo</b>: solo algunos metales (hierro, níquel, cobalto) son atraídos'), L('iron filings + sawdust', 'limaduras de hierro + serrín'), [
    [sheet(34, 186, 190) + chips(saw) + filings(fil) + T(130, 128, L('iron filings + sawdust', 'limaduras de hierro + serrín')),
        L('Spread the mixture on a sheet of paper.', 'Extiende la mezcla sobre una hoja de papel.')],
    [sheet(34, 186, 190) + chips(saw) + filings(fil.slice(16)) + magnet(130, 62, .92) + `<path d="M88 22 Q130 6 172 22 L176 116 Q130 128 84 116 Z" fill="#DCEBF3" fill-opacity=".35" stroke="#7FA3B8" stroke-width="1.6" stroke-dasharray="5 3"/>` + T(214, 50, L('plastic', 'bolsa de'), { fs: 14.5, fw: 500 }) + T(214, 66, L('bag', 'plástico'), { fs: 14.5, fw: 500 }) + arrowD(70, 146, 192, 146, C.red, 3),
        L('Pass a magnet (wrapped in a plastic bag) <b>over</b> the mixture, without touching it.', 'Pasa un imán (envuelto en una bolsa de plástico) <b>por encima</b> de la mezcla, sin tocarla.')],
    [magnet(80, 58, .92) + tag(80, 146, 'keep', L('✔ iron', '✔ hierro')) + sheet(128, 186, 108) + chips(rnd(34, 142, 224, 164, 184, 11)) + tag(186, 144, 'keep', L('✔ sawdust', '✔ serrín')),
        L('The <b>iron</b> sticks to the magnet; the sawdust stays on the paper. Remove the bag to drop the iron.', 'El <b>hierro</b> se pega al imán; el serrín se queda en el papel. Quita la bolsa para soltar el hierro.')],
]);

FIG.extraction_steps = () => buildSteps(L('How to separate by dissolving (solvent extraction)', 'Cómo separar disolviendo (extracción con disolvente)'), L('the <b>solubility</b>: the solvent dissolves only one of the components', 'la <b>solubilidad</b>: el disolvente disuelve solo uno de los componentes'), L('sand + salt', 'arena + sal'), [
    [beaker(68, 72, 124, 110, [[34, 'sand']], { inside: saltDots(rnd(40, 78, 182, 150, 184, 4)) }) + T(130, 46, L('sand + salt', 'arena + sal')),
        L('Put the mixture in a beaker.', 'Pon la mezcla en un vaso de precipitados.')],
    [beaker(68, 62, 124, 120, [[26, 'sand'], [58, 'water']], { inside: ions(rnd(26, 78, 182, 108, 148, 2)) + rod(166, 14, 118, 152) }) + arrowD(196, 40, 226, 40, C.red) + T(212, 28, L('stir', 'remover'), { c: C.red, fs: 14.5 }) + T(226, 120, L('dissolved', 'sal'), { c: C.blue, fs: 14.5 }) + T(226, 135, L('salt', 'disuelta'), { c: C.blue, fs: 14.5 }),
        L('Add <b>water</b> and stir: the salt <b>dissolves</b>, the sand does <b>not</b>.', 'Añade <b>agua</b> y remueve: la sal se <b>disuelve</b> y la arena <b>no</b>.')],
    [stand(30, 8, 40, SFX, 32) + funnel(SFX, 20, { residue: 1 }) + ring(SFX, 41, 32) + beaker(76, 142, 72, 46, [[22, 'water']], { noMarks: 1 }) + drop(SFX + 1, 144, .8) + tag(204, 44, 'keep', L('✔ sand', '✔ arena')) + T(204, 166, L('salt water', 'agua salada'), { c: C.blue }) + T(204, 183, L('→ evaporate', '→ evaporar'), { c: C.blue, fs: 14.5 }),
        L('<b>Filter</b>: the sand stays on the paper. The salt is in the water that passes through.', '<b>Filtra</b>: la arena se queda en el papel. La sal va en el agua que pasa.')],
]);

FIG.centrifugation_steps = () => buildSteps(L('How to separate by centrifugation', 'Cómo separar por centrifugación'), L('the <b>density</b>: the heavier particles are pushed to the bottom', 'la <b>densidad</b>: las partículas más pesadas van al fondo'), L('blood (cells + plasma) or muddy water', 'sangre (células + plasma) o agua con barro'), [
    [tube(94, 42, [[88, 'blood']], { s: 1.12 }) + tube(166, 42, [[88, 'blood']], { s: 1.12 }) + T(130, 184, L('two tubes, same amount', 'dos tubos, igual cantidad'), { fs: 14 }),
        L('Fill the tubes and put them <b>opposite each other</b>, so the centrifuge is balanced.', 'Llena los tubos y colócalos <b>uno frente al otro</b> para que la centrífuga esté equilibrada.')],
    [shadow(130, 198, 190) + centrifuge(130, 100, 80) + spin(130, 100, 74),
        L('The centrifuge <b>spins very fast</b> for a few minutes.', 'La centrífuga <b>gira muy deprisa</b> durante unos minutos.')],
    [tube(96, 40, [[52, 'cells'], [40, 'plasma']], { s: 1.25 }) + lead(104, 90, 150, 84, C.oil) + T(192, 82, 'plasma', { c: C.oil, fs: 16 }) + T(192, 98, L('(liquid)', '(líquido)'), { fs: 14.5, fw: 500 }) + lead(104, 136, 150, 142, C.red) + T(192, 140, L('cells', 'células'), { c: C.red, fs: 16 }) + T(192, 156, L('(denser)', '(más densas)'), { fs: 14.5, fw: 500 }),
        L('The <b>denser</b> part is now at the bottom and the liquid on top. Pour off the liquid carefully.', 'La parte <b>más densa</b> queda abajo y el líquido arriba. Vierte el líquido con cuidado.')],
]);

FIG.evaporation_steps = () => buildSteps(L('How to separate by evaporation and crystallisation', 'Cómo separar por evaporación y cristalización'), L('the <b>boiling point</b>: the water evaporates, the salt does not', 'la <b>temperatura de ebullición</b>: el agua se evapora y la sal no'), L('salt dissolved in water', 'sal disuelta en agua'), [
    [shadow(112, 183, 100) + dish(112, 128, 156, 'water') + pouring(152, 28, .85, 'water', 124, 130, '#9CCDEB') + T(66, 88, L('evaporating', 'cristalizador'), { fs: 14.5, fw: 500 }) + (ES ? '' : T(66, 103, 'dish', { fs: 14.5, fw: 500 })),
        L('Pour the salt water into an <b>evaporating dish</b>.', 'Vierte el agua salada en un <b>cristalizador</b> o cápsula de porcelana.')],
    [tripod(130, 124) + dish(130, 78, 136, 'water') + vapour(106, 66) + burner(130, 156),
        L('<b>Heat</b> it gently (or leave it in a sunny place): the water <b>evaporates</b>.', '<b>Calienta</b> suavemente (o déjalo al sol): el agua se <b>evapora</b>.')],
    [shadow(130, 172, 110) + dish(130, 112, 170, '', crystals(130, 111, 1.15)) + tag(130, 66, 'keep', L('✔ salt crystals', '✔ cristales de sal')) + tag(130, 194, 'out', L('✘ the water is lost', '✘ el agua se pierde')),
        L('The <b>salt crystals</b> remain in the dish. Slow evaporation gives bigger crystals.', 'Los <b>cristales de sal</b> quedan en el recipiente. Si se evapora despacio, salen cristales más grandes.')],
]);

const jar = (sol, inner) => `${shadow(133, 196, 150)}<path d="M66 40 V188 A64 8 0 0 0 194 188 V40 Z" fill="#F3F9FC"/>` + cyl(68, 124, 188 - sol, 187, 8, 'water') + inner + `<path d="M68 ${188 - sol} A62 8 0 0 0 192 ${188 - sol} V187 A62 8 0 0 1 68 187 Z" fill="#A9D4EE" fill-opacity=".45"/><path d="M66 40 V188 A64 8 0 0 0 194 188 V40" fill="none" stroke="${C.line}" stroke-width="2.4"/><ellipse cx="130" cy="40" rx="64" ry="7" fill="none" stroke="${C.line}" stroke-width="2.2"/><path d="M74 54 V176" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="54" y="19" width="152" height="6" rx="3" fill="url(#steel)" stroke="#66737D" stroke-width="1"/>`;
const AB = (y, x = 90) => T(x + 24, y, 'A', { fs: 14 }) + T(x + 58, y, 'B', { fs: 14 });
FIG.chromatography_steps = () => buildSteps(L('How to separate by chromatography', 'Cómo separar por cromatografía'), L('how far each substance is <b>carried</b> by the solvent along the paper', 'la distancia que el disolvente <b>arrastra</b> cada sustancia por el papel'), L('inks or food dyes', 'tintas o colorantes alimentarios'), [
    [strip(89, 16, 82, 166, [[24, 152, DYE.k, 5], [58, 152, DYE.k, 5]]) + AB(174) + `<path d="M180 152 L214 118 L221 125 L187 159 Z" fill="#F2B632" stroke="#A87800" stroke-width="1"/><path d="M180 152 L187 159 L176 163 Z" fill="#F3DDB3" stroke="#A87800" stroke-width="1"/>` + T(220, 108, L('pencil', 'lápiz'), { fs: 14.5, fw: 500 }),
        L('Draw a <b>pencil</b> line on the paper and put a small dot of each ink on it.', 'Traza una línea a <b>lápiz</b> en el papel y pon encima una gotita de cada tinta.')],
    [jar(15, strip(89, 21, 82, 164, [[24, 155, DYE.k, 5], [58, 155, DYE.k, 5]])) + lead(182, 182, 214, 160, C.blue) + T(226, 152, L('solvent', 'disolvente'), { fs: ES ? 12 : 14, c: C.blue }),
        L('Dip the bottom of the paper in the <b>solvent</b> (water or alcohol). The dots must be <b>above</b> it.', 'Mete la parte de abajo del papel en el <b>disolvente</b> (agua o alcohol). Las gotas deben quedar <b>por encima</b>.')],
    [jar(15, strip(89, 21, 82, 164, [[24, 104, DYE.y], [24, 122, DYE.r], [58, 122, DYE.r], [24, 139, DYE.b], [58, 134, DYE.p]], { wet: 86 })) + arrowD(218, 170, 218, 88, C.blue, 3.5) + T(226, 76, L('it rises', 'sube'), { fs: 14, c: C.blue }),
        L('The solvent <b>rises</b> up the paper and carries each dye a <b>different</b> distance.', 'El disolvente <b>sube</b> por el papel y arrastra cada colorante una distancia <b>diferente</b>.')],
    [strip(89, 16, 82, 166, [[24, 48, DYE.y, 7], [24, 84, DYE.r, 7], [58, 84, DYE.r, 7], [24, 122, DYE.b, 7], [58, 106, DYE.p, 7]]) + AB(174) + `<path d="M176 84 H190" stroke="${C.red}" stroke-width="2"/>` + T(222, 81, L('the same', 'el mismo'), { fs: 14.5, c: C.red }) + T(222, 97, L('dye', 'colorante'), { fs: 14.5, c: C.red }),
        L('Let it dry: each <b>spot</b> is a different substance. Same height = same substance.', 'Déjalo secar: cada <b>mancha</b> es una sustancia distinta. Misma altura = misma sustancia.')],
]);

const filterPanel = (liq, tags) => stand(28, 8, 40, 92, 32) + funnel(92, 20, { residue: 1 }) + ring(92, 41, 32) + beaker(56, 142, 72, 46, liq, { noMarks: 1 }) + drop(93, 144, .75) + tags;
FIG.example_sand_salt_iron = () => {
    buildSteps(L('Worked example 1: sand + salt + iron filings', 'Ejemplo resuelto 1: arena + sal + limaduras de hierro'), L('we want to obtain the <b>three</b> components', 'obtener los <b>tres</b> componentes'), L('sand, salt and iron filings', 'arena, sal y limaduras de hierro'), [
        [beaker(66, 132, 124, 52, [[24, 'sand']], { noMarks: 1, inside: saltDots(rnd(22, 78, 180, 158, 182, 4)) + filings(rnd(12, 78, 180, 158, 182, 5)) }) + magnet(128, 52, .85) + tag(208, 60, 'keep', L('✔ iron', '✔ hierro')),
            L('<b>Magnetic separation</b>: the magnet takes out the iron filings.', '<b>Separación magnética</b>: el imán saca las limaduras de hierro.')],
        [beaker(68, 62, 124, 120, [[26, 'sand'], [58, 'water']], { inside: ions(rnd(26, 78, 182, 108, 148, 2)) + rod(166, 14, 118, 152) }) + T(226, 46, L('stir', 'remover'), { c: C.red, fs: 14.5 }),
            L('Add <b>water</b> and stir: the salt <b>dissolves</b>, the sand does not.', 'Añade <b>agua</b> y remueve: la sal se <b>disuelve</b> y la arena no.')],
        [filterPanel([[22, 'water']], tag(204, 44, 'keep', L('✔ sand', '✔ arena')) + T(204, 66, L('residue', 'residuo'), { fs: 14.5, fw: 500 }) + tag(196, 160, 'next', L('→ salt water', '→ agua salada')) + T(200, 182, L('filtrate', 'filtrado'), { fs: 14.5, fw: 500 })),
            L('<b>Filtration</b>: the sand (residue) stays on the paper; the salt water (filtrate) goes on.', '<b>Filtración</b>: la arena (residuo) se queda en el papel; el agua salada (filtrado) sigue.')],
        [vapour(106, 82) + dish(130, 98, 156, '', crystals(130, 97, 1.05)) + tag(130, 168, 'keep', L('✔ salt', '✔ sal')) + tag(130, 194, 'out', L('✘ water (evaporates)', '✘ agua (se evapora)')),
            L('<b>Evaporation</b>: the water evaporates and the salt crystals remain.', '<b>Evaporación</b>: el agua se evapora y quedan los cristales de sal.')],
    ], L('Goal', 'Objetivo'));
    legend();
};
FIG.example_sand_oil_water = () => {
    buildSteps(L('Worked example 2: muddy, oily water (sand + oil + water)', 'Ejemplo resuelto 2: agua con barro y aceite (arena + aceite + agua)'), L('to obtain <b>clean water</b>', 'obtener <b>agua limpia</b>'), L('sand, oil and water', 'arena, aceite y agua'), [
        [beaker(52, 56, 124, 126, [[26, 'sand'], [54, 'water'], [20, 'oil']]) + lead(168, 92, 194, 80, C.oil) + T(222, 84, L('oil', 'aceite'), { c: C.oil }) + lead(168, 128, 194, 128, C.blue) + T(222, 133, L('water', 'agua'), { c: C.blue }) + lead(168, 172, 194, 176, C.sand) + T(222, 181, L('sand', 'arena'), { c: C.sand }),
            L('The mixture has <b>three</b> components: a solid and two liquids that do not mix.', 'La mezcla tiene <b>tres</b> componentes: un sólido y dos líquidos que no se mezclan.')],
        [filterPanel([[19, 'water'], [9, 'oil']], tag(204, 44, 'out', L('✘ sand', '✘ arena')) + T(204, 66, L('residue', 'residuo'), { fs: 14.5, fw: 500 }) + tag(196, 160, 'next', L('→ oil + water', '→ aceite+agua')) + T(199, 182, L('filtrate', 'filtrado'), { fs: 14.5, fw: 500 })),
            L('<b>Filtration</b> first: the sand stays on the paper. We do not need it.', 'Primero, <b>filtración</b>: la arena se queda en el papel. No la necesitamos.')],
        [stand(40, 14, 84, SFX, 36) + sepFunnel(SFX, 38, 'oil', 'water', 30, 56) + ring(SFX, 88, 38) + T(200, 76, L('oil', 'aceite'), { c: C.oil, fs: 16 }) + T(200, 124, L('water', 'agua'), { c: C.blue, fs: 16 }),
            L('Pour the filtrate into a <b>separating funnel</b> and wait: two layers form.', 'Vierte el filtrado en un <b>embudo de decantación</b> y espera: se forman dos capas.')],
        [stand(40, 6, 62, SFX, 36) + sepFunnel(SFX, 16, 'oil', 'water', 34, 30, { open: 1, noStopper: 1 }) + ring(SFX, 66, 38) + beaker(82, 158, 60, 30, [[15, 'water']], { noMarks: 1 }) + drop(SFX, 172, .7) + tag(204, 172, 'keep', L('✔ water', '✔ agua')) + tag(206, 60, 'out', L('✘ oil', '✘ aceite')) + T(206, 82, L('(recycling point)', '(punto limpio)'), { fs: 14, fw: 500 }),
            L('<b>Decantation</b>: the water comes out through the tap. The oil goes to a recycling point.', '<b>Decantación</b>: el agua sale por la llave. El aceite se lleva a un punto limpio.')],
    ], L('Goal', 'Objetivo'));
    legend();
};

// ---------- filtración, dibujo grande con rótulos ----------
FIG.filtration = () => {
    const lab = (x1, y1, x2, y2, c, t, d) => lead(x1, y1, x2, y2, c) + T(x2 + 12, y2 + 7, t, { a: 'start', fs: 25, fw: 800, c }) + d.map((s, i) => T(x2 + 12, y2 + 34 + i * 24, s, { a: 'start', fs: 20, fw: 500 })).join('');
    document.querySelector('.canvas').innerHTML = `<h1>${L('Filtration', 'La filtración')}</h1><svg class="big" viewBox="0 0 1140 545">
        <rect width="1140" height="545" rx="18" fill="url(#panel)"/><path d="M0 492 H1140 V527 A18 18 0 0 1 1122 545 H18 A18 18 0 0 1 0 527 Z" fill="url(#bench)"/>
        ${at(20, 0, 2.6, stand(30, 14, 80, 112, 32) + funnel(112, 60, { residue: 1, liquid: 'mud' }) + ring(112, 81, 32) + beaker(74, 142, 78, 48, [[24, 'water']], { noMarks: 1 }) + drop(113, 156, .7) + pouring(150, 32, .62, 'mud', 122, 72, '#AE8E6E'))}
        ${lab(402, 178, 640, 96, '#50697A', L('Funnel', 'Embudo'), [])}
        ${lab(367, 200, 640, 176, '#A07820', L('Filter paper', 'Papel de filtro'), [L('it has tiny holes, like a very fine sieve', 'tiene agujeros diminutos, como un tamiz muy fino')])}
        ${lab(326, 268, 640, 282, C.sand, L('RESIDUE (solid)', 'RESIDUO (sólido)'), L(['particles too big to pass through', 'stay on the paper'], ['las partículas demasiado grandes para pasar', 'se quedan en el papel']))}
        ${lab(385, 462, 640, 414, C.blue, L('FILTRATE (liquid)', 'FILTRADO (líquido)'), [L('the liquid passes through and is collected', 'el líquido atraviesa el papel y se recoge')])}
    </svg>`;
};

// ---------- destilación ----------
const thermo = (x, y, h) => `<rect x="${x - 4}" y="${y}" width="8" height="${h}" rx="4" fill="#fff" stroke="${C.line}" stroke-width="1.8"/><path d="M${x} ${y + h * .3} V${y + h - 4}" stroke="${C.red}" stroke-width="3.4"/><circle cx="${x}" cy="${y + h - 2}" r="6" fill="${C.red}" stroke="${C.line}" stroke-width="1.4"/>`;
function still(big) { // aparato de destilación en una caja de 720 x 430
    const vap = [[176, 214], [208, 196], [190, 168], [203, 132], [240, 113], [290, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#EBDDF7" stroke="#9A78BD" stroke-width="1.5"/>`).join('');
    const flask = 'M176 84 V178 A76 76 0 1 0 208 178 V84 Z';
    return `${shadow(210, 398, 250)}<rect x="60" y="14" width="10" height="376" rx="3" fill="url(#metal)"/><rect x="36" y="384" width="250" height="14" rx="4" fill="url(#metalV)" stroke="#66737D"/><path d="M70 104 H172" stroke="#7E8B95" stroke-width="8"/><rect x="56" y="94" width="18" height="20" rx="3" fill="url(#dark)"/><rect x="166" y="94" width="52" height="20" rx="4" fill="url(#dark)"/>
        <path d="M96 300 H288 L278 380 Q276 386 268 386 H116 Q108 386 106 380 Z" fill="url(#porc)" stroke="#8C9AA4" stroke-width="2.4"/><path d="M96 300 H288 L286 316 H98 Z" fill="url(#dark)"/><circle cx="192" cy="352" r="12" fill="url(#metal)" stroke="#43505A" stroke-width="1.6"/><circle cx="232" cy="352" r="5" fill="#E5574A"/>
        <path d="${flask}" fill="#F3F9FC"/>${clip(flask, `<rect x="110" y="262" width="164" height="80" fill="url(#q_alcohol)"/>`)}<ellipse cx="192" cy="262" rx="73" ry="8" fill="${LIQ.alcohol[3]}"/>
        ${[[160, 290], [185, 278], [214, 296], [236, 280], [200, 312]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#F6F0FB" stroke="#A58AC4" stroke-width="1.3"/>`).join('')}
        <path d="M206 96 L252 104 L590 236 L584 251 L247 122 L206 116 Z" fill="#F6FAFC"/><path d="${flask}" fill="none" stroke="${C.line}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M140 226 C130 246 132 270 144 286" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
        <path d="M286 90 L520 181 A7 26 21 0 1 501 230 L267 139 A7 26 21 0 1 286 90 Z" fill="#BFE0F4" stroke="${C.line}" stroke-width="3"/><path d="M282 103 L508 191" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <path d="M208 96 L252 104 L590 236 V262 L578 258 V249 L247 122 L208 116 Z" fill="#F8F3FC" fill-opacity=".92" stroke="${C.line}" stroke-width="2.6" stroke-linejoin="round"/>
        ${vap}${[[340, 151], [390, 171], [440, 190], [490, 210], [540, 230]].map(([x, y]) => drop(x, y, .85, 'dropS')).join('')}
        ${thermo(192, 28, 92)}<rect x="177" y="74" width="30" height="16" rx="3" fill="url(#dark)"/>
        <path d="M492 226 L480 258" stroke="${C.line}" stroke-width="13"/><path d="M492 226 L480 258" stroke="#BFE0F4" stroke-width="8"/><path d="M300 96 L312 64" stroke="${C.line}" stroke-width="13"/><path d="M300 96 L312 64" stroke="#BFE0F4" stroke-width="8"/>
        ${drop(584, 285, 1.2, 'dropS')}${drop(584, 312, 1.2, 'dropS')}${beaker(536, 308, 98, 80, [[36, 'spirit']], { noMarks: 1 })}`;
}
FIG.distillation = () => {
    const box = (x, y, w, c, bg, n, t, d) => `<rect x="${x}" y="${y}" width="${w}" height="72" rx="14" fill="${bg}" stroke="${c}" stroke-width="2.2"/><circle cx="${x + 27}" cy="${y + 26}" r="15" fill="${c}"/>${T(x + 27, y + 32, n, { fs: 18, c: '#fff', fw: 800 })}${T(x + 50, y + 33, t, { a: 'start', fs: 21, fw: 800, c })}${T(x + 16, y + 60, d, { a: 'start', fs: 18, fw: 500 })}`;
    document.querySelector('.canvas').innerHTML = `<h1>${L('Distillation: separating alcohol and water', 'Destilación: separar alcohol y agua')}</h1><svg class="big" viewBox="0 0 1140 600">
        <rect width="1140" height="600" rx="18" fill="url(#panel)"/><path d="M0 545 H1140 V582 A18 18 0 0 1 1122 600 H18 A18 18 0 0 1 0 582 Z" fill="url(#bench)"/>
        ${at(150, 118, 1.12, still(true))}
        ${box(22, 20, 292, C.red, '#FDF0EE', 1, L('Heat the mixture', 'Calienta la mezcla'), L('alcohol boils first (78 °C)', 'el alcohol hierve antes (78 °C)'))}
        ${box(560, 20, 372, C.blue, '#EBF5FB', 2, L('The vapour cools down', 'El vapor se enfría'), L('in the condenser and becomes liquid', 'en el refrigerante y se vuelve líquido'))}
        ${box(874, 452, 250, '#7D4FA6', '#F6F0FB', 3, L('Collect it', 'Recógelo'), L('the DISTILLATE (alcohol)', 'el DESTILADO (alcohol)'))}
        ${lead(367, 172, 388, 160, C.red)}${T(394, 154, L('thermometer:', 'termómetro:'), { a: 'start', fs: 18, c: C.red })}${T(394, 177, '78 °C', { a: 'start', fs: 20, c: C.red })}
        ${arrowD(500, 186, 516, 142, C.blue, 4)}${T(530, 150, L('cold water out', 'sale el agua'), { a: 'start', fs: 18, c: C.blue })}
        ${arrowD(668, 460, 684, 418, C.blue, 4)}${T(660, 484, L('cold water in', 'entra agua fría'), { fs: 18, c: C.blue })}
        ${lead(300, 440, 200, 400, '#7D4FA6')}${T(188, 396, L('the water stays', 'el agua se queda'), { a: 'end', fs: 18, c: '#7D4FA6' })}${T(188, 418, L('in the flask', 'en el matraz'), { a: 'end', fs: 18, c: '#7D4FA6' })}
        ${lead(712, 326, 846, 268, '#50697A')}${T(854, 274, L('Condenser', 'Refrigerante'), { a: 'start', fs: 20, c: '#50697A' })}
    </svg>`;
};

// ---------- cuadros resumen: dibujo + foto real ----------
// [título, dibujo (260 x 176), cuándo se usa, mezcla, foto, pie de la foto]
const POS = { filtracion: '50% 25%', decantacion: '50% 42%', salinas: '50% 82%', destilacion: '50% 45%', extraccion: '50% 60%' }; // encuadre de cada foto
const cards = (title, cols, list) => {
    document.querySelector('.canvas').innerHTML = `<h1>${title}</h1><div class="cards" style="grid-template-columns:repeat(${cols},1fr)">${list.map(([t, svg, u, ex, f, pf]) => `<div class="card"><h2>${t}</h2><div class="im"><svg viewBox="0 0 260 200">${bench(260, 186)}${svg}</svg><figure><img src="fotos/${f}.jpg" style="object-position:${POS[f] || '50% 50%'}"><figcaption>${pf}</figcaption></figure></div><div class="tx"><div class="u">${u}</div><div class="ex">${ex}</div></div></div>`).join('')}</div>`;
};
FIG.separation_hetero = () => cards(L('Separating heterogeneous mixtures', 'Separación de mezclas heterogéneas'), 2, [
    [L('Sieving', 'Tamizado'), grains(rnd(80, 82, 178, 86, 150, 7)) + sandHeap(130, 186, 130, 30) + sieve(130, 54, 190, [[80, 51, 14, 0], [112, 43, 16, 1], [148, 53, 14, 2], [180, 46, 13, 0]].map(a => stone(...a)).join('')), L('solids of very different sizes', 'sólidos de tamaños muy diferentes'), L('pebbles + sand', 'piedras + arena'), 'tamizado', L('sieve', 'tamiz')],
    [L('Filtration', 'Filtración'), at(18, -5, .97, stand(30, 8, 40, SFX, 32) + funnel(SFX, 20, { residue: 1, liquid: 'mud' }) + ring(SFX, 41, 32) + beaker(76, 142, 72, 46, [[22, 'water']], { noMarks: 1 }) + drop(SFX + 1, 144, .8)), L('a solid that does not dissolve, from a liquid', 'un sólido que no se disuelve, de un líquido'), L('sand + water', 'arena + agua'), 'filtracion', L('in the lab', 'en el laboratorio')],
    [L('Decantation', 'Decantación'), at(18, -5, .97, stand(40, 6, 62, SFX, 36) + sepFunnel(SFX, 16, 'oil', 'water', 34, 48, { noStopper: 1 }) + ring(SFX, 66, 38) + beaker(82, 158, 60, 30, [[13, 'water']], { noMarks: 1 }) + T(190, 58, L('oil', 'aceite'), { c: C.oil, fs: 16 }) + T(190, 98, L('water', 'agua'), { c: C.blue, fs: 16 })), L('liquids that do not mix (different density)', 'líquidos que no se mezclan (distinta densidad)'), L('oil + water', 'aceite + agua'), 'decantacion', L('separating funnel', 'embudo de decantación')],
    [L('Magnetic separation', 'Separación magnética'), sheet(34, 180, 190) + chips(rnd(50, 58, 204, 154, 178, 11)) + filings(rnd(16, 62, 198, 156, 176, 5)) + magnet(130, 52, 1), L('iron and other magnetic metals', 'hierro y otros metales magnéticos'), L('iron filings + sawdust', 'limaduras de hierro + serrín'), 'iman', L('in industry', 'en la industria')],
    [L('Solvent extraction', 'Extracción con disolvente'), beaker(46, 50, 116, 122, [[26, 'sand'], [66, 'water']], { inside: ions(rnd(26, 56, 152, 92, 138, 2)) + rod(140, 12, 96, 140) }) + T(212, 100, L('the salt', 'la sal'), { c: C.blue }) + T(212, 116, L('dissolves', 'se disuelve'), { c: C.blue, fs: 14.5 }) + T(212, 152, L('the sand', 'la arena'), { c: C.sand }) + T(212, 168, L('does not', 'no'), { c: C.sand, fs: 14.5 }), L('a solvent that dissolves only ONE component', 'un disolvente que disuelve solo UN componente'), L('sand + salt (use water)', 'arena + sal (con agua)'), 'extraccion', L('making coffee', 'al hacer café')],
    [L('Centrifugation', 'Centrifugación'), centrifuge(98, 92, 72) + spin(98, 92, 66) + tube(216, 50, [[46, 'cells'], [40, 'plasma']], { s: 1.08 }), L('it spins very fast: the denser part goes to the bottom', 'gira muy deprisa: la parte más densa va al fondo'), L('blood · spin-dryer', 'sangre · centrifugado de la lavadora'), 'centrifuga', L('centrifuge', 'centrífuga')],
]);
FIG.separation_homo = () => cards(L('Separating homogeneous mixtures', 'Separación de mezclas homogéneas'), 3, [
    [L('Evaporation and crystallisation', 'Evaporación y cristalización'), sunIcon(222, 40, 17) + vapour(82, 88) + shadow(112, 172, 110) + dish(112, 108, 176, 'water', crystals(112, 109, .95)), L('recover a dissolved solid; slow evaporation gives big crystals', 'recuperar un sólido disuelto; si se evapora despacio, salen cristales grandes'), L('salt from salt water (saltpans)', 'sal del agua salada (salinas)'), 'salinas', L('saltpans', 'salinas')],
    [L('Distillation', 'Destilación'), at(-8, 22, .40, still(false)) + T(190, 44, L('cold water', 'agua fría'), { c: C.blue, fs: 15 }), L('liquids with different boiling points', 'líquidos con distinta temperatura de ebullición'), L('alcohol (78 °C) + water (100 °C)', 'alcohol (78 °C) + agua (100 °C)'), 'destilacion', L('in the lab', 'en el laboratorio')],
    [L('Chromatography', 'Cromatografía'), at(0, -8, .98, jar(15, strip(89, 21, 82, 164, [[24, 72, DYE.y, 6.5], [24, 98, DYE.r, 6.5], [58, 98, DYE.r, 6.5], [24, 128, DYE.b, 6.5], [58, 116, DYE.p, 6.5]], { wet: 54 }))), L('each substance travels a different distance on the paper', 'cada sustancia recorre una distancia diferente en el papel'), L('inks · food dyes · anti-doping tests', 'tintas · colorantes alimentarios · controles antidopaje'), 'cromatografia', L('dyes on paper', 'colorantes en papel')],
]);

const nail = (x, y, rot, s = 1) => at(x, y, s, '<path d="M-3 -22 H3 V20 L0 30 L-3 20 Z" fill="url(#steel)" stroke="#5E6B75" stroke-width="1"/><ellipse cx="0" cy="-23" rx="9" ry="3.2" fill="url(#metalV)" stroke="#5E6B75" stroke-width="1"/>', rot);
FIG.separation_steps = () => {
    const S = [
        [L('The mixture', 'La mezcla'), beaker(66, 66, 128, 116, [[48, 'sand']], { inside: saltDots(rnd(36, 76, 184, 138, 184, 4)) + nail(98, 138, 40) + nail(142, 144, -55) + nail(166, 136, 25) }), L('sand, sugar and small iron nails', 'arena, azúcar y clavos de hierro pequeños'), ''],
        [L('Magnet', 'Imán'), magnet(130, 66, 1.05, false) + nail(100, 146, 12) + nail(112, 150, -14, .9) + nail(152, 148, 8) + nail(164, 144, -16, .9), L('magnetic separation', 'separación magnética'), L('✔ nails', '✔ clavos')],
        [L('Add water', 'Añadir agua'), beaker(66, 58, 128, 124, [[28, 'sand'], [60, 'water']], { inside: ions(rnd(28, 78, 184, 106, 146, 2)) + rod(168, 12, 118, 150) }), L('the sugar dissolves, the sand does not', 'el azúcar se disuelve y la arena no'), ''],
        [L('Filter', 'Filtrar'), at(12, 0, 1, stand(30, 8, 40, SFX, 32) + funnel(SFX, 20, { residue: 1 }) + ring(SFX, 41, 32) + beaker(76, 142, 72, 46, [[22, 'water']], { noMarks: 1 }) + drop(SFX + 1, 144, .8)), L('filtration', 'filtración'), L('✔ sand (residue)', '✔ arena (residuo)')],
        [L('Evaporate', 'Evaporar'), vapour(106, 86) + shadow(130, 178, 110) + dish(130, 116, 176, '', crystals(130, 115, 1.15)), L('evaporation / crystallisation', 'evaporación / cristalización'), L('✔ sugar', '✔ azúcar')],
    ];
    document.querySelector('.canvas').innerHTML = `<h1>${L('One method after another: sand + sugar + iron nails', 'Un método detrás de otro: arena + azúcar + clavos de hierro')}</h1><div class="row n5"></div>`;
    const row = document.querySelector('.row');
    S.forEach(([t, svg, d, o], i) => row.insertAdjacentHTML('beforeend', (i ? '<div class="arrow"><svg viewBox="0 0 20 24"><path d="M3 3 L16 12 L3 21" fill="none" stroke="#1F8A52" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' : '') + `<div class="panel${i ? '' : ' start'}"><svg viewBox="0 0 260 210">${bench()}${svg}</svg>${i ? `<div class="n">${i}</div>` : ''}<div class="cap"><b class="tt">${t}</b>${d}${o ? `<div class="out">${o}</div>` : ''}</div></div>`));
};

// ---------- cambios físicos y químicos (fotos reales; miel, sal, huevo y termómetros dibujados) ----------
const foto = (f, pos = '50% 50%') => `<img src="fotos/${f}.jpg" style="object-position:${pos}">`;
const dib = s => `<svg viewBox="0 0 260 195" preserveAspectRatio="xMidYMid slice">${bench(260, 178)}${s}</svg>`;
const dHoney = () => dib(`${shadow(134, 184, 130)}<path d="M80 62 Q70 72 70 86 V166 Q70 180 86 180 H174 Q190 180 190 166 V86 Q190 72 180 62 Z" fill="#F7FBFD" stroke="${C.line}" stroke-width="2.4"/><path d="M73 96 H187 V165 Q187 177 174 177 H86 Q73 177 73 165 Z" fill="url(#q_honey)"/><ellipse cx="130" cy="96" rx="57" ry="6" fill="#FBD27A"/><path d="M178 6 L139 76" stroke="#9A6430" stroke-width="7" stroke-linecap="round"/><path d="M178 6 L139 76" stroke="#D9A566" stroke-width="3.5" stroke-linecap="round"/><g transform="translate(130 92) rotate(29)"><ellipse rx="15" ry="24" fill="#B87B3C"/><path d="M-13 -11 H13 M-15 -3 H15 M-15 5 H15 M-13 13 H13" stroke="#F0A21E" stroke-width="4"/></g><path d="M122 104 Q128 126 125 150" stroke="#FFDF95" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M82 82 V160" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><rect x="78" y="54" width="104" height="10" rx="4" fill="none" stroke="${C.line}" stroke-width="2.4"/>`);
const dSalt = () => dib(beaker(52, 62, 116, 112, [[78, 'water']], { inside: ions(rnd(26, 62, 156, 112, 168, 2)) }) + `<path d="M152 34 L236 14" stroke="url(#dark)" stroke-width="0"/><path d="M150 36 L238 12" stroke="#66737D" stroke-width="7" stroke-linecap="round"/><path d="M150 36 L238 12" stroke="#DDE5EA" stroke-width="4" stroke-linecap="round"/><ellipse cx="130" cy="41" rx="28" ry="10" fill="url(#steel)" stroke="#66737D" stroke-width="1.6" transform="rotate(-14 130 41)"/>` + `<path d="M108 42 Q128 18 150 34 Q132 46 108 42 Z" fill="#fff" stroke="#A9B7C0"/>` + saltDots(rnd(12, 100, 118, 54, 100, 6)));
const dEgg = () => dib(`<path d="M168 92 L252 48 L258 62 L176 110 Z" fill="url(#dark)"/><ellipse cx="114" cy="112" rx="98" ry="66" fill="#1F2930"/><ellipse cx="114" cy="106" rx="98" ry="66" fill="url(#steel)" stroke="#4A565F" stroke-width="1.5"/><ellipse cx="114" cy="107" rx="88" ry="58" fill="url(#rotor)"/><path d="M56 108 C46 82 78 68 98 74 C118 56 158 64 162 88 C184 100 172 134 146 134 C130 152 96 148 88 138 C68 142 52 128 56 108 Z" fill="#fff" stroke="#E3C79A" stroke-width="3.5"/><ellipse cx="114" cy="106" rx="26" ry="20" fill="#E88A00"/><ellipse cx="113" cy="103" rx="25" ry="19" fill="#FDB813"/><ellipse cx="105" cy="96" rx="8" ry="5" fill="#FFE38A"/>`);
const dTemp = () => { const t = (x, y, h, c) => `<rect x="${x - 9}" y="16" width="18" height="136" rx="9" fill="#fff" stroke="${C.line}" stroke-width="2.4"/><circle cx="${x}" cy="156" r="18" fill="${c}" stroke="${C.line}" stroke-width="2.4"/><path d="M${x} ${h} V150" stroke="${c}" stroke-width="8" stroke-linecap="round"/>${[36, 56, 76, 96, 116].map(k => `<path d="M${x + 13} ${k} h9" stroke="#7D8B95" stroke-width="2"/>`).join('')}`; return dib(t(78, 16, 36, '#D8392B') + t(178, 16, 112, '#2F86CC') + arrowD(36, 116, 36, 50, C.red, 5) + arrowD(224, 50, 224, 116, C.blue, 5)); };
const FIS = () => [[foto('hielo', '50% 58%'), L('changes of state', 'cambios de estado')], [foto('via'), L('expansion', 'dilatación')], [dHoney(), L('temperature (honey thickens)', 'temperatura (la miel se espesa)')], [dSalt(), L('mixing / dissolving', 'mezcla / disolución')]];
const QUI = () => [[foto('fuego'), L('burning wood', 'quemar madera')], [foto('clavo', '50% 45%'), L('a nail rusting', 'un clavo que se oxida')], [dEgg(), L('frying an egg', 'freír un huevo')], [foto('pan'), L('baking bread', 'hornear pan')]];
const tiles = (l, n) => `<div class="tiles" style="grid-template-columns:repeat(${n},1fr)">${l.map(([im, t]) => `<div class="tile"><div class="ph">${im}</div><div>${t}</div></div>`).join('')}</div>`;
const pFis = n => `<div class="half fis"><h2>${L('Physical change', 'Cambio físico')}</h2><div class="k">${L('Same substance before and after (same formula)', 'La misma sustancia antes y después (misma fórmula)')}</div>${tiles(FIS(), n)}</div>`;
const pQui = n => `<div class="half qui"><h2>${L('Chemical change', 'Cambio químico')}</h2><div class="k">${L('NEW substances appear (different formula)', 'Aparecen sustancias NUEVAS (fórmula distinta)')}</div>${tiles(QUI(), n)}</div>`;
const cambio = h => { document.body.style.width = '1040px'; document.querySelector('.canvas').innerHTML = h; };
FIG.physical_change = () => cambio(pFis(4));
FIG.chemical_change = () => cambio(pQui(4));
FIG.changes_signs = () => {
    const s = [[foto('clavo', '50% 45%'), L('Colour change', 'Cambio de color'), L('a nail turns brown', 'un clavo se pone marrón')], [foto('burbujas'), L('Gas bubbles', 'Burbujas de gas'), L('vinegar + baking soda', 'vinagre + bicarbonato')], [foto('precipitado', '50% 45%'), L('Precipitate', 'Precipitado'), L('a solid appears in a liquid', 'aparece un sólido en un líquido')], [dTemp(), L('Temperature change', 'Cambio de temperatura'), L('it gets hot or cold', 'se calienta o se enfría')], [foto('fuegos'), L('Light', 'Luz'), L('fireworks, a candle', 'fuegos artificiales, una vela')]];
    document.querySelector('.canvas').innerHTML = `<h1>${L('Physical or chemical change?', '¿Cambio físico o cambio químico?')}</h1><div class="halves">${pFis(2)}${pQui(2)}</div><h3>${L('Clues that a chemical change is happening', 'Pistas de que está ocurriendo un cambio químico')}</h3><div class="tiles clues" style="grid-template-columns:repeat(5,1fr)">${s.map(([im, t, d]) => `<div class="tile"><div class="ph">${im}</div><div><b>${t}</b>${d}</div></div>`).join('')}</div>`;
};
