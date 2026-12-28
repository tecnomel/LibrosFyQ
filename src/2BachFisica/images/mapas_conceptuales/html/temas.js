// Datos de los mapas conceptuales de 2.º Bachillerato Física (formato: ver mapa.js).
// Fórmulas: variables en <i>, y la fórmula entera en <span class="m"> para que no se parta de línea.
const COLOR = '#5E35B1'; // morado del libro: \definecolor{ocre}{RGB}{94,53,177}
const TEMAS = {};
const F = s => `<span class="m">${s}</span>`;

TEMAS.UD1 = {
    titulo: 'Movimiento armónico simple',
    ramas: [
        { enlace: 'es un movimiento', t: 'Periódico y oscilatorio', sub: 'se describe con',
          hijos: ['Amplitud y elongación', 'Período y frecuencia', 'Pulsación ω y fase inicial'] },
        { enlace: 'su cinemática', t: 'Ecuaciones del MAS', sub: 'son',
          hijos: [F('<i>x</i> = <i>A</i> sen(ω<i>t</i> + φ<sub>0</sub>)'), 'Velocidad', F('<i>a</i> = −ω<sup>2</sup><i>x</i>'), 'Gráficas'] },
        { enlace: 'su dinámica', t: 'Fuerza recuperadora', sub: 'cumple',
          hijos: ['Ley de Hooke ' + F('<i>F</i> = −<i>k</i>·<i>x</i>'), F('<i>k</i> = <i>m</i>·ω<sup>2</sup>'), 'Masa unida a un muelle'] },
        { enlace: 'un ejemplo es el', t: 'Péndulo simple', sub: 'para ángulos pequeños',
          hijos: [F('<i>T</i> = 2π√(<i>L</i>/<i>g</i>)'), 'Medida de ' + F('<i>g</i>')] },
        { enlace: 'conserva su', t: 'Energía mecánica', sub: 'suma de',
          hijos: ['Cinética', 'Potencial elástica', F('<i>E</i> = ½<i>k</i>·<i>A</i><sup>2</sup>')] },
    ]
};

TEMAS.UD2 = {
    titulo: 'Movimiento ondulatorio',
    ramas: [
        { enlace: 'propaga energía sin materia', t: 'Ondas', sub: 'se clasifican en',
          hijos: ['Mecánicas y electromagnéticas', 'Longitudinales y transversales', 'Velocidad de propagación'] },
        { enlace: 'se describen con la', t: 'Onda armónica', sub: 'con',
          hijos: ['λ, <i>T</i>, <i>f</i>, <i>k</i> y ω', F('<i>y</i> = <i>A</i> sen(ω<i>t</i> − <i>kx</i>)'), 'Doble periodicidad', 'Onda electro&shy;magnética'] },
        { enlace: 'transporta', t: 'Energía e intensidad', sub: 'con',
          hijos: ['Amortiguación', 'El sonido y sus cualidades', 'Nivel de intensidad (dB)'] },
        { enlace: 'se superponen en', t: 'Interferencias', sub: 'dan lugar a',
          hijos: ['Ondas estacionarias', 'Armónicos', 'Tubos sonoros'] },
        { enlace: 'presentan', t: 'Fenómenos ondulatorios', sub: 'son',
          hijos: ['Principio de Huygens', 'Difracción', 'Reflexión y refracción', 'Polarización'] },
        { enlace: 'si la fuente se mueve', t: 'Efecto Doppler', sub: 'cambia la',
          hijos: ['Frecuencia percibida'] },
    ]
};

TEMAS.UD3 = {
    titulo: 'Óptica geométrica',
    ramas: [
        { enlace: 'estudia la', t: 'Naturaleza de la luz', sub: 'se propaga',
          hijos: ['En línea recta', 'A velocidad ' + F('<i>c</i>'), 'Índice de refracción ' + F('<i>n</i> = <i>c</i>/<i>v</i>')] },
        { enlace: 'al cambiar de medio', t: 'Reflexión y refracción', sub: 'se estudian',
          hijos: ['Ley de Snell', 'Ángulo límite y reflexión total', 'Lámina y prisma', 'Dispersión'] },
        { enlace: 'forma imágenes con el', t: 'Dioptrio', sub: 'puede ser',
          hijos: ['Esférico', 'Plano', 'Convenio de signos'] },
        { enlace: 'también con', t: 'Espejos', sub: 'pueden ser',
          hijos: ['Planos', 'Cóncavos y convexos'] },
        { enlace: 'y con', t: 'Lentes delgadas', sub: 'con',
          hijos: ['Convergentes y divergentes', 'Potencia (dioptrías)', 'Trazado de rayos', 'Sistemas de lentes'] },
        { enlace: 'se aplica en', t: 'El ojo e instrumentos', sub: 'como',
          hijos: ['Defectos de la visión', 'La lupa y el microscopio', 'Anteojos y telescopios'] },
    ]
};

TEMAS.UD4 = {
    titulo: 'Interacción gravitatoria',
    ramas: [
        { enlace: 'parte de los', t: 'Modelos del universo', sub: 'y de las',
          hijos: ['Leyes de Kepler', 'Momento angular'] },
        { enlace: 'se resume en la', t: 'Gravitación universal', sub: 'es',
          hijos: [F('<i>F</i> = <i>G</i>·<i>M</i>·<i>m</i>/<i>r</i><sup>2</sup>'), '3.ª ley de Kepler deducida'] },
        { enlace: 'se describe con el', t: 'Campo gravitatorio', sub: 'con',
          hijos: [F('<i>g</i> = <i>G</i>·<i>M</i>/<i>r</i><sup>2</sup>'), 'Líneas de campo', 'Campo terrestre', 'Teorema de Gauss'] },
        { enlace: 'es conservativa: tiene', t: 'Energía potencial y potencial', sub: 'son',
          hijos: [F('<i>E</i><sub>p</sub> = −<i>G</i>·<i>M</i>·<i>m</i>/<i>r</i>'), F('<i>V</i> = −<i>G</i>·<i>M</i>/<i>r</i>')] },
        { enlace: 'explica el', t: 'Movimiento de satélites', sub: 'con',
          hijos: ['Velocidad orbital y período', 'Energía en órbita', 'Velocidad de escape'] },
        { enlace: 'gobierna el cosmos:', t: 'Astrofísica y cosmología', sub: 'estudia',
          hijos: ['Vida de las estrellas', 'Agujeros negros y materia oscura', 'Expansión del universo'] },
    ]
};

TEMAS.UD5 = {
    titulo: 'Campo eléctrico',
    ramas: [
        { enlace: 'lo crea la', t: 'Carga eléctrica', sub: 'se estudia',
          hijos: ['Conservación y cuantización', 'Formas de electrización'] },
        { enlace: 'entre cargas actúa la', t: 'Ley de Coulomb', sub: 'es',
          hijos: [F('<i>F</i> = <i>K</i>·<i>q</i>·<i>q</i>′/<i>r</i><sup>2</sup>'), 'Principio de superposición'] },
        { enlace: 'se describe con el', t: 'Campo eléctrico', sub: 'con',
          hijos: [F('<i>E</i> = <i>F</i>/<i>q</i>'), 'Líneas de campo', 'Movimiento de cargas'] },
        { enlace: 'es conservativo: tiene', t: 'Energía potencial y potencial', sub: 'con',
          hijos: [F('<i>V</i> = <i>K</i>·<i>q</i>/<i>r</i>'), 'Relación campo-potencial', 'Placas paralelas'] },
        { enlace: 'se calcula con el', t: 'Teorema de Gauss', sub: 'usa el',
          hijos: ['Flujo eléctrico', 'Esferas, hilos y planos', 'Potencial de una esfera', 'Esferas conductoras unidas'] },
    ]
};

TEMAS.UD6 = {
    titulo: 'Campo magnético e inducción',
    ramas: [
        { enlace: 'lo crean', t: 'Imanes y corrientes', sub: 'se describe con',
          hijos: ['Líneas de campo', 'Experiencia de Oersted'] },
        { enlace: 'sobre cargas actúa la', t: 'Fuerza de Lorentz', sub: 'produce',
          hijos: [F('<i>F</i> = <i>q</i> <b>v</b> × <b>B</b>'), 'Movimiento circular de cargas', 'Ciclotrón y espectrómetro de masas', 'Selector de velocidades'] },
        { enlace: 'sobre corrientes actúa la', t: 'Ley de Laplace', sub: 'explica',
          hijos: [F('<i>F</i> = <i>I</i> <b>L</b> × <b>B</b>'), 'El motor eléctrico', 'Fuerzas entre corrientes'] },
        { enlace: 'se calcula con', t: 'Campos de corrientes', sub: 'con',
          hijos: ['Ley de Biot y Savart', 'Corriente rectilínea y espira', 'Ley de Ampère: solenoide y toroide'] },
        { enlace: 'si cambia el flujo hay', t: 'Inducción', sub: 'se estudia',
          hijos: ['Flujo magnético', 'Faraday y Henry', 'Ley de Faraday-Lenz', 'Autoinducción'] },
        { enlace: 'se aplica en', t: 'Generadores', sub: 'como',
          hijos: ['El alternador', 'El transformador'] },
    ]
};

TEMAS.UD7 = {
    titulo: 'Física cuántica',
    ramas: [
        { enlace: 'nace de la', t: 'Crisis de la física clásica', sub: 'con',
          hijos: ['Ondas electromagnéticas', 'Radiación del cuerpo negro'] },
        { enlace: 'la resuelve la', t: 'Hipótesis de Planck', sub: 'es',
          hijos: [F('<i>E</i> = <i>h</i>·<i>f</i>'), 'Cuantización de la energía'] },
        { enlace: 'la luz son fotones en el', t: 'Efecto fotoeléctrico', sub: 'y en el',
          hijos: [F('<i>h f</i> = <i>W</i><sub>0</sub> + <i>E</i><sub>c</sub>'), 'Efecto Compton'] },
        { enlace: 'la materia es onda según', t: 'De Broglie', sub: 'con',
          hijos: [F('λ = <i>h</i>/<i>p</i>'), 'La doble rendija', 'Átomo de Bohr y espectros'] },
        { enlace: 'limita la medida el', t: 'Principio de incertidumbre', sub: 'de',
          hijos: ['Heisenberg'] },
        { enlace: 'cambia el espacio-tiempo la', t: 'Relatividad especial', sub: 'con',
          hijos: ['Postulados de Einstein', 'Dilatación del tiempo', 'Contracción de la longitud', F('<i>E</i> = γ·<i>m</i><sub>0</sub>·<i>c</i><sup>2</sup>')] },
    ]
};

TEMAS.UD8 = {
    titulo: 'Física nuclear',
    ramas: [
        { enlace: 'estudia el', t: 'Núcleo atómico', sub: 'unido por',
          hijos: ['Nucleones e isótopos', 'Fuerza nuclear fuerte'] },
        { enlace: 'su estabilidad depende de la', t: 'Energía de enlace', sub: 'se calcula con',
          hijos: [F('<i>E</i> = <i>m</i>·<i>c</i><sup>2</sup>'), 'Defecto de masa', 'Energía por nucleón'] },
        { enlace: 'los inestables sufren', t: 'Radiactividad', sub: 'se estudian',
          hijos: ['Radiación α, β y γ', 'Leyes de los desplazamientos', 'Ley de desintegración', 'Período de semi­desintegración'] },
        { enlace: 'se transforman en', t: 'Reacciones nucleares', sub: 'son',
          hijos: ['Fisión', 'Fusión'] },
        { enlace: 'tiene', t: 'Aplicaciones', sub: 'como',
          hijos: ['Radiactividad artificial', 'Medicina y datación', 'Energía nuclear'] },
        { enlace: 'más allá del núcleo está el', t: 'Modelo estándar', sub: 'con',
          hijos: ['Quarks y leptones', 'Bosones e interacciones', 'Aceleradores de partículas'] },
    ]
};
