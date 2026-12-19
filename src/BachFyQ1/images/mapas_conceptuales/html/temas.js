// Datos de los mapas conceptuales de 1.º Bachillerato Física y Química (formato: ver mapa.js).
// La UD5 (nomenclatura de química inorgánica) no lleva mapa, como el resto de capítulos de formulación.
// Fórmulas: variables en <i>, y la fórmula entera en <span class="m"> para que no se parta de línea.
const COLOR = '#00838F'; // turquesa del libro: \definecolor{ocre}{RGB}{0,131,143}
const TEMAS = {};
const F = s => `<span class="m">${s}</span>`;

TEMAS.UD1 = {
    titulo: 'Leyes fundamentales de la química',
    ramas: [
        { enlace: 'relacionan masas las', t: 'Leyes ponderales', sub: 'son',
          hijos: ['Lavoisier: conservación de la masa', 'Proust: proporciones definidas', 'Dalton: proporciones múltiples'] },
        { enlace: 'las explica la', t: 'Teoría atómica de Dalton', sub: 'y sus',
          hijos: ['Limitaciones'] },
        { enlace: 'relacionan volúmenes las', t: 'Leyes volumétricas', sub: 'son',
          hijos: ['Gay-Lussac: volúmenes de combinación', 'Hipótesis de Avogadro'] },
        { enlace: 'cuenta partículas con la', t: 'Cantidad de sustancia', sub: 'con',
          hijos: ['Masas atómicas y moleculares', 'El mol y ' + F('<i>N</i><sub>A</sub>'), 'Masa molar'] },
        { enlace: 'determina la', t: 'Fórmula', sub: 'a partir de la',
          hijos: ['Composición centesimal', 'Fórmula empírica', 'Fórmula molecular'] },
        { enlace: 'estudia los', t: 'Gases', sub: 'con',
          hijos: ['Leyes de los gases', F('<i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>'), 'Teoría cinético-molecular', 'Mezclas: presiones parciales'] },
    ]
};

TEMAS.UD2 = {
    titulo: 'Disoluciones',
    ramas: [
        { enlace: 'son un tipo de', t: 'Mezcla', sub: 'se distinguen',
          hijos: ['Disoluciones, coloides y suspensiones', 'Soluto y disolvente', 'El proceso de disolución'] },
        { enlace: 'se expresa su', t: 'Concentración', sub: 'en unidades',
          hijos: ['Físicas: g/L, % en masa y volumen', 'Químicas: molaridad y molalidad', 'Fracción molar'] },
        { enlace: 'se hace la', t: 'Preparación', sub: 'a partir de',
          hijos: ['Un soluto sólido', 'Otra disolución: dilución'] },
        { enlace: 'tiene un límite, la', t: 'Solubilidad', sub: 'depende de',
          hijos: ['La temperatura', 'La presión (gases)'] },
        { enlace: 'cambian las', t: 'Propiedades coligativas', sub: 'son',
          hijos: ['Descenso de la presión de vapor', 'Ebulloscopia y crioscopia', 'Presión osmótica'] },
    ]
};

TEMAS.UD3 = {
    titulo: 'Estructura atómica y tabla periódica',
    ramas: [
        { enlace: 'evolucionan los', t: 'Modelos atómicos', sub: 'son',
          hijos: ['Dalton', 'Thomson: el electrón', 'Rutherford: el núcleo'] },
        { enlace: 'se caracteriza por', t: 'La masa de los átomos', sub: 'con',
          hijos: [F('<i>Z</i>') + ' y ' + F('<i>A</i>'), 'Isótopos', 'Masa atómica media'] },
        { enlace: 'interacciona con la', t: 'Radiación', sub: 'se estudian',
          hijos: ['El espectro electromagnético', 'Espectros atómicos', 'Hipótesis de Planck'] },
        { enlace: 'se describe con el', t: 'Modelo actual', sub: 'con',
          hijos: ['Modelo de Bohr', 'Modelo mecanocuántico', 'Números cuánticos', 'Configuraciones electrónicas'] },
        { enlace: 'se ordena en la', t: 'Tabla periódica', sub: 'explica',
          hijos: ['Historia de la clasificación', 'Relación con la configuración', 'Propiedades periódicas'] },
    ]
};

TEMAS.UD4 = {
    titulo: 'El enlace químico',
    ramas: [
        { enlace: 'buscan', t: 'Estabilidad', sub: 'con la',
          hijos: ['Energía de enlace', 'Regla del octeto'] },
        { enlace: 'puede ser', t: 'Enlace iónico', sub: 'forma',
          hijos: ['Redes iónicas', 'Energía reticular', 'Propiedades'] },
        { enlace: 'puede ser', t: 'Enlace metálico', sub: 'explica',
          hijos: ['Propiedades de los metales'] },
        { enlace: 'puede ser', t: 'Enlace covalente', sub: 'se estudia',
          hijos: ['Estructuras de Lewis', 'Polaridad del enlace', 'Geometría y polaridad de las moléculas'] },
        { enlace: 'entre moléculas', t: 'Fuerzas inter­moleculares', sub: 'como',
          hijos: ['Van der Waals', 'Enlace de hidrógeno'] },
        { enlace: 'determina las', t: 'Propiedades de las sustancias', sub: 'de',
          hijos: ['Cristales covalentes', 'Materiales estratégicos'] },
    ]
};

TEMAS.UD6 = {
    titulo: 'Reacciones químicas',
    ramas: [
        { enlace: 'se representan con', t: 'Ecuaciones químicas', sub: 'se',
          hijos: ['Ajustan', 'Interpretan en moles, masas y volúmenes'] },
        { enlace: 'se clasifican en', t: 'Tipos de reacciones', sub: 'como',
          hijos: ['Síntesis, descomposición, sustitución', 'Ácido-base', 'Redox', 'Combustiones'] },
        { enlace: 'permiten hacer', t: 'Cálculos estequiométricos', sub: 'con',
          hijos: ['Masas, gases y disoluciones', 'Reactivo limitante', 'Rendimiento', 'Riqueza'] },
        { enlace: 'intercambian', t: 'Energía', sub: 'se estudia',
          hijos: ['Entalpía y ecuaciones termoquímicas', 'Calorimetría', 'Ley de Hess', 'Entalpías de formación y de enlace'] },
        { enlace: 'se aplican en la', t: 'Industria química', sub: 'como',
          hijos: ['Síntesis del amoníaco', 'Industria farmacéutica', 'Química verde'] },
    ]
};

TEMAS.UD7 = {
    titulo: 'La química del carbono',
    ramas: [
        { enlace: 'se basa en el', t: 'Átomo de carbono', sub: 'forma',
          hijos: ['Cuatro enlaces covalentes', 'Cadenas y heteroátomos'] },
        { enlace: 'se representa con', t: 'Fórmulas', sub: 'pueden ser',
          hijos: ['Empírica y molecular', 'Estructurales'] },
        { enlace: 'se nombran los', t: 'Hidrocarburos', sub: 'son',
          hijos: ['Alcanos', 'Alquenos y alquinos', 'Cíclicos y aromáticos', 'Derivados halogenados'] },
        { enlace: 'y los', t: 'Compuestos oxigenados', sub: 'son',
          hijos: ['Alcoholes, fenoles y éteres', 'Aldehídos y cetonas', 'Ácidos y ésteres'] },
        { enlace: 'y los', t: 'Compuestos nitrogenados', sub: 'son',
          hijos: ['Aminas', 'Amidas', 'Nitrilos'] },
        { enlace: 'presentan', t: 'Isomería', sub: 'puede ser',
          hijos: ['Estructural', 'Estereoisomería'] },
    ]
};

TEMAS.UD8 = {
    titulo: 'Principios básicos de cinemática',
    ramas: [
        { enlace: 'parte de', t: 'Conceptos iniciales', sub: 'son',
          hijos: ['Punto material', 'Sistema de referencia', 'Elementos del movimiento'] },
        { enlace: 'describe con vectores la', t: 'Posición', sub: 'con',
          hijos: ['Vector posición ' + F('<b>r</b>(<i>t</i>)'), 'Vector desplazamiento', 'Trayectoria y espacio recorrido', 'Ecuación de la trayectoria'] },
        { enlace: 'mide los cambios de posición la', t: 'Velocidad', sub: 'puede ser',
          hijos: ['Media', 'Instantánea ' + F('<b>v</b> = d<b>r</b>/d<i>t</i>'), 'Relativa'] },
        { enlace: 'mide los cambios de velocidad la', t: 'Aceleración', sub: 'tiene',
          hijos: ['Media e instantánea', 'Componentes intrínsecas: tangencial y normal'] },
    ]
};

TEMAS.UD9 = {
    titulo: 'Movimientos rectilíneos, compuestos y circulares',
    ramas: [
        { enlace: 'en línea recta', t: 'Movimiento rectilíneo', sub: 'puede ser',
          hijos: ['MRU', 'MRUA', 'Caída libre'] },
        { enlace: 'se suman en la', t: 'Composición de movimientos', sub: 'de',
          hijos: ['Misma dirección', 'Direcciones perpendiculares', 'Tiro horizontal y oblicuo'] },
        { enlace: 'en una circunferencia', t: 'Movimiento circular', sub: 'con',
          hijos: ['Magnitudes angulares', 'MCU', 'MCUA', F('<i>v</i> = ω·<i>R</i>')] },
    ]
};

TEMAS.UD10 = {
    titulo: 'Fundamentos de la dinámica',
    ramas: [
        { enlace: 'estudia las', t: 'Fuerzas', sub: 'se estudian',
          hijos: ['Historia', 'Magnitud vectorial', 'Medida y clasificación'] },
        { enlace: 'se operan al', t: 'Componer y descomponer', sub: 'dan',
          hijos: ['Componentes', 'Fuerza resultante'] },
        { enlace: 'si se anulan, hay', t: 'Equilibrio', sub: 'de',
          hijos: ['Un cuerpo puntual', 'Un cuerpo extenso', 'Momento de una fuerza'] },
        { enlace: 'cumplen las', t: 'Leyes de Newton', sub: 'son',
          hijos: ['1.ª: inercia', '2.ª: ' + F('Σ<b>F</b> = <i>m</i>·<b>a</b>'), '3.ª: acción y reacción'] },
        { enlace: 'se conserva el', t: 'Momento lineal', sub: 'con',
          hijos: [F('<b>p</b> = <i>m</i>·<b>v</b>'), 'Impulso mecánico', 'Conservación'] },
        { enlace: 'en los giros, el', t: 'Momento angular', sub: 'con',
          hijos: [F('<b>L</b> = <b>r</b> × <b>p</b>'), 'Conservación'] },
    ]
};

TEMAS.UD11 = {
    titulo: 'Dinámica aplicada',
    ramas: [
        { enlace: 'a distancia', t: 'Interacción gravitatoria', sub: 'con',
          hijos: ['Ley de la gravitación universal', 'El peso ' + F('<i>P</i> = <i>m</i>·<i>g</i>')] },
        { enlace: 'entre cargas', t: 'Interacción electrostática', sub: 'con',
          hijos: ['Ley de Coulomb'] },
        { enlace: 'por contacto', t: 'Fuerzas de contacto', sub: 'son',
          hijos: ['Normal', 'Rozamiento ' + F('<i>F</i><sub>r</sub> = μ·<i>N</i>'), 'Tensión', 'Elástica (Hooke)'] },
        { enlace: 'se aplican a la', t: 'Dinámica rectilínea', sub: 'en',
          hijos: ['Planos horizontales', 'Planos inclinados', 'Cuerpos enlazados'] },
        { enlace: 'y a la', t: 'Dinámica circular', sub: 'con',
          hijos: ['Fuerza centrípeta', 'Satélites', 'Coches en las curvas'] },
    ]
};

TEMAS.UD12 = {
    titulo: 'Energía y trabajo',
    ramas: [
        { enlace: 'tiene', t: 'Propiedades de la energía', sub: 'se',
          hijos: ['Transforma y transfiere', 'Conserva y degrada'] },
        { enlace: 'se transfiere con el', t: 'Trabajo', sub: 'se estudia',
          hijos: [F('<i>W</i> = <i>F</i>·Δ<i>x</i>·cos α'), 'Signo del trabajo', 'Interpretación gráfica'] },
        { enlace: 'por moverse, la', t: 'Energía cinética', sub: 'cumple el',
          hijos: ['Teorema de las fuerzas vivas'] },
        { enlace: 'si la fuerza es conservativa', t: 'Energía potencial', sub: 'puede ser',
          hijos: ['Gravitatoria', 'Elástica'] },
        { enlace: 'se cumple la', t: 'Conservación de la energía mecánica', sub: 'salvo con',
          hijos: ['Fuerzas no conservativas: energía disipada'] },
        { enlace: 'se mide su rapidez con la', t: 'Potencia', sub: 'y el',
          hijos: [F('<i>P</i> = <i>W</i>/<i>t</i>'), 'Rendimiento'] },
    ]
};

TEMAS.UD13 = {
    titulo: 'Termodinámica',
    ramas: [
        { enlace: 'estudia los', t: 'Sistemas termo­dinámicos', sub: 'con',
          hijos: ['Variables termodinámicas', 'Criterio de signos', 'Tipos de procesos'] },
        { enlace: 'define la temperatura el', t: 'Principio cero', sub: 'con el',
          hijos: ['Equilibrio térmico'] },
        { enlace: 'intercambia energía como', t: 'Calor', sub: 'produce',
          hijos: ['Propagación del calor', F('<i>Q</i> = <i>m</i>·<i>c</i>·Δ<i>T</i>'), 'Cambios de estado', 'Dilatación'] },
        { enlace: 'y como', t: 'Trabajo', sub: 'de',
          hijos: ['Expansión o compresión de un gas', 'Diagramas ' + F('<i>p</i>-<i>V</i>')] },
        { enlace: 'cumple el', t: 'Primer principio', sub: 'es',
          hijos: [F('Δ<i>U</i> = <i>Q</i> + <i>W</i>'), 'Energía interna'] },
        { enlace: 'y el', t: 'Segundo principio', sub: 'con',
          hijos: ['Entropía', 'Máquinas térmicas'] },
    ]
};
