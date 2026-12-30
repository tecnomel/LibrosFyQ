# Sincronización LibrosFyQ → WebFyQ

Todos los cambios de los libros, por curso y unidad, para que el proyecto **WebFyQ** los pase a la web.

- Este proyecto: `…/PyCharm/Latex/LibrosFyQ`. La web: `…/WebStorm/WebFyQ`.
- Documento gemelo (cambios de la web que hay que pasar a los libros): `WebFyQ/sincronizacion_librosfyq.md`.
- Último commit de LibrosFyQ recogido aquí: **`5557dcc` (25/12/2026)**.

## Reglas (valen para los dos proyectos)

1. **Preguntar siempre a Cristóbal si se continúa antes de empezar cada curso (tema) y antes de empezar cada unidad.** Decir qué se va a cambiar y esperar la respuesta. No encadenar unidades.
2. Al empezar una sesión, leer los dos documentos y buscar cambios sin anotar: `git log --oneline 5557dcc..HEAD -- src` (con el último commit recogido) y `git status`.
3. **Cada cambio de contenido en un libro se anota aquí** en la misma sesión, con código nuevo y estado `pendiente`. Los cambios de la web se anotan en el documento gemelo.
4. Quien aplica un cambio lo marca en la tabla donde está anotado (`hecho`, fecha y commit) y añade una línea al registro de los dos documentos.
5. Un cambio que viene del otro proyecto **no se vuelve a anotar** como nuevo: así no da vueltas entre los dos.
6. Si el libro y la web dicen cosas distintas y no está claro cuál vale, preguntar.
7. En 2.º y 3.º ESO, cada cambio va en los dos idiomas (español e inglés).
8. Solo se anota contenido (teoría, ejercicios, soluciones, figuras, orden). Lo que es solo de LaTeX o solo de la interfaz de la web no se pasa.
9. **Al terminar cada tema (unidad) se hace siempre commit y push**, con las comprobaciones del proyecto pasadas y los dos documentos al día. Un commit por tema.

Estados: `pendiente` · `en curso` · `hecho` · `no procede` (con el motivo).

## Resumen

| Curso | Libro | Web | Qué falta en la web |
|---|---|---|---|
| 2.º ESO | UD 0-9, reordenado el 19-20/12/2026 | UD 0-9 como el libro (25/12/2026) | Nada |
| 3.º ESO | UD 0-10, reordenado el 20/12/2026 | UD 0-10 como el libro en la copia «3.º ESO NUEVO», solo para profesorado (30/12/2026); el curso actual sigue con el orden anterior | Nada en la copia; falta que sustituya al curso actual, cuando lo diga Cristóbal |
| 4.º ESO | UD 1-13 | UD 1-13 y Anexos I y III (26/12/2026) | Nada |
| 1.º Bach FyQ | UD 1-13 | UD 1-13, con sus prácticas y situaciones de aprendizaje, y Anexos I y III (27/12/2026) | Nada |
| 2.º Bach Química | UD 0-10 | ud0-ud10 | Nada |
| 2.º Bach Física | UD 1-8 (ampliadas el 28/12/2026) | ud1-ud8 | Ampliación y mapas pasados a la web (2F-03 a 2F-11) |
| Formulación | Apuntes | Inorgánica y orgánica | Nada de contenido nuevo |

La comparación se ha hecho por apartados e historial de los dos proyectos, no ejercicio a ejercicio. Antes de cambiar una unidad hay que comparar su `.tex` con la carpeta de la web.

---

## 2.º ESO (`src/2ESO/`)

Principales: `Libro_2_ESO_ESP.tex` y `Libro_2_ESO_ENG.tex`.

### Equivalencia de unidades

| UD del libro | Archivos (ES / EN) | De dónde sale en la web |
|---|---|---|
| 0 Herramientas matemáticas | `Unidad_0_Herramientas_Matematicas` / `Unit_0_Math_Tools` | `ud0` |
| 1 La materia y su medida | `Unidad_1_Materia_Medida` / `Unit_1_Matter_Measurement` | `ud1` |
| 2 Los estados de la materia | `Unidad_2_Estados_Materia` / `Unit_2_State_of_Matter` | `ud2` |
| 3 La diversidad de la materia | `Unidad_3_Mezclas_Separacion` / `Unit_3_Mixtures_Separation` | `ud3` (incluye la separación, antes en `ud5`) |
| 4 El átomo y la tabla periódica | `Unidad_3_Diversidad_Materia` / `Unit_3_Diversity_of_Matter` | `atomo` (antes en `ud3`) |
| 5 Formulación con prefijos | `Unidad_4_nomenclatura_ES_EN` / `Unit_4_nomenclature_EN_ES` | `ud4` |
| 6 Los cambios de la materia: las reacciones químicas | `Unidad_6_Reacciones_Quimicas` / `Unit_6_Chemical_Reactions` | `ud6` (incluye los cambios físicos y químicos, antes en `ud5`) |
| 7 El movimiento | `Unidad_7_Movimiento` / `Unit_7_Motion` | `ud7` |
| 8 Las fuerzas | `Unidad_8_Fuerzas` / `Unit_8_Forces` | `ud8` |
| 9 La energía | `Unidad_9_Energia` / `Unit_9_Energy` | `ud9` |

**Ojo:** los archivos de las UD 3, 4 y 5 no llevan el número de su unidad. `Unidad_5_Cambios_Materia` y `Unit_5_Change_of_Matter` ya no se incluyen en el libro.

### Cambios

| Código | Unidad | Cambio | Estado en la web |
|---|---|---|---|
| 2E-00 | Curso | Nuevo reparto de las unidades 3-6 (tabla anterior). Preguntar antes cómo hacerlo sin perder el progreso de los alumnos: los ids de las unidades y de los ejercicios se usan en progreso, tareas y corrección | hecho (24/12/2026, `0a740d1`) |
| 2E-01 | UD 0 | Fuera «Análisis de gráficas de línea recta» (pendiente): pasa a la UD 0 de 3.º. Sus ejercicios de gráficas ya no piden la pendiente | hecho (24/12/2026, `15907d3`) |
| 2E-02 | UD 0 | Apartado nuevo 4 «Uso de la calculadora científica»: teclas, fracciones y paréntesis, potencias de 10, fotos de calculadoras y 3 ejercicios | hecho (24/12/2026, `15907d3`) |
| 2E-03 | UD 0 | Despejar: explicación y figura nueva `hidden_numerator` (lo que no tiene raya de fracción está en el numerador) | hecho (24/12/2026, `15907d3`) |
| 2E-04 | UD 0 | Fórmulas y ejercicios sin F = m·a, escala Kelvin, leyes de los gases ni aceleración; en su lugar, concentración, porcentaje en masa y MRU | hecho (24/12/2026, `15907d3`) |
| 2E-05 | UD 1 | Apartados nuevos «El método científico» y «Ciencia y pseudociencia», con figura `scientific_method` y ejercicios | hecho (24/12/2026, `ad74488`) |
| 2E-06 | UD 1 | La tabla de calculadoras y el error típico de EXP pasan a la UD 0; aquí queda una referencia | hecho (24/12/2026, `ad74488`) |
| 2E-07 | UD 2 | Leyes de los gases solo cualitativas (Boyle-Mariotte, Gay-Lussac y Charles), indicando qué magnitud es constante, con figuras `cualitativa_*`; apartado sobre la presión de un gas | hecho (24/12/2026, `05b391d`) |
| 2E-08 | UD 2 | Fuera la escala Kelvin, los cálculos con las leyes, sus ejercicios y el anexo de despejar | hecho (24/12/2026, `05b391d`) |
| 2E-09 | UD 3 | Mezclas, disoluciones y técnicas de separación juntas. En el tronco común, g/L y % en masa con fórmula directa | hecho (24/12/2026, `3591a01`) |
| 2E-10 | UD 3 | A «Ampliación»: porcentaje en volumen, solubilidad y calcular la cantidad de soluto | hecho (24/12/2026, `3591a01`) |
| 2E-11 | UD 3 y 6 | Figuras de separación y de cambios físicos y químicos rehechas, con fotos reales (`FigurasSVG/Unit_5_Change_of_Matter/`; autores en `fuentes/fotos/CREDITOS.md`, hay que citarlos) | hecho (24/12/2026: UD 3, `3591a01`; UD 6, `190ec08`) |
| 2E-12 | UD 4 | Unidad propia para el átomo y la tabla periódica. Apartado nuevo «Los iones», con tabla y 3 ejercicios | hecho (24/12/2026, `49406f7`) |
| 2E-13 | UD 5 | Apartados nuevos «Metales y no metales» y «Sustancias simples e iones»; regla del orden de lectura; tarjeta hidrógeno → hidruro, oxígeno → óxido; dos tipos de sales binarias | hecho (24/12/2026, `be70ac8`) |
| 2E-14 | UD 5 | Hidróxidos a «Ampliación» | hecho (24/12/2026, `be70ac8`) |
| 2E-15 | UD 6 | Empieza con «Cambios físicos y cambios químicos» (antes en la unidad 5) | hecho (24/12/2026, `190ec08`) |
| 2E-16 | UD 6 | Ajuste solo de ecuaciones sencillas por tanteo; el del aluminio y las cinco más difíciles, a «Ampliación» | hecho (24/12/2026, `190ec08`) |
| 2E-17 | UD 7 | Fuera las gráficas velocidad-tiempo. Aceleración y MRUA, solo la idea y en «Ampliación», sin ecuaciones de posición | hecho (24/12/2026, `7f2015a`) |
| 2E-18 | UD 8 | Segunda ley cualitativa, sin cálculos con F = m·a | hecho (24/12/2026, `08159b5`) |
| 2E-19 | UD 8 | Ley de Hooke con tabla y gráfica (figura `spring_graph`); la constante elástica, a «Ampliación» | hecho (24/12/2026, `08159b5`) |
| 2E-20 | UD 8 | Apartado nuevo «Los imanes y la brújula» | hecho (24/12/2026, `08159b5`) |
| 2E-21 | UD 9 | Fuera las magnitudes eléctricas, la ley de Ohm y los circuitos (pasan a la UD 9 de 3.º) | hecho (25/12/2026, `e02dea1`) |
| 2E-22 | UD 9 | Fuera «Efectos del calor sobre la materia» (calor específico y dilatación), sus ejercicios y su línea del resumen. Comentado en el libro, no borrado | hecho (25/12/2026, `e02dea1`) |
| 2E-23 | Todas | Vocabulario: en el libro en español las definiciones están en el texto, sin sección; en el inglés queda un glosario inglés-español | hecho (25/12/2026, `e02dea1`, `6f4d286`) |
| 2E-24 | Todas | Mapa conceptual al inicio de cada unidad (`images/mapas_conceptuales/`). La web ya tiene los suyos: ajustar solo el contenido que ha cambiado | hecho (25/12/2026, `e02dea1`) |

Solo del libro, no se pasa: letra a 12 pt, color de los títulos de las figuras y ajustes de anchura.

---

## 3.º ESO (`src/3ESO/`)

Principales: `Libro_3_ESO_ES.tex` y `Libro_3_ESO_ENG.tex`. Aquí cada archivo sí lleva el número de su unidad.

### Equivalencia de unidades

| UD del libro | Archivos (ES / EN) | De dónde sale en la web (carpeta, número que se ve) |
|---|---|---|
| 0 Herramientas matemáticas | `Unidad_0_Herramientas_Matematicas` / `Unit_0_Math_Tools_Libro` | **No existe** |
| 1 Método científico y medida | `Unidad_1_Metodo_cientifico` / `Unit_1_Scientific_Method_Libro` | `ud1` (1) |
| 2 Leyes de los gases y disoluciones | `Unidad_2_Sistemas_materiales` / `Unit_2_Material_Systems_Libro` | `ud5` (5) |
| 3 El átomo y el sistema periódico | `Unidad_3_Tabla_periodica_atomo` / `Unit_3_PT_Atom_Libro` | `ud6` (6) |
| 4 Formulación inorgánica | `Unidad_4_Formulacion_ES_EN` / `Unit_4_Nomenclature_EN_ES` | `formulacion` (7) |
| 5 Compuestos, mol y gases ideales | `Unidad_5_Elementos_compuestos` / `Unit_5_*_Libro` | `ud7` (8) |
| 6 Las reacciones químicas | `Unidad_6_Reacciones_quimicas` / `Unit_6_*_Libro` | `ud8` (9) |
| 7 Cinemática | `Unidad_7_Cinematica` / `Unit_7_Kinematics_Libro` | `ud2` (2) |
| 8 Fuerzas y leyes de Newton | `Unidad_8_Dinamica_fuerzas` / `Unit_8_Dynamic_Forces_Libro` | `ud3` (3) |
| 9 Electricidad y magnetismo | `Unidad_9_Electricidad_Magnetismo` / `Unit_9_Electricity_Magnetism_Libro` | **No existe**; aprovecha la fuerza eléctrica de `ud3` y los circuitos de `ud9` de 2.º |
| 10 La energía y su uso | `Unidad_10_Energia` / `Unit_10_Energy_Libro` | `ud4` (4) |

**Ojo:** en la web el número que se ve sale de `numero` en `index.jsx`. Se puede cambiar el orden sin renombrar las carpetas ni los ids, como ya se hizo con `formulacion`.

### Cambios

| Código | Unidad | Cambio | Estado en la web |
|---|---|---|---|
| 3E-00 | Curso | Orden y números nuevos: UD 1, química (2-6) y física (7-10) | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `bacba90`) |
| 3E-01 | UD 0 | Unidad nueva: potencias, despejar, tablas y gráficas (con la pendiente de la recta) y ecuaciones de segundo grado | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `bacba90`) |
| 3E-02 | UD 1 | Apartado nuevo «La seguridad en el laboratorio y en la red»: normas, pictogramas SGA, etiquetas, seguridad en la red y 3 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `6cced96`) |
| 3E-03 | UD 1 | El despeje de fórmulas se explica en la UD 0, no aquí | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `6cced96`) |
| 3E-04 | UD 2 | «Repaso: leyes de los gases» (Boyle-Mariotte, Gay-Lussac y Charles): enunciado, fórmula, magnitud constante, proporcionalidad y tabla resumen. Sin ejemplos, ejercicios ni ley general | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `959ccdb`) |
| 3E-05 | UD 2 | Apartado nuevo «Dilución de una disolución» (C₁·V₁ = C₂·V₂) y 2 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `959ccdb`) |
| 3E-06 | UD 2 | Sin las definiciones de materia, átomo, molécula y estado de agregación, ni repaso de las técnicas de separación | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `959ccdb`) |
| 3E-07 | UD 3 | Apartado nuevo «La evolución de los modelos atómicos» (Dalton, Thomson, Rutherford y Bohr) y un ejercicio | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `f6e3c6c`) |
| 3E-08 | UD 3 | Apartado nuevo «Electrones de valencia, grupo e iones»: tabla, ejemplo y 2 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `f6e3c6c`) |
| 3E-09 | UD 4 | Unidad rehecha a partir de la de 2.º: estados de oxidación, suma cero, cationes y aniones, peróxidos, hidróxidos, errores frecuentes y repaso final. La web se hizo con `inorganica_apuntes_3_ESO_claude_Libro.tex`, que ya no se incluye | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `a7b73ad`) |
| 3E-10 | UD 5 | Apartado nuevo «Propiedades y aplicaciones de algunos compuestos», con tabla y 2 ejercicios. Los gases ideales remiten a la UD 2 | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `107bfe7`) |
| 3E-11 | UD 6 | Repaso de los cambios físicos y químicos, con un ejercicio | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `ba5f132`) |
| 3E-12 | UD 6 | Apartado nuevo «Ley de las proporciones definidas», con ejemplo y 2 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `ba5f132`) |
| 3E-13 | UD 6 | Apartado nuevo «Química, medio ambiente y sociedad»: efecto invernadero, lluvia ácida, capa de ozono y 2 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `ba5f132`) |
| 3E-14 | UD 7 | La ecuación de la posición del MRUA y sus 7 ejercicios, a «Ampliación» | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `163fb87`) |
| 3E-15 | UD 7 | Signo de la aceleración (figura y ejercicio) y apartado nuevo «Distancia recorrida: el área bajo la gráfica velocidad-tiempo», con 3 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `163fb87`) |
| 3E-16 | UD 8 | Las tres formas de F = m·a; apartados nuevos «La fuerza de rozamiento» (2 ejercicios) y «Las leyes de Newton y la seguridad vial» (3 ejercicios) | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `31173fc`) |
| 3E-17 | UD 8 | La fuerza eléctrica sale de esta unidad y pasa a la UD 9 | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `b31d80b`) |
| 3E-18 | UD 9 | Unidad nueva: electrización, fuerza eléctrica cualitativa, magnetismo (Oersted y electroimán), circuitos y ley de Ohm, y obtención de la energía eléctrica. Ley de Coulomb en «Ampliación» | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `b31d80b`) |
| 3E-19 | UD 10 | Conservación de la energía cualitativa, con 3 ejercicios. Trabajo, energías con fórmulas, energía mecánica y potencia, a «Ampliación» | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |
| 3E-20 | UD 10 | Consumo doméstico: E = P·t en kWh y coste, con 3 ejercicios | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |
| 3E-21 | UD 10 | Impacto ambiental de las fuentes, eólica en Castilla-La Mancha, equilibrio térmico, dilatación, y conductores y aislantes | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |
| 3E-22 | Casi todas | Sección «Recuerda de 2.º ESO» / «Remember from 2nd ESO» al inicio, en una caja, sin número. La tienen las UD 1-3, 5-8 y 10 | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |
| 3E-23 | Todas | Vocabulario: definiciones en el texto y, en inglés, glosario inglés-español | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |
| 3E-24 | Todas | Mapas conceptuales (`Images/mapas_conceptuales/`): ajustar los de la web al contenido nuevo | hecho en la copia «3.º ESO NUEVO» (30/12/2026, `83caf42`) |

---

## 4.º ESO (`src/4ESO/`)

Solo en español. En la web está la UD 1; las demás se hacen desde la versión actual del libro. Leer antes `src/4ESO/CLAUDE.md`.

Cambios del libro ya incluidos en los `.tex`: «Recuerda de 3.º ESO» en las UD 1-12 (19/12/2026, en una caja desde el 20/12) y currículo comentado en cada apartado (18/12/2026).

| Código | Unidad nueva en la web | Archivo | Estado en la web |
|---|---|---|---|
| 4E-01 | 1 El trabajo científico | `UD1_Trabajo_cientifico.tex` | hecho (25/12/2026, `84337b0`) |
| 4E-02 | 2 El átomo y la Tabla Periódica | `UD_2_el_atomo_tp.tex` | hecho (26/12/2026, `b2831c3`) |
| 4E-03 | 3 Enlace químico | `UD3_enlace_quimico.tex` | hecho (26/12/2026, `397a7b7`) |
| 4E-04 | 4 La química del carbono | `UD4_organica.tex` | hecho (26/12/2026, `243b3af`) |
| 4E-05 | 5 La materia y los sistemas materiales | `UD5_Sistema_materiales.tex` | hecho (26/12/2026, `41204ad`) |
| 4E-06 | 6 Las reacciones químicas | `UD6_reacciones_quimicas.tex` | hecho (26/12/2026, `f082ae9`) |
| 4E-07 | 7 Los movimientos rectilíneos | `UD7_movimientos_rectilineos.tex` | hecho (26/12/2026, `98b45f8`) |
| 4E-08 | 8 Las fuerzas y los cambios de movimiento | `UD8_fuerzas.tex` | hecho (26/12/2026, `1703262`) |
| 4E-09 | 9 El movimiento circular. La gravedad y otras fuerzas | `UD9_movimiento_circular.tex` | hecho (26/12/2026, `6eb2181`) |
| 4E-10 | 10 Fuerzas en los fluidos | `UD10_fluidos.tex` | hecho (26/12/2026, `66884f5`) |
| 4E-11 | 11 Trabajo y energía mecánica | `UD11_energia.tex` | hecho (26/12/2026, `a968648`) |
| 4E-12 | 12 El calor: una forma de transferir energía | `UD12_calor.tex` | hecho (26/12/2026, `5356569`) |
| 4E-13 | 13 Luz y sonido: ondas que transfieren energía | `UD13_luz_sonido.tex` | hecho (26/12/2026, `de18d23`) |

---

## 1.º Bachillerato, Física y Química (`src/BachFyQ1/`)

Solo en español. En la web no hay unidades: se hacen desde la versión actual del libro. Cada una tiene `FyQ1Bach_UDn_*_Libro.tex` (teoría) y `*_Ejercicios.tex`. Las prácticas y las situaciones de aprendizaje de todas las unidades están en `Practicas_1_Bach.tex` y `Situaciones_aprendizaje_1_bach.tex` (un capítulo por unidad; ver «Cambios de 1B-14»). Leer antes `progreso_temas.md`.

Cambios del libro ya incluidos en los `.tex`: mapas conceptuales (19/12/2026; la UD 5 no tiene), «Recuerda de la ESO» en una caja (20/12/2026), currículo comentado (18/12/2026) y ajustes de anchura en las UD 1 y 8 (24/12/2026).

| Código | Unidad nueva en la web | Archivos | Estado en la web |
|---|---|---|---|
| 1B-01 | 1 Leyes fundamentales de la química | `FyQ1Bach_UD1_Leyes_*` | hecho (26/12/2026, `11f0448`) |
| 1B-02 | 2 Disoluciones | `FyQ1Bach_UD2_Disoluciones_*` | hecho (26/12/2026, `4c178b0`) |
| 1B-03 | 3 Estructura atómica y tabla periódica | `FyQ1Bach_UD3_Estructura_*` | hecho (26/12/2026, `c255ead`) |
| 1B-04 | 4 El enlace químico | `FyQ1Bach_UD4_Enlace_*` | hecho (26/12/2026, `7f4d3f8`) |
| 1B-05 | 5 Nomenclatura de química inorgánica | `FyQ1Bach_UD5_Nomenclatura_*` | hecho (27/12/2026, `12cf9d1`) |
| 1B-06 | 6 Reacciones químicas | `FyQ1Bach_UD6_Reacciones_*` | hecho (27/12/2026, `7c60f6f`) |
| 1B-07 | 7 La química del carbono | `FyQ1Bach_UD7_Carbono_*` | hecho (27/12/2026, `6b661c8`) |
| 1B-08 | 8 Principios básicos de cinemática | `FyQ1Bach_UD8_Cinematica_*` | hecho (27/12/2026, `259a834`) |
| 1B-09 | 9 Movimientos rectilíneos, compuestos y circulares | `FyQ1Bach_UD9_Movimientos_*` | hecho (27/12/2026, `837d796`) |
| 1B-10 | 10 Fundamentos de la dinámica | `FyQ1Bach_UD10_Dinamica_*` | hecho (27/12/2026, `594e589`) |
| 1B-11 | 11 Dinámica aplicada | `FyQ1Bach_UD11_DinamicaAplicada_*` | hecho (27/12/2026, `29b8a2c`) |
| 1B-12 | 12 Energía y trabajo | `FyQ1Bach_UD12_Energia_*` | hecho (27/12/2026, `3513387`) |
| 1B-13 | 13 Termodinámica | `FyQ1Bach_UD13_Termodinamica_*` | hecho (27/12/2026, `c8a06a0`) |
| 1B-14 | 1-13: prácticas y situaciones de aprendizaje en dos documentos aparte (26/12/2026) | `Practicas_1_Bach.tex`, `Situaciones_aprendizaje_1_bach.tex` | hecho en las UD 1-4 (26/12/2026, `9797e81`): apartados propios `fq1bach/practicas` y `fq1bach/situaciones`; las de las UD 5-13, hechas con cada unidad (27/12/2026) |

**Ojo:** en el libro, la UD 6 (Reacciones) va impresa antes que la UD 5 (Nomenclatura).

**Cambios de 1B-14:**

- Los dos documentos se compilan solos, con el orden de capítulos del libro (la UD 6 es el capítulo 5 y la UD 5, el 6). Hay 26 prácticas (2 por unidad, con un ejercicio cada una) y 13 situaciones de aprendizaje (con un ejercicio en las UD 3-13).
- El texto es el mismo, salvo dos prácticas que citaban el libro: la 2 de la UD 13 da los calores específicos de los metales en el propio texto, y la 1 de la UD 2 da la fórmula \(m = c \cdot V \cdot M\) y repite la figura de la preparación.
- En el libro, un ejercicio de la UD 10 (el truco del mantel) y el texto de los hidratos de la UD 5 citan ahora las prácticas por su nombre.
- **Cambia la numeración del libro**: los apartados «Ejercicios resueltos» y siguientes tienen dos números menos, y sus ejercicios, 2 menos en las UD 1 y 2 y 3 menos en las UD 3-13. Los números de línea de los `_Libro.tex` y `_Ejercicios.tex` que citan las notas W1B anteriores ya no coinciden: buscar por el texto. W1B-19 (en parte) y W1B-37 se aplican ahora en `Practicas_1_Bach.tex`.
- En las UD 5-13, que faltan en la web, tomar las prácticas y las situaciones de los documentos nuevos.

---

## 2.º Bachillerato, Química (`src/2BachQuimica/`)

| Código | Unidad | Cambio | Estado en la web |
|---|---|---|---|
| 2Q-01 | UD 1-10 | Sección «Recuerda de 1.º Bachillerato» al inicio, en una caja (19-20/12/2026) | hecho (30/12/2026): UD 1 `bf0092d`, UD 2 `76543d5`, UD 3 `83be8db`, UD 4 `0ef5480`, UD 5 `631bd4b`, UD 6 `8b6a547`, UD 7 `14fa139`, UD 8 `58475fd`, UD 9 `7f56808`, UD 10 `d983be9` |
| 2Q-02 | UD 0-10 | Mapas conceptuales del libro (19/12/2026): comparar con los de la web | hecho (30/12/2026): cambian los de las UD 0, 2, 4 y 8; en los demás no hacía falta |
| 2Q-03 | UD 1-9 | Ejercicios PAU y «Ejercicios que ya puedes hacer» (21/11/2026) | hecho (30/11/2026, `5b0ae0b`) |

## 2.º Bachillerato, Física (`src/2BachFisica/`)

| Código | Unidad | Cambio | Estado en la web |
|---|---|---|---|
| 2F-01 | UD 1-8 | Mapas conceptuales del libro (19/12/2026): comparar con los de la web | hecho (28/12/2026, con 2F-03 a 2F-11) |
| 2F-02 | UD 1-8 | Ejercicios PAU y «Ejercicios que ya puedes hacer» (21/11/2026) | hecho (13/12/2026, `7901976`) |
| 2F-03 | UD 1 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: «Cómo hallar la fase inicial» (con tabla) y «Oscilaciones que no están centradas en el origen», en «Ecuación de la posición»; «La energía a lo largo del tiempo» (con gráfica), en «Energía»; 2 actividades resueltas y una fila en el resumen. 6 ejercicios nuevos: `ej:UD1-28` a `ej:UD1-33` (28-30 al final de «Cinemática», 31-33 al final de «Energía»). Corrección: el error de sen φ ≈ φ a 10° es, como mucho, del 0,5 % (antes, «no llega al 0,5 %») | hecho (28/12/2026, `a68021d`) |
| 2F-04 | UD 2 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: apartado nuevo «Ecuación de una onda electromagnética» (5.1; figura `onda_em` de la UD 7), intensidad de una onda electromagnética (en «Energía e intensidad»), apartado nuevo «Tubos sonoros» (10.2; figura nueva `images/UD2/tubos`), 3 actividades resueltas (onda electromagnética, tubo de 60 cm y eco del claxon con Doppler) y 2 filas en el resumen. La frase «y también un tubo cerrado por un extremo» pasa de «Armónicos» a «Tubos sonoros». 8 ejercicios nuevos: `ej:UD2-35` a `ej:UD2-42` (35-37 al final de «Ecuación de una onda», 38 de «Energía, intensidad y sonido», 39-41 de «Ondas estacionarias y armónicos» y 42 de «Interferencias, refracción y efecto Doppler»). Cuadros «Ejercicios que ya puedes hacer» regenerados (`ej:UD2-30` pasa a «Ondas estacionarias») | hecho (28/12/2026, `b3ee8b4`) |
| 2F-05 | UD 3 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: «Sistemas de dos lentes» (al final de «Lentes delgadas»); «El ojo y la cámara fotográfica» (con tabla), zona de visión nítida y amplitud de acomodación (en «El ojo humano»); «Aumento de una lupa» (en «La lupa»; sustituye a la frase del aumento); apartado nuevo «Anteojos y telescopios» (9.3); 2 actividades resueltas (sistema de dos lentes y anteojo) y 3 filas en el resumen. 11 ejercicios nuevos: `ej:UD3-29` a `ej:UD3-39` (29 y 30 al final de «Dioptrios y espejos»; 31-39 al final de «Lentes», que pasa a llamarse «Lentes, ojo e instrumentos ópticos»). 8 figuras nuevas en `images/UD3/` (PDF, `svg/` y `html/`): `dos_lentes`, `ojo_camara`, `acomodacion`, `lupa_angulos`, `anteojos`, `telescopio_reflector`, `caja_espejo` (enunciado del 29) y `dos_espejos` (solución del 30) | hecho (28/12/2026, `7abbc23`) |
| 2F-06 | UD 4 | Ampliación (28/12/2026). Teoría: apartados nuevos «Teorema de Gauss para el campo gravitatorio» (5.5; figura `gauss`) y «Astrofísica y cosmología» (8.4, saber A.5 del currículo: vida de las estrellas, agujeros negros, materia oscura, expansión del universo y repercusión en la sociedad; figura `estrellas` y una gráfica pgfplots de la velocidad de giro de una galaxia); 2 actividades resueltas (planeta de densidad uniforme y radio de Schwarzschild) y 3 filas en el resumen. 7 ejercicios nuevos: `ej:UD4-32` a `ej:UD4-38` (32-35 al final de «Gravitación universal y campo gravitatorio»; 36-38 al final de «Satélites», que pasa a llamarse «Satélites, astrofísica y cosmología»). Figuras nuevas en `images/UD4/`: `gauss`, `estrellas` y `dos_masas` (solución del 33) | hecho (28/12/2026, `8b2c15f`) |
| 2F-07 | UD 5 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: permitividad relativa, el electronvoltio y «Potencial de una esfera cargada» (final de «Aplicaciones» de Gauss, con dos gráficas pgfplots de E y V para esfera maciza y conductora); 1 actividad resuelta (generador de Van de Graaff) y 1 fila en el resumen. 8 ejercicios nuevos: `ej:UD5-27` a `ej:UD5-34` (27-32 al final de «Fuerza y campo»; 33 y 34 al final de «Potencial y energía»). Figuras nuevas en `images/UD5/`: `hexagono`, `esferas_tubo` y `campo_nulo` (enunciados del 29, 31 y 32) | hecho (28/12/2026, `f48fe2f`) |
| 2F-08 | UD 6 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: cálculo del producto vectorial y el gauss (en «Ley de Lorentz»); apartado nuevo «Ciclotrón, espectrómetro de masas y selector de velocidades» (3.1); toroide y permeabilidad relativa (en «Ley de Ampère», 5.4; completa el saber B.4); apartado nuevo «Autoinducción» (6.4, con gráfica pgfplots); 5 actividades resueltas y 4 filas en el resumen. 12 ejercicios nuevos: `ej:UD6-35` a `ej:UD6-46` (35-39 fuerzas y movimiento; 40-43 campos creados por corrientes; 44-46 flujo e inducción). Figuras nuevas en `images/UD6/`: `producto_vectorial`, `ciclotron`, `espectrometro`, `selector`, `toroide` e `hilos_cuadrado` (enunciado del 40) | hecho (28/12/2026, `e6a69ae`) |
| 2F-09 | UD 7 | Ampliación con las fuentes nuevas (28/12/2026). Teoría: apartado nuevo «El átomo de Bohr y los espectros» (6.2; sustituye al párrafo «Espectros atómicos», que estaba al final del apartado 8); el apartado 8 pasa a llamarse «La relatividad especial», con el factor de Lorentz (gráfica pgfplots) y los subapartados «Dilatación del tiempo» (8.1), «Contracción de la longitud» (8.2) y «Masa y energía relativistas» (8.3) (completa el saber D.1); fórmula de Planck y nota sobre h/4π en Heisenberg; 5 actividades resueltas y 4 filas en el resumen. 8 ejercicios nuevos: `ej:UD7-22` (al final de «Cuerpo negro y fotones») y `ej:UD7-23` a `ej:UD7-29` (subapartado nuevo «Átomo de Bohr y relatividad»). Figuras nuevas en `images/UD7/`: `onda_orbita`, `niveles_h`, `reloj_luz` y `contraccion` | hecho (28/12/2026, `7fcb232`) |
| 2F-10 | UD 8 | Ampliación (28/12/2026). Teoría: el apartado 6 pasa a llamarse «Radiactividad artificial, aplicaciones y partículas» y tiene dos subapartados nuevos, «El modelo estándar» (6.1, con tabla de interacciones) y «Aceleradores de partículas» (6.2) (saber D.3 del currículo); 2 actividades resueltas y 1 fila en el resumen. 5 ejercicios nuevos: `ej:UD8-23` (al final de «Fisión y fusión») y `ej:UD8-24` a `ej:UD8-27` (subapartado nuevo «Partículas y aceleradores»). Figuras nuevas en `images/UD8/`: `modelo_estandar`, `quarks` y `colisionador` | hecho (28/12/2026, `af26cf6`) |
| 2F-11 | UD 2-8 | Mapas conceptuales actualizados con los apartados nuevos (28/12/2026). Ramas nuevas: «Astrofísica y cosmología» (UD 4) y «Modelo estándar» (UD 8). Conceptos nuevos: onda electromagnética y tubos sonoros (UD 2); sistemas de lentes, anteojos y telescopios (UD 3); teorema de Gauss (UD 4); potencial de una esfera (UD 5); ciclotrón, espectrómetro, selector, toroide y autoinducción (UD 6); átomo de Bohr, dilatación, contracción y energía relativista (UD 7) | hecho (28/12/2026, con cada unidad) |

## Formulación (`src/Formulacion/`)

| Código | Cambio | Estado en la web |
|---|---|---|
| FO-01 | Apuntes bilingües nuevos de 3.º (`inorganica_nuevo_3_ESO_ES_EN.tex` y `…_EN_ES.tex`, 21/11/2026): ver si aportan algo al Anexo II de 3.º | pendiente |
| FO-02 | Ejemplos en hoja de libreta en `inorganica_nuevo.tex` (24/12/2026) | no procede (solo formato) |

## Todos los cursos

| Código | Cambio | Estado en la web |
|---|---|---|
| TC-01 | Saberes y criterios de cada apartado en los `.tex` (`[CURRÍCULO …]`) y en `materias_<curso>.md` y `criterios_que_faltan_<curso>.md`. La web tiene currículo de 3.º ESO y de Química: actualizar 3.º con la numeración nueva y ver si se añaden los demás | hecho en todos los cursos (28/12/2026); 3.º ESO, en la copia «3.º ESO NUEVO» (30/12/2026, `f25794b`) |

---

## Registro

Lo más reciente, arriba. Una línea por unidad o cambio: fecha, proyecto, código, qué se hizo y commit.

| Fecha | Proyecto | Código | Qué se hizo | Commit |
|---|---|---|---|---|
| 30/12/2026 | WebFyQ | 3E-19, 3E-20, 3E-21, 3E-22, 3E-23, 3E-24 | UD 10 (carpeta `ud4`); con ella quedan completos «Recuerda», vocabulario y mapas de todas las unidades | `83caf42` |
| 30/12/2026 | WebFyQ | 3E-17, 3E-18 | Unidad nueva `electricidad`; la ley de Coulomb pasa a su «Ampliación» y sale de la UD 8 | `b31d80b` |
| 30/12/2026 | WebFyQ | 3E-16 | UD8: las tres formas de la segunda ley, la fuerza de rozamiento, las leyes de Newton y la seguridad vial, y «Recuerda de 2.º ESO» | `31173fc` |
| 30/12/2026 | WebFyQ | 3E-14, 3E-15 | UD7: signo de la aceleración, área bajo la gráfica velocidad-tiempo, «Recuerda de 2.º ESO» y ampliación (ecuación de la posición, frenadas y alcances) | `163fb87` |
| 30/12/2026 | WebFyQ | 3E-09 | UD4: formulación con el orden del libro (repaso de prefijos, estados de oxidación, iones y cada tipo de compuesto con las dos nomenclaturas) | `a7b73ad` |
| 30/12/2026 | WebFyQ | 3E-11, 3E-12, 3E-13 | UD6: cambios físicos y químicos, ley de Proust y problemas ambientales | `ba5f132` |
| 30/12/2026 | WebFyQ | 3E-10 | UD5: aplicaciones de los compuestos y «Recuerda de 2.º ESO» | `107bfe7` |
| 30/12/2026 | WebFyQ | 3E-07, 3E-08 | UD3: evolución de los modelos atómicos, relación grupo–ion y «Recuerda de 2.º ESO» | `f6e3c6c` |
| 30/12/2026 | WebFyQ | 3E-04, 3E-05, 3E-06 | UD2: repaso de las leyes de los gases, dilución de disoluciones y «Recuerda de 2.º ESO» | `959ccdb` |
| 30/12/2026 | WebFyQ | 3E-02, 3E-03 | 3.º ESO, UD 1 como el libro (en la copia): sección «La seguridad en el laboratorio y en la red» con normas, pictogramas, etiquetas y 3 ejercicios, «Recuerda de 2.º ESO», vocabulario, mapa, test, flashcards y diapositivas. El despeje no se explicaba aquí en la web | `6cced96` |
| 30/12/2026 | WebFyQ | 3E-00, 3E-01 | 3.º ESO: curso copiado como «3.º ESO NUEVO» (solo profesorado y admin; el actual no se toca) y ordenado como el libro. UD 0 nueva, en los dos idiomas: potencias, despejar, gráficas con pendiente y ecuaciones de segundo grado, con figura de la parábola y de la fórmula general, 22 ejercicios, test, flashcards, mapa y diapositivas | `bacba90` |
| 30/12/2026 | WebFyQ | 2Q-02 (parte de la UD 0) | 2.º Bach Química, UD 0: **solo 2Q-02**: en el mapa, «Reacciones ajustadas» (el del libro nombra el ajuste de ecuaciones) | `70d1a34` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 10) | 2.º Bach Química, UD 10: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; cuatro preguntas del test inicial (adición, éster, eteno y condensación) mandan repasarla. La web dice «la mayoría de los polímeros **sintéticos**» se fabrican a partir del petróleo (el libro, «de los polímeros»): conviene pasarlo al libro. El mapa no cambia | `d983be9` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 9) | 2.º Bach Química, UD 9: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva, con la tabla de funciones orgánicas (en la web, una fila por función y la fórmula de cada ejemplo); la pregunta del grupo carboxilo manda repasarla. El mapa no cambia | `7f56808` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 8) | 2.º Bach Química, UD 8: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; dos preguntas del test inicial (número de oxidación y oxidación) mandan repasarla. En el mapa, concepto nuevo «Notación» de la pila, que está en el del libro | `58475fd` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 7) | 2.º Bach Química, UD 7: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; dos preguntas del test inicial (moles y neutralización) mandan repasarla. La web precisa que el pH neutro es 7 **a 25 °C**: conviene pasarlo al libro. El mapa no cambia | `14fa139` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 6) | 2.º Bach Química, UD 6: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; cuatro preguntas del test inicial (molaridad, estequiometría, Dalton y gases) mandan repasarla. El mapa no cambia | `8b6a547` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 5) | 2.º Bach Química, UD 5: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; las preguntas del test inicial sobre molaridad y estequiometría mandan repasarla. El mapa no cambia | `631bd4b` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 4) | 2.º Bach Química, UD 4: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; la pregunta del test inicial sobre el signo de Q manda repasarla. En el mapa, concepto nuevo «Ecuación termoquímica y diagrama entálpico», que está en el del libro | `0ef5480` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 3) | 2.º Bach Química, UD 3: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; las dos preguntas del test inicial sobre el compuesto iónico y el octeto mandan repasarla. Dos matices de la web que conviene pasar a la caja del libro: el grafito es blando (el libro llama «muy duros» a todos los cristales covalentes) y no todos los compuestos iónicos son solubles en agua. El mapa no cambia: la «curva de energía potencial» del mapa del libro no se desarrolla en ninguno de los dos | `83be8db` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 2) | 2.º Bach Química, UD 2: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; la web añade la excepción del helio ($1s^2$). En el mapa, los bloques dicen «representativos y de transición», como en el del libro. «Propiedades físicas» está en el mapa del libro, pero no se desarrolla en ninguno de los dos: no se añade | `76543d5` |
| 30/12/2026 | WebFyQ | 2Q-01 y 2Q-02 (parte de la UD 1) | 2.º Bach Química, UD 1: sección «Recuerda de 1.º Bachillerato» al principio de la teoría y una diapositiva; las dos preguntas del test inicial sobre Z, A e isótopos mandan repasarla. El mapa de la web ya tiene todos los conceptos del mapa del libro: no cambia | `bf0092d` |
| 28/12/2026 | WebFyQ | — | Saberes básicos y criterios de evaluación de todos los cursos menos 3.º ESO, tomados de los `materias_*.md` de los libros (`scripts/curriculo.mjs`): página «Currículo» de cada curso y unidad, y códigos en cada sección y ejercicio. Si cambia un `materias_*.md`, volver a ejecutar el script | ver git |
| 28/12/2026 | LibrosFyQ | — | Comentarios `% [CURRÍCULO …]` que faltaban: «Ampliación» de las UD 3, 5, 6, 7 y 8 de 2.º ESO (español e inglés; en los archivos, `Unidad_3`, `4`, `6`, `7` y `8`) y apuntes de Formulación (`inorganica_nuevo.tex` y `organica_apuntes_nuevo.tex`, con el currículo de 1.º de Bachillerato). Solo comentarios: el PDF no cambia | ver git |
| 28/12/2026 | WebFyQ | 2F-10 | 2.º Bach Física, UD 8 como el libro: Modelo estándar, quarks, interacciones y aceleradores (figuras propias en figuras/Particulas.jsx), actividades 9-10 y ejercicios 23-27, tarjetas, test, diapositivas y mapa; con esta queda hecha también la 2F-11 (mapas) | `af26cf6` |
| 28/12/2026 | WebFyQ | 2F-09 | 2.º Bach Física, UD 7 como el libro: Fórmula de Planck, nota sobre h/4π, átomo de Bohr y espectros, factor de Lorentz, dilatación, contracción y energía relativista (figuras propias en figuras/Relatividad.jsx), actividades 14-18 y ejercicios 22-29, tarjetas, test, diapositivas y mapa; corregidas las listas numeradas de la teoría | `7fcb232` |
| 28/12/2026 | WebFyQ | 2F-08 | 2.º Bach Física, UD 6 como el libro: Cálculo del producto vectorial, ciclotrón, espectrómetro, selector de velocidades, toroide, permeabilidad relativa y autoinducción (figuras propias en figuras/Aceleradores.jsx), actividades 19-23 y ejercicios 35-46, tarjetas, test, diapositivas y mapa | `e6a69ae` |
| 28/12/2026 | WebFyQ | 2F-07 | 2.º Bach Física, UD 5 como el libro: Permitividad relativa, electronvoltio, campo y potencial de una esfera cargada (figuras propias en figuras/Potencial.jsx), actividad 15 y ejercicios 27-34, tarjetas, test, diapositiva y mapa | `f48fe2f` |
| 28/12/2026 | WebFyQ | 2F-06 | 2.º Bach Física, UD 4 como el libro: Teorema de Gauss para la gravedad, astrofísica y cosmología (figuras propias en figuras/Cosmos.jsx), actividades 17-18 y ejercicios 32-38, tarjetas, test, diapositivas y mapa | `8b2c15f` |
| 28/12/2026 | WebFyQ | 2F-05 | 2.º Bach Física, UD 3 como el libro: Sistemas de dos lentes, ojo y cámara, acomodación, aumento de la lupa, telescopio de reflexión (figuras propias en figuras/Instrumentos.jsx), actividades 26-27 y ejercicios 29-39, tarjetas, test, diapositivas y mapa | `7abbc23` |
| 28/12/2026 | WebFyQ | 2F-04 | 2.º Bach Física, UD 2 como el libro: «Ecuación de una onda electromagnética», su intensidad, «Tubos sonoros», 3 actividades, 8 ejercicios (e35-e42), 2 filas del resumen y el mapa. La web añade una figura interactiva de los tubos sonoros, 2 preguntas de test, 2 tarjetas y 2 diapositivas | `b3ee8b4` |
| 28/12/2026 | WebFyQ | 2F-03 | 2.º Bach Física, UD 1 como el libro: «Cómo hallar la fase inicial», «Oscilaciones que no están centradas en el origen», «La energía a lo largo del tiempo», 2 actividades, 6 ejercicios (e28-e33), fila del resumen y corrección del 0,5 %. La web añade una figura interactiva (energías frente al tiempo), 2 preguntas de test, 3 tarjetas y 2 diapositivas | `a68021d` |
| 28/12/2026 | LibrosFyQ | 2F-11 | 2.º Bach Física, UD 2-8: mapas conceptuales con los apartados nuevos | commit «2.º Bach Física: mapas conceptuales» |
| 28/12/2026 | LibrosFyQ | 2F-10 | 2.º Bach Física, UD 8: ampliación (modelo estándar y aceleradores, 2 actividades resueltas, 5 ejercicios y 3 figuras) | `7856fa7` |
| 28/12/2026 | LibrosFyQ | 2F-09 | 2.º Bach Física, UD 7: ampliación (relatividad especial, átomo de Bohr, 5 actividades resueltas, 8 ejercicios y 4 figuras) | `262fc7e` |
| 28/12/2026 | LibrosFyQ | 2F-08 | 2.º Bach Física, UD 6: ampliación (ciclotrón, espectrómetro de masas, selector de velocidades, toroide, autoinducción, 5 actividades resueltas, 12 ejercicios y 6 figuras) | `00e75a8` |
| 28/12/2026 | LibrosFyQ | 2F-07 | 2.º Bach Física, UD 5: ampliación (campo eléctrico: potencial de una esfera, electronvoltio, 1 actividad resuelta, 8 ejercicios y 3 figuras) | `f833c68` |
| 28/12/2026 | LibrosFyQ | 2F-06 | 2.º Bach Física, UD 4: ampliación (teorema de Gauss, astrofísica y cosmología, 2 actividades resueltas, 7 ejercicios y 3 figuras) | `5e5be7f` |
| 28/12/2026 | LibrosFyQ | 2F-05 | 2.º Bach Física, UD 3: ampliación con las fuentes nuevas (sistemas de lentes, ojo y cámara, acomodación, aumento de la lupa, anteojos y telescopios, 2 actividades resueltas, 11 ejercicios y 8 figuras) | `99d33d8` |
| 28/12/2026 | LibrosFyQ | 2F-04 | 2.º Bach Física, UD 2: ampliación con las fuentes nuevas (ecuación e intensidad de las ondas electromagnéticas, tubos sonoros, 3 actividades resueltas y 8 ejercicios) | `00dc73e` |
| 28/12/2026 | LibrosFyQ | 2F-03 | 2.º Bach Física, UD 1: ampliación con las fuentes nuevas (fase inicial, oscilaciones no centradas en el origen, energía en función del tiempo y 6 ejercicios). Análisis de lo que falta en las UD 2-8 en `src/2BachFisica/completar_progreso.md` | `fdbfa14` |
| 27/12/2026 | WebFyQ | 1B-09 | 1.º Bachillerato, UD 9 «Movimientos rectilíneos, compuestos y circulares», nueva: carpeta `fq1bach/ud9`, con el texto y 93 ejercicios del libro, sus dos prácticas y su situación de aprendizaje. Anotados W1B-73 a W1B-76 para el libro | `837d796` |
| 27/12/2026 | WebFyQ | 1B-08 | 1.º Bachillerato, UD 8 «Principios básicos de cinemática», nueva: carpeta `fq1bach/ud8`, con el texto y 87 ejercicios del libro, sus dos prácticas y su situación de aprendizaje. Anotados W1B-68 a W1B-72 para el libro | `259a834` |
| 27/12/2026 | WebFyQ | 1B-07 | 1.º Bachillerato, UD 7 «La química del carbono», nueva: carpeta `fq1bach/ud7`, con el texto y 84 ejercicios del libro, sus dos prácticas y su situación de aprendizaje. Anotados W1B-59 a W1B-67 para el libro | `6b661c8` |
| 27/12/2026 | WebFyQ | 1B-06 | 1.º Bachillerato, UD 6 «Reacciones químicas», nueva: carpeta `fq1bach/ud6`, con el texto y 106 ejercicios del libro, sus dos prácticas y su situación de aprendizaje. Anotados W1B-48 a W1B-58 para el libro | `7c60f6f` |
| 27/12/2026 | WebFyQ | 1B-05 | 1.º Bachillerato, UD 5 «Nomenclatura de química inorgánica», nueva: carpeta `fq1bach/ud5`, con el texto y 73 ejercicios del libro, sus dos prácticas y su situación de aprendizaje. Anotados W1B-45 a W1B-47 para el libro | `12cf9d1` |
| 26/12/2026 | LibrosFyQ | 1B-14 | 1.º Bachillerato: prácticas y situaciones de aprendizaje de las 13 unidades movidas a dos documentos independientes (`Practicas_1_Bach.tex` y `Situaciones_aprendizaje_1_bach.tex`). Cambia la numeración de los apartados y ejercicios finales de cada unidad | sin commit |
| 26/12/2026 | WebFyQ | 1B-14 | 1.º Bachillerato, UD 1-4: prácticas y situaciones de aprendizaje separadas de las unidades, en dos apartados propios solo para profesorado. Anotados W1B-43 y W1B-44 para el libro | `9797e81` |
| 26/12/2026 | WebFyQ | 1B-04 | 1.º Bachillerato, UD 4 «El enlace químico», nueva: carpeta `fq1bach/ud4`, con el texto y 99 ejercicios del libro. Anotados W1B-32 a W1B-42 para el libro | `7f4d3f8` |
| 26/12/2026 | WebFyQ | 1B-03 | 1.º Bachillerato, UD 3 «Estructura atómica y tabla periódica», nueva: carpeta `fq1bach/ud3`, con el texto y 109 ejercicios del libro. Anotados W1B-20 a W1B-31 para el libro | `c255ead` |
| 26/12/2026 | WebFyQ | 1B-02 | 1.º Bachillerato, UD 2 «Disoluciones», nueva: carpeta `fq1bach/ud2`, con el texto y los 107 ejercicios del libro. Anotados W1B-10 a W1B-19 para el libro | `4c178b0` |
| 26/12/2026 | WebFyQ | 1B-01 | 1.º Bachillerato, UD 1 «Leyes fundamentales de la química», nueva: carpeta `fq1bach/ud1`, con el texto y los 151 ejercicios del libro; y Anexo I (tabla periódica). Anotados W1B-01 a W1B-09 para el libro | `11f0448` |
| 26/12/2026 | WebFyQ | 4E-13 | 4.º ESO, UD 13 «Luz y sonido: ondas que transfieren energía», nueva: carpeta `fq4eso/ud13`, con el texto y los 56 ejercicios del libro. Anotados W4-49 y W4-50 para el libro | `de18d23` |
| 26/12/2026 | WebFyQ | 4E-12 | 4.º ESO, UD 12 «El calor: una forma de transferir energía», nueva: carpeta `fq4eso/ud12`, con el texto y los 76 ejercicios del libro. Anotados W4-47 y W4-48 para el libro | `5356569` |
| 26/12/2026 | WebFyQ | 4E-11 | 4.º ESO, UD 11 «Trabajo y energía mecánica», nueva: carpeta `fq4eso/ud11`, con el texto y los 88 ejercicios del libro. Anotados W4-44 a W4-46 para el libro | `a968648` |
| 26/12/2026 | WebFyQ | 4E-10 | 4.º ESO, UD 10 «Fuerzas en los fluidos», nueva: carpeta `fq4eso/ud10`, con el texto y los 63 ejercicios del libro. Anotados W4-41 a W4-43 para el libro | `66884f5` |
| 26/12/2026 | WebFyQ | 4E-09 | 4.º ESO, UD 9 «El movimiento circular. La gravedad y otras fuerzas», nueva: carpeta `fq4eso/ud9`, con el texto y los 84 ejercicios del libro. Anotados W4-36 a W4-40 para el libro | `6eb2181` |
| 26/12/2026 | WebFyQ | 4E-08 | 4.º ESO, UD 8 «Las fuerzas y los cambios de movimiento», nueva: carpeta `fq4eso/ud8`, con el texto y los 50 ejercicios del libro. Anotados W4-33 a W4-35 para el libro | `1703262` |
| 26/12/2026 | WebFyQ | 4E-07 | 4.º ESO, UD 7 «Los movimientos rectilíneos», nueva: carpeta `fq4eso/ud7`, con el texto y los 61 ejercicios del libro. Anotados W4-30 a W4-32 para el libro | `98b45f8` |
| 26/12/2026 | WebFyQ | 4E-06 | 4.º ESO, UD 6 «Las reacciones químicas», nueva: carpeta `fq4eso/ud6`, con el texto y los 55 ejercicios del libro. Anotados W4-25 a W4-29 para el libro | `f082ae9` |
| 26/12/2026 | WebFyQ | 4E-05 | 4.º ESO, UD 5 «La materia y los sistemas materiales», nueva: carpeta `fq4eso/ud5`, con el texto y los 59 ejercicios del libro. Anotados W4-21 a W4-24 para el libro | `41204ad` |
| 26/12/2026 | WebFyQ | 4E-04 | 4.º ESO, UD 4 «La química del carbono», nueva: carpeta `fq4eso/ud4`, con el texto y los 61 ejercicios del libro. Anotados W4-17 a W4-20 para el libro | `243b3af` |
| 26/12/2026 | WebFyQ | 4E-03 | 4.º ESO, UD 3 «Enlace químico», nueva: carpeta `fq4eso/ud3`, con el texto y los 82 ejercicios del libro. Anotados W4-11 a W4-16 para el libro | `397a7b7` |
| 26/12/2026 | WebFyQ | 4E-02 | 4.º ESO, UD 2 «El átomo y la Tabla Periódica», nueva: carpeta `fq4eso/ud2`, con el texto y los 83 ejercicios del libro. Anotados W4-03 a W4-10 para el libro | `b2831c3` |
| 25/12/2026 | WebFyQ | 4E-01 | 4.º ESO, UD 1 «El trabajo científico», nueva: carpeta `fq4eso/ud1`, con el texto y los 51 ejercicios del libro (sin los anexos de actividades de síntesis, prácticas y situaciones de aprendizaje). También el Anexo I, tabla periódica. Anotados W4-01 y W4-02 para el libro | `84337b0` |
| 25/12/2026 | WebFyQ | W2-11 (resumen) | 2.º ESO, UD 1: línea «Sensibilidad, precisión y exactitud» en el resumen de la web, en inglés y español, como en los libros | `08314b9` |
| 25/12/2026 | LibrosFyQ | W2-11 (resumen) | 2.º ESO, UD 1 en español: línea «Sensibilidad, precisión y exactitud» en el resumen, como en el libro en inglés | `5557dcc` |
| 25/12/2026 | LibrosFyQ | W2-11 | 2.º ESO, UD 1 en español: definiciones de sensibilidad, precisión y exactitud al empezar «Los instrumentos de medida», como en el libro en inglés y en la web | `986ba20` |
| 25/12/2026 | LibrosFyQ | W2-01, W2-02, W2-05 a W2-10 | 2.º ESO, correcciones en los dos libros (ES e EN): textos, figuras `urm_graphs`, `newton_laws` y `deformation`, y mapa conceptual de la UD 8 (también llevaba F = m·a). Los dos libros compilan sin errores. Anotado W2-11 | `f2908fa` |
| 25/12/2026 | WebFyQ | 2E-21 a 2E-24 | 2.º ESO, UD 9 como el libro: sin efectos del calor, magnitudes eléctricas, ley de Ohm ni circuitos; sus 13 ejercicios, retirados de la unidad pero conservados para lo ya guardado. Las figuras `CalorEspecifico`, `Dilatacion`, `Circuito`, `LeyOhm` y `SerieParalelo` siguen en `ud9/figuras/`, sin usar, para 3.º ESO. Definiciones del vocabulario en el texto (UD 1, 2, 3, 6 y 9); la web conserva su sección de vocabulario bilingüe. Mapa de la UD 9 al día (los demás ya lo estaban). **2.º ESO, terminado en la web** | `e02dea1`, `6f4d286` |
| 24/12/2026 | WebFyQ | 2E-18, 2E-19 y 2E-20 | 2.º ESO, UD 8 como el libro: segunda ley cualitativa (sin F = m·a), ley de Hooke con la tabla y la gráfica del muelle, sección nueva «Los imanes y la brújula» con cuatro figuras, y la constante elástica en «Ampliación». Los 8 ejercicios de cálculo que ya no están, retirados de la unidad pero conservados para lo ya guardado. Anotados W2-09 y W2-10 para el libro | `08159b5` |
| 24/12/2026 | WebFyQ | 2E-17 | 2.º ESO, UD 7 como el libro: sin gráficas velocidad-tiempo; aceleración y MRUA, solo la idea, en la sección «Ampliación» con los 2 ejercicios del libro y una animación que compara MRU y MRUA segundo a segundo. Los 5 ejercicios que ya no están (patinete, pelota, velocidad negativa, coche y carrito), retirados de la unidad pero conservados para lo ya guardado. Anotados W2-07 y W2-08 para el libro | `7f2015a` |
| 24/12/2026 | WebFyQ | 2E-15, 2E-16 y 2E-11 (parte de la UD 6) | 2.º ESO, UD 6 como el libro: ya empezaba con «Cambios físicos y cambios químicos»; ajuste sencillo en el tronco común y sección «Ampliación» con el aluminio y las cinco ecuaciones difíciles; figuras de cambios con ocho fotos y sus autores | `190ec08` |
| 24/12/2026 | WebFyQ | 2E-13 y 2E-14 | 2.º ESO, UD 5 como el libro: «Metales y no metales», «Sustancias simples e iones», orden de lectura, hidruro / óxido, dos tipos de sales binarias e hidróxidos en «Ampliación». La web añade dos figuras interactivas: la tabla con la escalera y «¿Tipo A o tipo B?» | `be70ac8` |
| 24/12/2026 | WebFyQ | 2E-12 | 2.º ESO, UD 4 como el libro: apartado «Los iones» con su tabla y 3 ejercicios, y definición de molécula. La web añade una figura interactiva para formar iones | `49406f7` |
| 24/12/2026 | WebFyQ | 2E-09, 2E-10 y 2E-11 (parte de la UD 3) | 2.º ESO, UD 3 como el libro: dos concentraciones en el tronco común y sección «Ampliación» (% en volumen, solubilidad, cantidad de soluto); figuras de separación rehechas con nueve fotos y sus autores. De 2E-11 falta la UD 6 | `3591a01` |
| 24/12/2026 | WebFyQ | 2E-07 y 2E-08 | 2.º ESO, UD 2 como el libro: leyes de los gases sin cálculos, con tres animaciones y 3 ejercicios. Los 17 ejercicios de cálculo, retirados de la unidad pero conservados para lo ya guardado. Las figuras de cálculo, la escala Kelvin y el anexo de despejar están en git (`ad74488`), por si sirven para 3E-04 | `05b391d` |
| 24/12/2026 | WebFyQ | 2E-05 y 2E-06 | 2.º ESO, UD 1 como el libro: método científico, ciencia y pseudociencia (4 ejercicios) y calculadora solo con un enlace a la UD 0. Anotados W2-05 y W2-06 para el libro | `ad74488` |
| 24/12/2026 | WebFyQ | 2E-01 a 2E-04 | 2.º ESO, UD 0 como el libro: calculadora científica, figura del numerador, fórmulas con concentración, % en masa y MRU, y gráficas sin pendiente. La figura `Pendiente` sigue en `ud0/figuras/Graficas.jsx`, sin usar, para la UD 0 de 3.º ESO. En «2023 – hoy» el signo menos es la tecla `−`, como en el libro | `15907d3` |
| 24/12/2026 | WebFyQ | 2E-00 | 2.º ESO: unidades 3-6 con el reparto del libro (3 `ud3`, 4 `atomo`, 5 `ud4`, 6 `ud6`; `ud5` desaparece). Solo se ha movido contenido que ya estaba. Equivalencias de ids en `src/util/traslados.js`; el test y las flashcards de la UD 3 empiezan de cero | `0a740d1` |
| 24/12/2026 | LibrosFyQ | — | Creado este documento con los cambios de los libros del 5/11 al 24/12/2026, y su gemelo en WebFyQ. No se ha cambiado contenido en ningún proyecto | — |
