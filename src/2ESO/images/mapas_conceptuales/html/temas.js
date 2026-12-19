// Datos de los mapas conceptuales de 2.º ESO (formato: ver mapa.js).
// Claves U0…U9 = libro en español (Libro_2_ESO_ESP); U0_EN…U9_EN = libro en inglés (Libro_2_ESO_ENG).
// La unidad 4 (formulación, bilingüe) no lleva mapa.
// Fórmulas: variables en <i>, y la fórmula entera en <span class="m"> para que no se parta de línea.
const COLOR = '#1F8A52'; // verde del libro: \definecolor{ocre}{RGB}{31,138,82}
const TEMAS = {};
const F = s => `<span class="m">${s}</span>`;

// ===================================================================== ESPAÑOL
TEMAS.U0 = {
    titulo: 'Herramientas matemáticas',
    ramas: [
        { enlace: 'escribimos números con', t: 'Potencias de 10', sub: 'se trabaja',
          hijos: ['Qué es una potencia de 10', 'Pasar de decimal a potencia y al revés', 'Multiplicar: se suman los exponentes', 'Dividir: se restan los exponentes', 'Potencia de una potencia'] },
        { enlace: 'resolvemos', t: 'Ecuaciones', sub: 'para',
          hijos: ['Despejar una magnitud', 'Dos métodos para despejar', 'Incógnita debajo de la raya de fracción', 'Fórmulas de física y química'] },
        { enlace: 'representamos los datos en', t: 'Gráficas', sub: 'se estudian',
          hijos: ['Los ejes y sus unidades', 'Dibujar una gráfica a partir de una tabla', 'Análisis de gráficas de línea recta'] },
    ]
};

TEMAS.U1 = {
    titulo: 'La materia y su medida',
    ramas: [
        { enlace: 'estudia la', t: 'Materia', sub: 'tiene',
          hijos: ['Propiedades generales y características', 'Propiedades extensivas e intensivas', 'La física y la química'] },
        { enlace: 'se mide con el', t: 'Sistema Internacional', sub: 'usa',
          hijos: ['Magnitudes fundamentales y derivadas', 'Múltiplos y submúltiplos', 'Factores de conversión', 'Notación científica'] },
        { enlace: 'una propiedad característica es la', t: 'Densidad', sub: 'explica',
          hijos: [F('<i>d</i> = <i>m</i>/<i>V</i>'), 'La flotación'] },
        { enlace: 'se usan', t: 'Instrumentos de medida', sub: 'para medir',
          hijos: ['La masa (balanza)', 'El volumen (probeta, pipeta, bureta)'] },
        { enlace: 'otras son', t: 'Medidas indirectas', sub: 'como la',
          hijos: ['Medida de la densidad'] },
        { enlace: 'se trabaja en el', t: 'Laboratorio', sub: 'con',
          hijos: ['Material de laboratorio', 'Normas de seguridad', 'Pictogramas de peligro (SGA)'] },
    ]
};

TEMAS.U2 = {
    titulo: 'Los estados de la materia',
    ramas: [
        { enlace: 'se presenta en', t: 'Estados físicos', sub: 'son',
          hijos: ['Sólido', 'Líquido', 'Gas', 'Plasma'] },
        { enlace: 'se explican con la', t: 'Teoría cinética', sub: 'explica',
          hijos: ['Movimiento de las partículas', 'Fenómenos cotidianos'] },
        { enlace: 'los gases cumplen las', t: 'Leyes de los gases', sub: 'son',
          hijos: ['Boyle-Mariotte<br>' + F('<i>p</i>·<i>V</i> = cte'), 'Gay-Lussac<br>' + F('<i>p</i>/<i>T</i> = cte'), 'Charles<br>' + F('<i>V</i>/<i>T</i> = cte'), 'Escala Kelvin'] },
        { enlace: 'se transforma mediante', t: 'Cambios de estado', sub: 'se estudian',
          hijos: ['Curvas de calentamiento y enfriamiento', 'Calor latente', 'Evaporación y ebullición', 'Sublimación'] },
        { enlace: 'en la naturaleza', t: 'Estados del agua', sub: 'explican',
          hijos: ['El ciclo del agua', 'La meteorología'] },
    ]
};

TEMAS.U3 = {
    titulo: 'La diversidad de la materia',
    ramas: [
        { enlace: 'puede ser una', t: 'Sustancia pura', sub: 'tipos',
          hijos: ['Elementos', 'Compuestos'] },
        { enlace: 'o una', t: 'Mezcla', sub: 'puede ser',
          hijos: ['Homogénea: disoluciones', 'Heterogénea', 'Coloides y emulsiones'] },
        { enlace: 'en las disoluciones', t: 'Concentración', sub: 'se expresa en',
          hijos: [F('g/L'), 'Porcentaje en masa', 'Porcentaje en volumen'] },
        { enlace: 'está formada por', t: 'Átomos', sub: 'tienen',
          hijos: ['Protones, neutrones y electrones', 'Núcleo y corteza'] },
        { enlace: 'se unen y forman', t: 'Elementos, moléculas y cristales', sub: 'se representan con',
          hijos: ['Símbolos y fórmulas'] },
        { enlace: 'se ordenan en la', t: 'Tabla periódica', sub: 'tiene',
          hijos: ['Grupos y periodos', 'Metales y no metales', 'Grupos importantes'] },
    ]
};

TEMAS.U5 = {
    titulo: 'Los cambios de la materia',
    ramas: [
        { enlace: 'pueden ser', t: 'Cambios físicos', sub: 'como',
          hijos: ['Cambios de estado', 'Dilatación', 'No aparecen sustancias nuevas'] },
        { enlace: 'pueden ser', t: 'Cambios químicos', sub: 'en ellos',
          hijos: ['Aparecen sustancias nuevas', 'Pistas: gas, color, precipitado…'] },
        { enlace: 'en mezclas heterogéneas', t: 'Métodos de separación', sub: 'como',
          hijos: ['Tamizado', 'Filtración', 'Decantación', 'Separación magnética', 'Centrifugación'] },
        { enlace: 'en mezclas homogéneas', t: 'Métodos de separación', sub: 'como',
          hijos: ['Evaporación y cristalización', 'Destilación', 'Cromatografía'] },
        { enlace: 'se combinan en', t: 'Varias técnicas seguidas', sub: 'por ejemplo',
          hijos: ['Arena, sal y hierro', 'Plantas desalinizadoras'] },
    ]
};

TEMAS.U6 = {
    titulo: 'Cambios y reacciones químicas',
    ramas: [
        { enlace: 'la materia sufre', t: 'Cambios físicos y químicos', sub: 'se distinguen',
          hijos: ['Físicos: no aparecen sustancias nuevas', 'Químicos: aparecen sustancias nuevas', 'Pistas: gas, color, precipitado…'] },
        { enlace: 'transforman', t: 'Reactivos en productos', sub: 'se explica con',
          hijos: ['Choques entre partículas', 'Ruptura y formación de enlaces'] },
        { enlace: 'se representan con', t: 'Ecuaciones químicas', sub: 'cumplen',
          hijos: ['Conservación de la masa', 'Coeficientes estequiométricos', 'Ajuste paso a paso'] },
        { enlace: 'algunas son', t: 'Reacciones importantes', sub: 'como',
          hijos: ['Combustión', 'Oxidación', 'Fotosíntesis y respiración'] },
        { enlace: 'influyen en la', t: 'Tecnología y sociedad', sub: 'aportan',
          hijos: ['Nuevos materiales y medicamentos', 'Problemas ambientales'] },
        { enlace: 'ocurren con distinta', t: 'Velocidad de reacción', sub: 'depende de',
          hijos: ['Temperatura', 'Concentración', 'Tamaño de las partículas', 'Catalizadores'] },
    ]
};

TEMAS.U7 = {
    titulo: 'El movimiento',
    ramas: [
        { enlace: 'se describe con', t: 'Magnitudes del movimiento', sub: 'son',
          hijos: ['Sistema de referencia', 'Posición', 'Trayectoria', 'Distancia recorrida y desplazamiento'] },
        { enlace: 'mide su rapidez la', t: 'Velocidad', sub: 'puede ser',
          hijos: [F('<i>v</i> = Δ<i>x</i>/Δ<i>t</i>'), 'Media', 'Instantánea'] },
        { enlace: 'si es constante', t: 'MRU', sub: 'se estudia con',
          hijos: [F('<i>x</i> = <i>x</i><sub>0</sub> + <i>v</i>·<i>t</i>'), 'Gráficas posición-tiempo', 'Gráficas velocidad-tiempo'] },
        { enlace: 'si cambia, hay', t: 'Aceleración', sub: 'da lugar al',
          hijos: [F('<i>a</i> = Δ<i>v</i>/Δ<i>t</i>'), 'MRUA'] },
    ]
};

TEMAS.U8 = {
    titulo: 'Las fuerzas',
    ramas: [
        { enlace: 'son', t: 'Fuerzas', sub: 'características',
          hijos: ['Interacciones entre cuerpos', 'Se miden en newtons (N)', 'Tienen dirección y sentido'] },
        { enlace: 'cambian el movimiento según las', t: 'Leyes de Newton', sub: 'son',
          hijos: ['1.ª: inercia', '2.ª: ' + F('<i>F</i> = <i>m</i>·<i>a</i>'), '3.ª: acción y reacción'] },
        { enlace: 'una de ellas es el', t: 'Peso', sub: 'se calcula',
          hijos: [F('<i>P</i> = <i>m</i>·<i>g</i>'), 'Diferencia entre peso y masa'] },
        { enlace: 'se aplican en la', t: 'Seguridad vial', sub: 'con',
          hijos: ['Cinturón y airbag', 'Distancia de frenado'] },
        { enlace: 'también producen', t: 'Deformaciones', sub: 'los cuerpos son',
          hijos: ['Elásticos', 'Plásticos', 'Rígidos', 'Ley de Hooke'] },
    ]
};

TEMAS.U9 = {
    titulo: 'La energía',
    ramas: [
        { enlace: 'se mide en', t: 'Unidades de energía', sub: 'como',
          hijos: ['Julio (J)', 'Caloría y kWh'] },
        { enlace: 'se presenta en', t: 'Formas de energía', sub: 'como',
          hijos: ['Cinética y potencial', 'Térmica y química', 'Eléctrica y radiante', 'Sonora y nuclear'] },
        { enlace: 'tiene', t: 'Propiedades', sub: 'se',
          hijos: ['Transforma y transfiere', 'Conserva', 'Degrada', 'Calor: dilatación y cambios de estado'] },
        { enlace: 'se obtiene de', t: 'Fuentes de energía', sub: 'pueden ser',
          hijos: ['Renovables', 'No renovables', 'Energía primaria y final'] },
        { enlace: 'se transporta como', t: 'Electricidad', sub: 'se estudia',
          hijos: ['Magnitudes eléctricas', 'Ley de Ohm', 'Circuitos en serie y en paralelo'] },
        { enlace: 'su uso tiene', t: 'Impacto ambiental', sub: 'se reduce con',
          hijos: ['Efecto invernadero y lluvia ácida', 'Ahorro energético', 'Desarrollo sostenible'] },
    ]
};

// ===================================================================== ENGLISH
TEMAS.U0_EN = {
    titulo: 'Mathematical Tools',
    ramas: [
        { enlace: 'we write numbers with', t: 'Powers of 10', sub: 'we learn',
          hijos: ['What a power of 10 is', 'From decimal to power and back', 'Multiplying: add the exponents', 'Dividing: subtract the exponents', 'Power of a power'] },
        { enlace: 'we solve', t: 'Equations', sub: 'to',
          hijos: ['Isolate a quantity', 'Two methods to isolate', 'Unknown below the fraction bar', 'Physics and chemistry formulas'] },
        { enlace: 'we show data in', t: 'Graphs', sub: 'we learn',
          hijos: ['The axes and their units', 'Drawing a graph from a table', 'Analysing straight-line graphs'] },
    ]
};

TEMAS.U1_EN = {
    titulo: 'Matter and Measurement',
    ramas: [
        { enlace: 'studies', t: 'Matter', sub: 'it has',
          hijos: ['General and characteristic properties', 'Extensive and intensive properties', 'Physics and chemistry'] },
        { enlace: 'is measured with the', t: 'International System', sub: 'uses',
          hijos: ['Base and derived quantities', 'Multiples and submultiples', 'Conversion factors', 'Scientific notation'] },
        { enlace: 'a characteristic property is', t: 'Density', sub: 'explains',
          hijos: [F('<i>d</i> = <i>m</i>/<i>V</i>'), 'Floating'] },
        { enlace: 'we use', t: 'Measuring instruments', sub: 'to measure',
          hijos: ['Mass (balance)', 'Volume (cylinder, pipette, burette)'] },
        { enlace: 'others are', t: 'Indirect measurements', sub: 'such as',
          hijos: ['Measuring density'] },
        { enlace: 'we work in the', t: 'Laboratory', sub: 'with',
          hijos: ['Laboratory equipment', 'Safety rules', 'Hazard pictograms (GHS)'] },
    ]
};

TEMAS.U2_EN = {
    titulo: 'States of Matter',
    ramas: [
        { enlace: 'appears in', t: 'Physical states', sub: 'they are',
          hijos: ['Solid', 'Liquid', 'Gas', 'Plasma'] },
        { enlace: 'are explained by', t: 'Kinetic theory', sub: 'explains',
          hijos: ['Motion of particles', 'Everyday phenomena'] },
        { enlace: 'gases follow the', t: 'Gas laws', sub: 'they are',
          hijos: ['Boyle-Mariotte<br>' + F('<i>p</i>·<i>V</i> = const'), 'Gay-Lussac<br>' + F('<i>p</i>/<i>T</i> = const'), 'Charles<br>' + F('<i>V</i>/<i>T</i> = const'), 'Kelvin scale'] },
        { enlace: 'goes from one to another by', t: 'Changes of state', sub: 'we study',
          hijos: ['Heating and cooling curves', 'Latent heat', 'Evaporation and boiling', 'Sublimation'] },
        { enlace: 'in nature', t: 'States of water', sub: 'explain',
          hijos: ['The water cycle', 'Weather'] },
    ]
};

TEMAS.U3_EN = {
    titulo: 'Diversity of Matter',
    ramas: [
        { enlace: 'can be a', t: 'Pure substance', sub: 'types',
          hijos: ['Elements', 'Compounds'] },
        { enlace: 'or a', t: 'Mixture', sub: 'can be',
          hijos: ['Homogeneous: solutions', 'Heterogeneous', 'Colloids and emulsions'] },
        { enlace: 'in solutions', t: 'Concentration', sub: 'is given in',
          hijos: [F('g/L'), 'Percentage by mass', 'Percentage by volume'] },
        { enlace: 'is made of', t: 'Atoms', sub: 'they have',
          hijos: ['Protons, neutrons and electrons', 'Nucleus and shell'] },
        { enlace: 'join and form', t: 'Elements, molecules and crystals', sub: 'are written with',
          hijos: ['Symbols and formulas'] },
        { enlace: 'are arranged in the', t: 'Periodic table', sub: 'it has',
          hijos: ['Groups and periods', 'Metals and non-metals', 'Important groups'] },
    ]
};

TEMAS.U5_EN = {
    titulo: 'Change of Matter',
    ramas: [
        { enlace: 'can be', t: 'Physical changes', sub: 'such as',
          hijos: ['Changes of state', 'Expansion', 'No new substances appear'] },
        { enlace: 'can be', t: 'Chemical changes', sub: 'in them',
          hijos: ['New substances appear', 'Clues: gas, colour, precipitate…'] },
        { enlace: 'in heterogeneous mixtures', t: 'Separation methods', sub: 'such as',
          hijos: ['Sieving', 'Filtration', 'Decanting', 'Magnetic separation', 'Centrifugation'] },
        { enlace: 'in homogeneous mixtures', t: 'Separation methods', sub: 'such as',
          hijos: ['Evaporation and crystallisation', 'Distillation', 'Chromatography'] },
        { enlace: 'are combined in', t: 'Several steps', sub: 'for example',
          hijos: ['Sand, salt and iron', 'Desalination plants'] },
    ]
};

TEMAS.U6_EN = {
    titulo: 'Physical Changes and Chemical Reactions',
    ramas: [
        { enlace: 'matter undergoes', t: 'Physical and chemical changes', sub: 'how to tell them apart',
          hijos: ['Physical: no new substances appear', 'Chemical: new substances appear', 'Clues: gas, colour, precipitate…'] },
        { enlace: 'turn', t: 'Reactants into products', sub: 'explained by',
          hijos: ['Collisions between particles', 'Bonds break and form'] },
        { enlace: 'are written as', t: 'Chemical equations', sub: 'they follow',
          hijos: ['Conservation of mass', 'Stoichiometric coefficients', 'Balancing step by step'] },
        { enlace: 'some are', t: 'Important reactions', sub: 'such as',
          hijos: ['Combustion', 'Oxidation', 'Photosynthesis and respiration'] },
        { enlace: 'affect', t: 'Technology and society', sub: 'they bring',
          hijos: ['New materials and medicines', 'Environmental problems'] },
        { enlace: 'happen at different', t: 'Reaction rates', sub: 'depends on',
          hijos: ['Temperature', 'Concentration', 'Particle size', 'Catalysts'] },
    ]
};

TEMAS.U7_EN = {
    titulo: 'Motion',
    ramas: [
        { enlace: 'is described with', t: 'Quantities of motion', sub: 'they are',
          hijos: ['Frame of reference', 'Position', 'Path', 'Distance and displacement'] },
        { enlace: 'its speed is measured by', t: 'Velocity', sub: 'can be',
          hijos: [F('<i>v</i> = Δ<i>x</i>/Δ<i>t</i>'), 'Average', 'Instantaneous'] },
        { enlace: 'if constant', t: 'Uniform motion', sub: 'studied with',
          hijos: [F('<i>x</i> = <i>x</i><sub>0</sub> + <i>v</i>·<i>t</i>'), 'Position-time graphs', 'Velocity-time graphs'] },
        { enlace: 'if it changes, there is', t: 'Acceleration', sub: 'leads to',
          hijos: [F('<i>a</i> = Δ<i>v</i>/Δ<i>t</i>'), 'Uniformly accelerated motion'] },
    ]
};

TEMAS.U8_EN = {
    titulo: 'Forces',
    ramas: [
        { enlace: 'are', t: 'Forces', sub: 'features',
          hijos: ['Interactions between bodies', 'Measured in newtons (N)', 'Have direction and sense'] },
        { enlace: 'change motion following', t: "Newton's laws", sub: 'they are',
          hijos: ['1st: inertia', '2nd: ' + F('<i>F</i> = <i>m</i>·<i>a</i>'), '3rd: action and reaction'] },
        { enlace: 'one of them is', t: 'Weight', sub: 'is calculated',
          hijos: [F('<i>W</i> = <i>m</i>·<i>g</i>'), 'Weight is not mass'] },
        { enlace: 'are applied in', t: 'Road safety', sub: 'with',
          hijos: ['Seat belt and airbag', 'Braking distance'] },
        { enlace: 'also cause', t: 'Deformations', sub: 'bodies can be',
          hijos: ['Elastic', 'Plastic', 'Rigid', "Hooke's law"] },
    ]
};

TEMAS.U9_EN = {
    titulo: 'Energy',
    ramas: [
        { enlace: 'is measured in', t: 'Energy units', sub: 'such as',
          hijos: ['Joule (J)', 'Calorie and kWh'] },
        { enlace: 'appears in', t: 'Forms of energy', sub: 'such as',
          hijos: ['Kinetic and potential', 'Thermal and chemical', 'Electrical and radiant', 'Sound and nuclear'] },
        { enlace: 'has', t: 'Properties', sub: 'it is',
          hijos: ['Transformed and transferred', 'Conserved', 'Degraded', 'Heat: expansion and changes of state'] },
        { enlace: 'comes from', t: 'Energy sources', sub: 'can be',
          hijos: ['Renewable', 'Non-renewable', 'Primary and final energy'] },
        { enlace: 'is carried as', t: 'Electricity', sub: 'we study',
          hijos: ['Electrical quantities', "Ohm's law", 'Series and parallel circuits'] },
        { enlace: 'its use has an', t: 'Environmental impact', sub: 'reduced by',
          hijos: ['Greenhouse effect and acid rain', 'Saving energy', 'Sustainable development'] },
    ]
};

// ===================================================================== REPARTO DE 2.º Y 3.º ESO
// Unidad 3 nueva (antigua UD 3 §1-2 + antigua UD 5 §2) y Unidad 4 (antigua UD 3 §3-4).
// Las claves U3 y U5 (antiguas) se conservan, pero el libro ya no las usa.
TEMAS.Mezclas = {
    titulo: 'Mezclas y técnicas de separación',
    ramas: [
        { enlace: 'puede ser una', t: 'Sustancia pura', sub: 'tipos',
          hijos: ['Elementos', 'Compuestos'] },
        { enlace: 'o una', t: 'Mezcla', sub: 'puede ser',
          hijos: ['Homogénea: disoluciones', 'Heterogénea', 'Coloides y emulsiones'] },
        { enlace: 'en las disoluciones', t: 'Concentración', sub: 'se expresa en',
          hijos: [F('g/L'), 'Porcentaje en masa', 'Porcentaje en volumen'] },
        { enlace: 'en mezclas heterogéneas', t: 'Métodos de separación', sub: 'como',
          hijos: ['Tamizado', 'Filtración', 'Decantación', 'Separación magnética', 'Centrifugación'] },
        { enlace: 'en mezclas homogéneas', t: 'Métodos de separación', sub: 'como',
          hijos: ['Evaporación y cristalización', 'Destilación', 'Cromatografía'] },
        { enlace: 'se combinan en', t: 'Varias técnicas seguidas', sub: 'por ejemplo',
          hijos: ['Arena, sal y hierro', 'Plantas desalinizadoras'] },
    ]
};

TEMAS.Atomo = {
    titulo: 'El átomo y la tabla periódica',
    ramas: [
        { enlace: 'se explica con', t: 'Modelos atómicos', sub: 'de',
          hijos: ['Dalton', 'Thomson', 'Rutherford', 'Bohr'] },
        { enlace: 'la materia está formada por', t: 'Átomos', sub: 'tienen',
          hijos: ['Protones, neutrones y electrones', 'Núcleo y corteza', 'Número atómico y número másico', 'Isótopos'] },
        { enlace: 'se unen y forman', t: 'Elementos, moléculas y cristales', sub: 'se representan con',
          hijos: ['Símbolos y fórmulas'] },
        { enlace: 'se ordenan en la', t: 'Tabla periódica', sub: 'tiene',
          hijos: ['Grupos y periodos', 'Metales y no metales', 'Grupos importantes'] },
    ]
};

TEMAS.Mezclas_EN = {
    titulo: 'Mixtures and Separation Techniques',
    ramas: [
        { enlace: 'can be a', t: 'Pure substance', sub: 'types',
          hijos: ['Elements', 'Compounds'] },
        { enlace: 'or a', t: 'Mixture', sub: 'can be',
          hijos: ['Homogeneous: solutions', 'Heterogeneous', 'Colloids and emulsions'] },
        { enlace: 'in solutions', t: 'Concentration', sub: 'is given in',
          hijos: [F('g/L'), 'Percentage by mass', 'Percentage by volume'] },
        { enlace: 'in heterogeneous mixtures', t: 'Separation methods', sub: 'such as',
          hijos: ['Sieving', 'Filtration', 'Decanting', 'Magnetic separation', 'Centrifugation'] },
        { enlace: 'in homogeneous mixtures', t: 'Separation methods', sub: 'such as',
          hijos: ['Evaporation and crystallisation', 'Distillation', 'Chromatography'] },
        { enlace: 'are combined in', t: 'Several steps', sub: 'for example',
          hijos: ['Sand, salt and iron', 'Desalination plants'] },
    ]
};

TEMAS.Atomo_EN = {
    titulo: 'The Atom and the Periodic Table',
    ramas: [
        { enlace: 'is explained by', t: 'Atomic models', sub: 'by',
          hijos: ['Dalton', 'Thomson', 'Rutherford', 'Bohr'] },
        { enlace: 'matter is made of', t: 'Atoms', sub: 'they have',
          hijos: ['Protons, neutrons and electrons', 'Nucleus and shell', 'Atomic number and mass number', 'Isotopes'] },
        { enlace: 'join and form', t: 'Elements, molecules and crystals', sub: 'are written with',
          hijos: ['Symbols and formulas'] },
        { enlace: 'are arranged in the', t: 'Periodic table', sub: 'it has',
          hijos: ['Groups and periods', 'Metals and non-metals', 'Important groups'] },
    ]
};
