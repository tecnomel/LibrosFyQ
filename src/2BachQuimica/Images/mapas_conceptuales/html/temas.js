// Datos de los mapas conceptuales de 2.º Bachillerato Química (formato: ver mapa.js).
// CB = Conocimientos básicos; UD1…UD10 = unidades (ficheros que incluye Qumica2BAchLibroES.tex).
// Fórmulas: variables en <i>, y la fórmula entera en <span class="m"> para que no se parta de línea.
const COLOR = '#AD1F2F'; // rojo del libro: \definecolor{ocre}{RGB}{173,31,47}
const TEMAS = {};
const F = s => `<span class="m">${s}</span>`;

TEMAS.CB = {
    titulo: 'Conocimientos básicos',
    ramas: [
        { enlace: 'se cuentan las partículas con la', t: 'Masa atómica y el mol', sub: 'relaciona',
          hijos: ['Masa atómica relativa', 'Masa molar', F('<i>n</i> = <i>m</i>/<i>M</i>')] },
        { enlace: 'se mezclan en', t: 'Disoluciones', sub: 'su concentración en',
          hijos: ['g/L y % en masa', 'Molaridad y molalidad', 'Fracción molar'] },
        { enlace: 'los gases cumplen', t: 'Leyes de los gases', sub: 'son',
          hijos: [F('<i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>'), 'Ley de Dalton de las presiones parciales'] },
        { enlace: 'se representan con', t: 'Fórmulas', sub: 'pueden ser',
          hijos: ['Empírica', 'Molecular', 'Composición centesimal'] },
        { enlace: 'se transforman en', t: 'Reacciones químicas', sub: 'con',
          hijos: ['Ajuste de ecuaciones', 'Cálculos estequiométricos', 'Reactivo limitante y rendimiento'] },
    ]
};

TEMAS.UD1 = {
    titulo: 'Estructura atómica',
    ramas: [
        { enlace: 'se describe con', t: 'Primeros modelos', sub: 'son',
          hijos: ['Dalton', 'Thomson', 'Rutherford'] },
        { enlace: 'se apoya en las', t: 'Bases de la física cuántica', sub: 'son',
          hijos: ['Teoría de Planck ' + F('<i>E</i> = <i>h</i>·<i>ν</i>'), 'Efecto fotoeléctrico', 'Espectros y series espectrales'] },
        { enlace: 'evoluciona a', t: 'Nuevos modelos', sub: 'son',
          hijos: ['Bohr', 'Bohr-Sommerfeld', 'Mecanocuántico'] },
        { enlace: 'se fundamenta en', t: 'Principios cuánticos', sub: 'son',
          hijos: ['Dualidad onda-corpúsculo (De Broglie)', 'Incertidumbre (Heisenberg)'] },
        { enlace: 'describe los electrones con', t: 'Números cuánticos', sub: 'son',
          hijos: [F('<i>n</i>, <i>l</i>, <i>m</i><sub>l</sub>, <i>m</i><sub>s</sub>'), 'Orbitales atómicos'] },
        { enlace: 'los ordena en la', t: 'Configuración electrónica', sub: 'cumple',
          hijos: ['Orden energético (Aufbau)', 'Principio de exclusión de Pauli', 'Regla de Hund'] },
    ]
};

TEMAS.UD2 = {
    titulo: 'La tabla periódica',
    ramas: [
        { enlace: 'ordena los elementos en la', t: 'Tabla periódica actual', sub: 'se organiza en',
          hijos: ['Grupos y periodos', 'Representativos y de transición', 'Configuración de la capa de valencia'] },
        { enlace: 'explica las', t: 'Propiedades periódicas', sub: 'dependen de',
          hijos: ['Carga nuclear efectiva', 'Efecto pantalla'] },
        { enlace: 'una de ellas es el', t: 'Radio atómico', sub: 'y el',
          hijos: ['Radio iónico'] },
        { enlace: 'otras son la', t: 'Energía de ionización', sub: 'y la',
          hijos: ['Afinidad electrónica', 'Electronegatividad'] },
        { enlace: 'también varían', t: 'Otras propiedades', sub: 'como',
          hijos: ['Carácter metálico', 'Propiedades físicas'] },
    ]
};

TEMAS.UD3 = {
    titulo: 'El enlace químico',
    ramas: [
        { enlace: 'se forma para ganar', t: 'Estabilidad', sub: 'según la',
          hijos: ['Regla del octeto', 'Curva de energía potencial'] },
        { enlace: 'puede ser', t: 'Enlace iónico', sub: 'se estudia',
          hijos: ['Energía reticular', 'Ciclo de Born-Haber', 'Propiedades de los compuestos iónicos'] },
        { enlace: 'puede ser', t: 'Enlace covalente', sub: 'se explica con',
          hijos: ['Estructuras de Lewis y resonancia', 'TRPECV: geometría', 'Enlace de valencia e hibridación', 'Orbitales moleculares'] },
        { enlace: 'entre moléculas', t: 'Fuerzas inter­moleculares', sub: 'tipos',
          hijos: ['Fuerzas de Van der Waals', 'Enlace de hidrógeno'] },
        { enlace: 'puede ser', t: 'Enlace metálico', sub: 'explica',
          hijos: ['Propiedades de los metales'] },
    ]
};

TEMAS.UD4 = {
    titulo: 'Termodinámica química',
    ramas: [
        { enlace: 'estudia los', t: 'Sistemas termo­dinámicos', sub: 'con',
          hijos: ['Abiertos, cerrados y aislados', 'Funciones de estado', 'Procesos termodinámicos'] },
        { enlace: 'intercambian energía como', t: 'Calor y trabajo', sub: 'cumplen el',
          hijos: ['Primer principio ' + F('Δ<i>U</i> = <i>Q</i> + <i>W</i>')] },
        { enlace: 'a presión constante', t: 'Entalpía', sub: 'se calcula con',
          hijos: ['Ecuaciones termoquímicas', 'Diagramas entálpicos', 'Ley de Hess', 'Entalpías de formación y de enlace'] },
        { enlace: 'mide el desorden la', t: 'Entropía', sub: 'cumple el',
          hijos: ['Segundo principio', 'Entropía de reacción'] },
        { enlace: 'decide la espontaneidad la', t: 'Energía libre de Gibbs', sub: 'es',
          hijos: [F('Δ<i>G</i> = Δ<i>H</i> − <i>T</i>·Δ<i>S</i>'), 'Espontánea si ' + F('Δ<i>G</i> &lt; 0')] },
    ]
};

TEMAS.UD5 = {
    titulo: 'Cinética química',
    ramas: [
        { enlace: 'mide la', t: 'Velocidad de reacción', sub: 'se expresa con la',
          hijos: ['Ecuación de velocidad ' + F('<i>v</i> = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>'), 'Órdenes parciales y global'] },
        { enlace: 'se explica con', t: 'Teorías de reacción', sub: 'son',
          hijos: ['Teoría de colisiones', 'Estado de transición (complejo activado)', 'Energía de activación'] },
        { enlace: 'ocurre según un', t: 'Mecanismo de reacción', sub: 'con',
          hijos: ['Etapas elementales', 'Etapa lenta', 'Molecularidad'] },
        { enlace: 'puede ser', t: 'Directa e inversa', sub: 'hasta el',
          hijos: ['Equilibrio'] },
        { enlace: 'cambia según', t: 'Factores', sub: 'son',
          hijos: ['Concentración', 'Temperatura (Arrhenius)', 'Naturaleza y estado de los reactivos', 'Catalizadores'] },
    ]
};

TEMAS.UD6 = {
    titulo: 'Equilibrio químico',
    ramas: [
        { enlace: 'se alcanza un', t: 'Equilibrio dinámico', sub: 'se describe con',
          hijos: ['Constante ' + F('<i>K</i><sub>c</sub>'), 'Cociente de reacción ' + F('<i>Q</i>'), 'Grado de disociación α'] },
        { enlace: 'con gases', t: 'Otras constantes', sub: 'son',
          hijos: [F('<i>K</i><sub>p</sub>') + ' (presiones parciales)', F('<i>K</i><sub>χ</sub>') + ' (fracciones molares)', F('<i>K</i><sub>p</sub> = <i>K</i><sub>c</sub>(<i>RT</i>)<sup>Δ<i>n</i></sup>')] },
        { enlace: 'se desplaza según', t: 'Le Châtelier', sub: 'al cambiar',
          hijos: ['Concentración', 'Presión y volumen', 'Temperatura'] },
        { enlace: 'también hay', t: 'Equilibrios en etapas', sub: 'y',
          hijos: ['Dependencia de ' + F('<i>K</i>') + ' con la temperatura'] },
        { enlace: 'en sales poco solubles', t: 'Equilibrios heterogéneos', sub: 'se estudian',
          hijos: ['Solubilidad', 'Producto de solubilidad ' + F('<i>K</i><sub>s</sub>'), 'Precipitación', 'Efecto del ion común'] },
    ]
};

TEMAS.UD7 = {
    titulo: 'Equilibrio ácido-base',
    ramas: [
        { enlace: 'se definen con', t: 'Teorías ácido-base', sub: 'son',
          hijos: ['Arrhenius', 'Brønsted-Lowry: pares conjugados', 'Lewis'] },
        { enlace: 'su fortaleza se mide con', t: 'Constantes de acidez', sub: 'son',
          hijos: [F('<i>K</i><sub>a</sub>') + ' y ' + F('<i>K</i><sub>b</sub>'), F('<i>K</i><sub>a</sub>·<i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>')] },
        { enlace: 'la acidez se mide con el', t: 'pH', sub: 'se basa en',
          hijos: ['Ionización del agua ' + F('<i>K</i><sub>w</sub>'), F('pH = −log[H<sub>3</sub>O<sup>+</sup>]'), 'Indicadores'] },
        { enlace: 'algunas sales sufren', t: 'Hidrólisis', sub: 'dan',
          hijos: ['Disoluciones ácidas, básicas o neutras'] },
        { enlace: 'resisten cambios de pH las', t: 'Disoluciones tampón', sub: 'formadas por',
          hijos: ['Ácido débil y su sal', 'Base débil y su sal'] },
        { enlace: 'se cuantifican con', t: 'Valoraciones', sub: 'con',
          hijos: ['Punto de equivalencia', 'Curvas de valoración'] },
    ]
};

TEMAS.UD8 = {
    titulo: 'Reacciones redox',
    ramas: [
        { enlace: 'se basan en el', t: 'Número de oxidación', sub: 'define',
          hijos: ['Oxidación y reducción', 'Oxidante y reductor', 'Pares redox'] },
        { enlace: 'se ajustan por el', t: 'Método del ion-electrón', sub: 'en medio',
          hijos: ['Ácido', 'Básico'] },
        { enlace: 'se cuantifican con', t: 'Valoraciones redox', sub: 'con',
          hijos: ['Cálculos estequiométricos'] },
        { enlace: 'si son espontáneas', t: 'Pilas galvánicas', sub: 'se estudian',
          hijos: ['Partes y notación', 'Potenciales de electrodo', F('Δ<i>G</i> = −<i>n</i>·<i>F</i>·<i>ε</i>')] },
        { enlace: 'si no lo son', t: 'Electrólisis', sub: 'se estudian',
          hijos: ['Del agua', 'De sales fundidas y disueltas', 'Leyes de Faraday'] },
    ]
};

TEMAS.UD9 = {
    titulo: 'Química orgánica',
    ramas: [
        { enlace: 'presenta', t: 'Isomería', sub: 'puede ser',
          hijos: ['Estructural: de cadena, posición y función', 'Espacial: geométrica (cis-trans)', 'Espacial: óptica (carbono quiral)'] },
        { enlace: 'estudia su', t: 'Reactividad', sub: 'depende de',
          hijos: ['Ruptura homolítica y heterolítica', 'Reactivos nucleófilos y electrófilos'] },
        { enlace: 'clasifica los', t: 'Tipos de reacciones', sub: 'son',
          hijos: ['Sustitución', 'Adición', 'Eliminación', 'Condensación', 'Oxidación-reducción'] },
    ]
};

TEMAS.UD10 = {
    titulo: 'Polímeros',
    ramas: [
        { enlace: 'son', t: 'Macro­moléculas', sub: 'formadas por',
          hijos: ['Monómeros', 'Grado de polimerización'] },
        { enlace: 'se clasifican según', t: 'Clasificación', sub: 'su',
          hijos: ['Origen: naturales y sintéticos', 'Composición', 'Estructura', 'Respuesta al calor'] },
        { enlace: 'se forman por', t: 'Polimerización por adición', sub: 'como',
          hijos: ['Polietileno y polipropileno', 'PVC, poliestireno y teflón'] },
        { enlace: 'o por', t: 'Polimerización por condensación', sub: 'como',
          hijos: ['Poliésteres', 'Poliamidas'] },
        { enlace: 'tienen', t: 'Propiedades', sub: 'dependen de',
          hijos: ['La estructura', 'Termoplásticos, termoestables y elastómeros'] },
        { enlace: 'plantean', t: 'Impacto ambiental', sub: 'se reduce con',
          hijos: ['Reciclaje', 'Bioplásticos', 'Economía circular'] },
    ]
};
