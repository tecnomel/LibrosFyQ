// Datos de los mapas conceptuales de 3.º ESO (formato: ver mapa.js).
// Claves UN = unidad N del libro en español (Libro_3_ESO_ES); UN_EN = libro en inglés (Libro_3_ESO_ENG).
// U4 = formulación inorgánica. La UD 9 (electricidad y magnetismo) todavía no tiene mapa.
// Fórmulas: variables en <i>, y la fórmula entera en <span class="m"> para que no se parta de línea.
const COLOR = '#F36619'; // ocre del libro (sin redefinir): \definecolor{ocre}{RGB}{243,102,25}
const TEMAS = {};
const F = s => `<span class="m">${s}</span>`;

// ===================================================================== ESPAÑOL
TEMAS.U0 = {
    titulo: 'Herramientas matemáticas',
    ramas: [
        { enlace: 'escribimos números con', t: 'Potencias', sub: 'se trabaja',
          hijos: ['Producto y cociente', 'Potencia de una potencia', 'Exponente cero y negativo', 'Potencias de 10'] },
        { enlace: 'usamos fórmulas y', t: 'Despejamos', sub: 'si la incógnita está',
          hijos: ['En el numerador', 'En el denominador', 'Al cuadrado (raíz)'] },
        { enlace: 'representamos datos en', t: 'Gráficas', sub: 'de línea recta',
          hijos: ['De la tabla a la gráfica', 'Pendiente y su significado', 'Ordenada en el origen', F('<i>y</i> = <i>m</i>·<i>x</i> + <i>n</i>')] },
        { enlace: 'resolvemos', t: 'Ecuaciones de 2.º grado', sub: 'pueden ser',
          hijos: ['Incompletas', 'Completas (fórmula general)', 'Con paréntesis o denominadores', 'Discriminante: 2, 1 o 0 soluciones'] },
    ]
};

TEMAS.U1 = {
    titulo: 'El método científico',
    ramas: [
        { enlace: 'investiga con el', t: 'Método científico', sub: 'etapas',
          hijos: ['Observación y pregunta', 'Hipótesis', 'Experimentación', 'Conclusiones'] },
        { enlace: 'organiza los datos en', t: 'Tablas y gráficas', sub: 'se estudian',
          hijos: ['Variables y ejes', 'Relación entre magnitudes'] },
        { enlace: 'mide', t: 'Magnitudes físicas', sub: 'con',
          hijos: ['Unidades del SI', 'Magnitudes fundamentales y derivadas', 'Múltiplos y submúltiplos'] },
        { enlace: 'cambia las unidades con', t: 'Factores de conversión', sub: 'de',
          hijos: ['Longitud, masa y tiempo', 'Superficie y volumen', 'Unidades derivadas'] },
        { enlace: 'escribe números con', t: 'Notación científica', sub: 'sirve para',
          hijos: ['Números muy grandes o muy pequeños', 'Operar con potencias de 10'] },
    ]
};

TEMAS.U7 = {
    titulo: 'Cinemática',
    ramas: [
        { enlace: 'describe el movimiento con', t: 'Magnitudes del movimiento', sub: 'son',
          hijos: ['Sistema de referencia', 'Posición y trayectoria', 'Desplazamiento y espacio recorrido'] },
        { enlace: 'mide la rapidez con la', t: 'Velocidad', sub: 'es',
          hijos: [F('<i>v</i> = Δ<i>x</i>/Δ<i>t</i>'), 'Media e instantánea', 'Unidades: m/s y km/h'] },
        { enlace: 'mide los cambios de velocidad con la', t: 'Aceleración', sub: 'es',
          hijos: [F('<i>a</i> = Δ<i>v</i>/Δ<i>t</i>'), 'Unidad: m/s<sup>2</sup>'] },
        { enlace: 'si va en línea recta', t: 'Movimiento rectilíneo', sub: 'puede ser',
          hijos: ['MRU<br>' + F('<i>x</i> = <i>x</i><sub>0</sub> + <i>v</i>·<i>t</i>'), 'MRUA<br>' + F('<i>v</i> = <i>v</i><sub>0</sub> + <i>a</i>·<i>t</i>')] },
        { enlace: 'se representa en', t: 'Gráficas', sub: 'tipos',
          hijos: ['Posición-tiempo', 'Velocidad-tiempo'] },
    ]
};

TEMAS.U8 = {
    titulo: 'Dinámica',
    ramas: [
        { enlace: 'estudia las', t: 'Fuerzas', sub: 'se estudian',
          hijos: ['Son vectores (N)', 'Representación', 'Suma de fuerzas'] },
        { enlace: 'producen', t: 'Deformaciones', sub: 'se miden con',
          hijos: ['Ley de Hooke<br>' + F('<i>F</i> = <i>k</i>·Δ<i>x</i>'), 'El dinamómetro'] },
        { enlace: 'cambian el movimiento según las', t: 'Leyes de Newton', sub: 'son',
          hijos: ['1.ª: inercia', '2.ª: ' + F('<i>F</i> = <i>m</i>·<i>a</i>'), '3.ª: acción y reacción'] },
        { enlace: 'entre masas actúa la', t: 'Fuerza gravitatoria', sub: 'se estudia',
          hijos: ['Ley de gravitación universal', 'Campo gravitatorio', 'Peso ' + F('<i>P</i> = <i>m</i>·<i>g</i>')] },
        { enlace: 'entre cargas actúa la', t: 'Fuerza eléctrica', sub: 'se estudia',
          hijos: ['Carga eléctrica (C)', 'Atracción y repulsión', 'Ley de Coulomb'] },
    ]
};

TEMAS.U10 = {
    titulo: 'La energía',
    ramas: [
        { enlace: 'se transfiere con el', t: 'Trabajo', sub: 'es',
          hijos: [F('<i>W</i> = <i>F</i>·<i>d</i>·cos α'), 'Se mide en julios (J)'] },
        { enlace: 'puede ser', t: 'Energía mecánica', sub: 'suma de',
          hijos: ['Cinética ' + F('½<i>m</i>·<i>v</i><sup>2</sup>'), 'Potencial ' + F('<i>m</i>·<i>g</i>·<i>h</i>'), 'Principio de conservación'] },
        { enlace: 'se transforma deprisa o despacio', t: 'Potencia', sub: 'es',
          hijos: [F('<i>P</i> = <i>W</i>/<i>t</i>'), 'Vatio (W) y kWh', 'Consumo doméstico'] },
        { enlace: 'se obtiene de', t: 'Fuentes de energía', sub: 'pueden ser',
          hijos: ['Renovables', 'No renovables'] },
        { enlace: 'se transfiere como', t: 'Calor', sub: 'se distingue de la',
          hijos: ['Temperatura', 'Escalas Celsius y Kelvin'] },
    ]
};

TEMAS.U2 = {
    titulo: 'Sistemas materiales',
    ramas: [
        { enlace: 'se clasifican en', t: 'Sistemas materiales', sub: 'pueden ser',
          hijos: ['Sustancias puras', 'Mezclas homogéneas', 'Mezclas heterogéneas'] },
        { enlace: 'las mezclas homogéneas son', t: 'Disoluciones', sub: 'tienen',
          hijos: ['Soluto y disolvente', 'Concentración en g/L', 'Porcentaje en masa y en volumen'] },
        { enlace: 'disuelven hasta un límite', t: 'Solubilidad', sub: 'se estudia con',
          hijos: ['Disolución saturada', 'Curvas de solubilidad', 'Efecto de la temperatura'] },
    ]
};

TEMAS.U3 = {
    titulo: 'El átomo y la tabla periódica',
    ramas: [
        { enlace: 'se describe con un', t: 'Modelo atómico', sub: 'formado por',
          hijos: ['Protones y neutrones (núcleo)', 'Electrones (corteza)', 'Átomo neutro'] },
        { enlace: 'se identifica con', t: 'Números Z y A', sub: 'dan',
          hijos: [F('<i>Z</i>') + ' = n.º de protones', F('<i>A</i>') + ' = protones + neutrones', 'Representación de un átomo'] },
        { enlace: 'puede formar', t: 'Iones e isótopos', sub: 'son',
          hijos: ['Cationes y aniones', 'Isótopos: distinto ' + F('<i>A</i>')] },
        { enlace: 'reparte sus electrones en la', t: 'Configuración electrónica', sub: 'con',
          hijos: ['Niveles y orbitales', 'Diagrama de Moeller', 'Electrones de valencia'] },
        { enlace: 'se ordena en el', t: 'Sistema periódico', sub: 'tiene',
          hijos: ['Historia: Mendeléiev', 'Periodos y grupos', 'Metales, no metales y metaloides'] },
    ]
};

TEMAS.U4 = {
    titulo: 'Formulación inorgánica',
    ramas: [
        { enlace: 'sigue las normas de la', t: 'Nomenclatura IUPAC', sub: 'de dos formas',
          hijos: ['Con prefijos (mono, di, tri…)', 'Con estados de oxidación (romanos)', 'En español y en inglés'] },
        { enlace: 'se basa en los', t: 'Estados de oxidación', sub: 'se usan con',
          hijos: ['Metales: positivos', 'No metales: negativos', 'Regla de la suma cero', 'Intercambiar y simplificar'] },
        { enlace: 'nombra', t: 'Sustancias simples e iones', sub: 'como',
          hijos: [F('O<sub>2</sub>') + ', ' + F('Fe'), 'Cationes: ' + F('Fe<sup>3+</sup>'), 'Aniones: ' + F('Cl<sup>−</sup>')] },
        { enlace: 'forma', t: 'Compuestos binarios', sub: 'son',
          hijos: ['Óxidos y peróxidos', 'Hidruros', 'Hidrógeno + no metal', 'Sales binarias'] },
        { enlace: 'y también', t: 'Hidróxidos', sub: 'son',
          hijos: ['Metal + grupo ' + F('OH'), F('M(OH)<sub><i>n</i></sub>')] },
    ]
};

TEMAS.U5 = {
    titulo: 'Elementos y compuestos',
    ramas: [
        { enlace: 'los elementos forman', t: 'Compuestos químicos', sub: 'por sus',
          hijos: ['Electrones de valencia', 'Moléculas y cristales'] },
        { enlace: 'unidos por el', t: 'Enlace químico', sub: 'puede ser',
          hijos: ['Iónico', 'Covalente', 'Metálico'] },
        { enlace: 'se pesan con la', t: 'Masa atómica y molecular', sub: 'se mide en',
          hijos: ['Unidades de masa atómica (u)'] },
        { enlace: 'se cuentan con el', t: 'Mol', sub: 'relaciona',
          hijos: [F('<i>N</i><sub>A</sub> = 6,022·10<sup>23</sup>'), 'Masa molar (g/mol)', F('<i>n</i> = <i>m</i>/<i>M</i>')] },
        { enlace: 'en estado gaseoso', t: 'Ley de los gases ideales', sub: 'es',
          hijos: [F('<i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>'), 'Condiciones normales'] },
    ]
};

TEMAS.U6 = {
    titulo: 'Las reacciones químicas',
    ramas: [
        { enlace: 'transforman', t: 'Reactivos en productos', sub: 'se explica con',
          hijos: ['Partes de una reacción', 'Teoría de colisiones'] },
        { enlace: 'cumplen la', t: 'Ley de Lavoisier', sub: 'por eso hay que',
          hijos: ['Conservar la masa', 'Ajustar por tanteo'] },
        { enlace: 'permiten hacer', t: 'Cálculos estequiométricos', sub: 'con',
          hijos: ['Moles', 'Masas', 'Volúmenes de gases'] },
        { enlace: 'ocurren con una', t: 'Velocidad de reacción', sub: 'depende de',
          hijos: ['Temperatura', 'Concentración', 'Superficie de contacto', 'Catalizadores'] },
    ]
};

// ===================================================================== ENGLISH
TEMAS.U0_EN = {
    titulo: 'Mathematical Tools',
    ramas: [
        { enlace: 'we write numbers with', t: 'Powers', sub: 'we learn',
          hijos: ['Product and quotient', 'Power of a power', 'Zero and negative exponents', 'Powers of 10'] },
        { enlace: 'we use formulas and', t: 'Isolate', sub: 'if the unknown is',
          hijos: ['In the numerator', 'In the denominator', 'Squared (square root)'] },
        { enlace: 'we show data in', t: 'Graphs', sub: 'straight lines',
          hijos: ['From the table to the graph', 'Slope and its meaning', 'Y-intercept', F('<i>y</i> = <i>m</i>·<i>x</i> + <i>n</i>')] },
        { enlace: 'we solve', t: 'Quadratic equations', sub: 'they can be',
          hijos: ['Incomplete', 'Complete (quadratic formula)', 'With brackets or denominators', 'Discriminant: 2, 1 or 0 solutions'] },
    ]
};

TEMAS.U1_EN = {
    titulo: 'Scientific Work',
    ramas: [
        { enlace: 'investigates with the', t: 'Scientific method', sub: 'steps',
          hijos: ['Observation and question', 'Hypothesis', 'Experiment', 'Conclusions'] },
        { enlace: 'organises data in', t: 'Tables and graphs', sub: 'we study',
          hijos: ['Variables and axes', 'Relationships between quantities'] },
        { enlace: 'measures', t: 'Physical quantities', sub: 'with',
          hijos: ['SI units', 'Base and derived quantities', 'Multiples and submultiples'] },
        { enlace: 'changes units with', t: 'Conversion factors', sub: 'of',
          hijos: ['Length, mass and time', 'Area and volume', 'Derived units'] },
        { enlace: 'writes numbers in', t: 'Scientific notation', sub: 'used for',
          hijos: ['Very large or very small numbers', 'Working with powers of 10'] },
    ]
};

TEMAS.U7_EN = {
    titulo: 'Kinematics',
    ramas: [
        { enlace: 'describes motion with', t: 'Quantities of motion', sub: 'they are',
          hijos: ['Frame of reference', 'Position and path', 'Displacement and distance'] },
        { enlace: 'measures speed with', t: 'Velocity', sub: 'it is',
          hijos: [F('<i>v</i> = Δ<i>x</i>/Δ<i>t</i>'), 'Average and instantaneous', 'Units: m/s and km/h'] },
        { enlace: 'measures changes of velocity with', t: 'Acceleration', sub: 'it is',
          hijos: [F('<i>a</i> = Δ<i>v</i>/Δ<i>t</i>'), 'Unit: m/s<sup>2</sup>'] },
        { enlace: 'in a straight line', t: 'Rectilinear motion', sub: 'can be',
          hijos: ['URM<br>' + F('<i>x</i> = <i>x</i><sub>0</sub> + <i>v</i>·<i>t</i>'), 'UARM<br>' + F('<i>v</i> = <i>v</i><sub>0</sub> + <i>a</i>·<i>t</i>')] },
        { enlace: 'is shown in', t: 'Graphs', sub: 'types',
          hijos: ['Position-time', 'Velocity-time'] },
    ]
};

TEMAS.U8_EN = {
    titulo: 'Dynamics',
    ramas: [
        { enlace: 'studies', t: 'Forces', sub: 'we learn',
          hijos: ['They are vectors (N)', 'Representation', 'Adding forces'] },
        { enlace: 'cause', t: 'Deformations', sub: 'measured with',
          hijos: ["Hooke's law<br>" + F('<i>F</i> = <i>k</i>·Δ<i>x</i>'), 'The dynamometer'] },
        { enlace: 'change motion following', t: "Newton's laws", sub: 'they are',
          hijos: ['1st: inertia', '2nd: ' + F('<i>F</i> = <i>m</i>·<i>a</i>'), '3rd: action and reaction'] },
        { enlace: 'between masses acts the', t: 'Gravitational force', sub: 'we study',
          hijos: ['Law of universal gravitation', 'Gravitational field', 'Weight ' + F('<i>w</i> = <i>m</i>·<i>g</i>')] },
        { enlace: 'between charges acts the', t: 'Electric force', sub: 'we study',
          hijos: ['Electric charge (C)', 'Attraction and repulsion', "Coulomb's law"] },
    ]
};

TEMAS.U10_EN = {
    titulo: 'Energy',
    ramas: [
        { enlace: 'is transferred by', t: 'Work', sub: 'it is',
          hijos: [F('<i>W</i> = <i>F</i>·<i>d</i>·cos α'), 'Measured in joules (J)'] },
        { enlace: 'can be', t: 'Mechanical energy', sub: 'sum of',
          hijos: ['Kinetic ' + F('½<i>m</i>·<i>v</i><sup>2</sup>'), 'Potential ' + F('<i>m</i>·<i>g</i>·<i>h</i>'), 'Conservation principle'] },
        { enlace: 'is transformed fast or slowly', t: 'Power', sub: 'it is',
          hijos: [F('<i>P</i> = <i>W</i>/<i>t</i>'), 'Watt (W) and kWh', 'Domestic consumption'] },
        { enlace: 'comes from', t: 'Energy sources', sub: 'can be',
          hijos: ['Renewable', 'Non-renewable'] },
        { enlace: 'is transferred as', t: 'Heat', sub: 'is not the same as',
          hijos: ['Temperature', 'Celsius and Kelvin scales'] },
    ]
};

TEMAS.U2_EN = {
    titulo: 'Material Systems',
    ramas: [
        { enlace: 'are classified into', t: 'Material systems', sub: 'can be',
          hijos: ['Pure substances', 'Homogeneous mixtures', 'Heterogeneous mixtures'] },
        { enlace: 'homogeneous mixtures are', t: 'Solutions', sub: 'they have',
          hijos: ['Solute and solvent', 'Concentration in g/L', 'Percentage by mass and by volume'] },
        { enlace: 'dissolve up to a limit', t: 'Solubility', sub: 'studied with',
          hijos: ['Saturated solution', 'Solubility curves', 'Effect of temperature'] },
    ]
};

TEMAS.U3_EN = {
    titulo: 'The Atom and the Periodic Table',
    ramas: [
        { enlace: 'is described by an', t: 'Atomic model', sub: 'made of',
          hijos: ['Protons and neutrons (nucleus)', 'Electrons (shells)', 'Neutral atom'] },
        { enlace: 'is identified by', t: 'Numbers Z and A', sub: 'give',
          hijos: [F('<i>Z</i>') + ' = number of protons', F('<i>A</i>') + ' = protons + neutrons', 'Writing an atom with Z and A'] },
        { enlace: 'can form', t: 'Ions and isotopes', sub: 'they are',
          hijos: ['Cations and anions', 'Isotopes: different ' + F('<i>A</i>')] },
        { enlace: 'arranges its electrons in the', t: 'Electron configuration', sub: 'with',
          hijos: ['Levels and orbitals', 'Moeller diagram', 'Valence electrons'] },
        { enlace: 'is arranged in the', t: 'Periodic system', sub: 'it has',
          hijos: ['History: Mendeleev', 'Periods and groups', 'Metals, non-metals and metalloids'] },
    ]
};

TEMAS.U4_EN = {
    titulo: 'Inorganic nomenclature',
    ramas: [
        { enlace: 'follows the rules of', t: 'IUPAC nomenclature', sub: 'in two ways',
          hijos: ['With prefixes (mono, di, tri…)', 'With oxidation states (Roman numerals)', 'In English and in Spanish'] },
        { enlace: 'is based on', t: 'Oxidation states', sub: 'used with',
          hijos: ['Metals: positive', 'Non-metals: negative', 'Zero-sum rule', 'Swap and simplify'] },
        { enlace: 'names', t: 'Simple substances and ions', sub: 'such as',
          hijos: [F('O<sub>2</sub>') + ', ' + F('Fe'), 'Cations: ' + F('Fe<sup>3+</sup>'), 'Anions: ' + F('Cl<sup>−</sup>')] },
        { enlace: 'forms', t: 'Binary compounds', sub: 'they are',
          hijos: ['Oxides and peroxides', 'Hydrides', 'Hydrogen + non-metal', 'Binary salts'] },
        { enlace: 'and also', t: 'Hydroxides', sub: 'they are',
          hijos: ['Metal + ' + F('OH') + ' group', F('M(OH)<sub><i>n</i></sub>')] },
    ]
};

TEMAS.U5_EN = {
    titulo: 'Elements and Compounds',
    ramas: [
        { enlace: 'elements form', t: 'Chemical compounds', sub: 'because of their',
          hijos: ['Valence electrons', 'Molecules and crystals'] },
        { enlace: 'held together by', t: 'Chemical bonding', sub: 'can be',
          hijos: ['Ionic', 'Covalent', 'Metallic'] },
        { enlace: 'are weighed with', t: 'Atomic and molecular mass', sub: 'measured in',
          hijos: ['Atomic mass units (u)'] },
        { enlace: 'are counted with the', t: 'Mole', sub: 'relates',
          hijos: [F('<i>N</i><sub>A</sub> = 6.022·10<sup>23</sup>'), 'Molar mass (g/mol)', F('<i>n</i> = <i>m</i>/<i>M</i>')] },
        { enlace: 'as gases', t: 'Ideal gas law', sub: 'is',
          hijos: [F('<i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>'), 'Standard conditions (STP)'] },
    ]
};

TEMAS.U6_EN = {
    titulo: 'Chemical Reactions',
    ramas: [
        { enlace: 'turn', t: 'Reactants into products', sub: 'explained by',
          hijos: ['Parts of a reaction', 'Collision theory'] },
        { enlace: 'follow', t: "Lavoisier's law", sub: 'so we must',
          hijos: ['Conserve mass', 'Balance by trial and error'] },
        { enlace: 'allow', t: 'Stoichiometric calculations', sub: 'with',
          hijos: ['Moles', 'Masses', 'Volumes of gases'] },
        { enlace: 'happen at a', t: 'Reaction rate', sub: 'depends on',
          hijos: ['Temperature', 'Concentration', 'Contact surface', 'Catalysts'] },
    ]
};
