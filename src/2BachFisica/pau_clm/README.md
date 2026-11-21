# Ejercicios PAU CLM (Física 2.º Bach)

Los exámenes PAU de Castilla-La Mancha (PAEG 2010-2016, EvAU 2017-2024, PAU 2025-2026 y modelo 2027) están en el
proyecto WebFyQ (`WebStorm/WebFyQ/src/pau/examenes/fisica/castilla-la-mancha/*.jsx`), con enunciado, solución y bloque
temático de cada pregunta. Estos scripts los pasan al libro:

| Paso | Script | Qué hace |
|---|---|---|
| 1 | `node extraer.mjs "<ruta de WebFyQ>"` | Carga los `.jsx` con el esbuild/React de WebFyQ y escribe `pau.json` y las figuras (`figuras/svg_web/*.html.part`) |
| 2 | `node figuras.mjs [id …]` | Exporta cada figura a `../images/PAU/<id>.pdf` (vectorial, lo que incluye LaTeX) y `../images/PAU/svg/<id>.svg`; el HTML queda en `figuras/html/` |
| 3 | `node convertir.mjs` | Escribe la sección «Ejercicios PAU CLM» al final de cada `Fisica2Bach_UDn_*_Ejercicios.tex` (entre las marcas `% >>> PAU CLM` y `% <<< PAU CLM <<<`) y `pau_lista.json` |
| 4 | `node referencias.mjs` | Pone al final de cada sección de teoría (`*_Libro.tex`) el cuadro «Ejercicios que ya puedes hacer» (entre `% >>> ejercicios` y `% <<< ejercicios <<<`) e `informe_secciones.tsv` con la asignación |

`etiquetar.mjs` se usó una vez para poner `\ejlabel{ej:UDn-NN}` a los ejercicios del final de cada unidad (es idempotente).

**Unidad de cada pregunta** (`convertir.mjs`): por su bloque — ondas → UD2 (o UD1 si es de muelles/péndulos y no habla de ondas),
óptica → UD3, gravitatorio → UD4, eléctrico → UD5, magnético e inducción → UD6, cuántica → UD7, nuclear y relatividad (E = mc²) → UD8.
Las preguntas con varios bloques van a la unidad más avanzada; las de «elige 2 cuestiones» de 2025 se separan en cuestiones sueltas
(clave `2025o-4a`, `4b`…). Para cambiar una a mano: `asignar_unidad.json` (`{"2024o-11": 1}`; UD 0 la manda a
`Fisica2Bach_PAU_CLM_Otros.tex`, que solo se crea si hace falta: ahora todas encajan en alguna unidad).

**Sección de teoría de cada ejercicio** (`referencias.mjs`): la última sección cuyo tema aparece en el enunciado (palabras clave en
`SECCIONES`). Correcciones a mano en `asignar_seccion.json` (`{"ej:UD6-14": "sec:mag-laplace"}`).

Claves de las etiquetas: `pau:<año><o|e|m>-<n.º de pregunta en el examen>` (o = ordinaria, e = extraordinaria, m = modelo).
Las macros `\ejlabel`, `\ejref`, `\ejgrupo`, `ejerciciosHasta` y `\pauorigen` están en el principal `Fisica2BachLibroES.tex`.

No editar a mano lo que hay entre las marcas: se pierde al regenerar. Para corregir un enunciado o una solución, corregirlo en
WebFyQ y repetir los pasos 1, 3 y 4 (y 2 si cambia una figura).
