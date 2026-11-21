# Ejercicios PAU CLM (Química 2.º Bach)

Los exámenes PAU de Química de Castilla-La Mancha (2000-2026: ordinaria, extraordinaria y reservas; modelos 2020 y 2027)
están en WebFyQ (`WebStorm/WebFyQ/src/pau/examenes/quimica/castilla-la-mancha/*.js(x)`), con enunciado, solución y bloque
de cada pregunta. Estos scripts (adaptados de `2BachFisica/pau_clm/`) los pasan a la subsección «Ejercicios PAU» de cada
`Quimica2Bach_UDn_*_Ejercicios.tex`.

| Paso | Script | Qué hace |
|---|---|---|
| 1 | `node extraer.mjs "<ruta de WebFyQ>"` | Escribe `pau.json`, las figuras SVG (`figuras/svg_web/`) y las imágenes recortadas del examen (`../Images/PAU/img_*.png`) |
| 2 | `node figuras.mjs [id …]` | Exporta cada figura (moléculas con dipolos, alquenos) a `../Images/PAU/<id>.pdf` y `svg/<id>.svg` |
| 3 | `node emparejar.mjs` | Busca el examen de cada ejercicio PAU que ya tenía el libro → `emparejamiento.tsv` (revisar las puntuaciones bajas) |
| 4 | `node organizar.mjs [--seco]` | Pone `\pauorigen` y `% pau-id:` a cada ejercicio, quita los repetidos (y cambia sus `\ejref` en la teoría), añade las preguntas que faltan y ordena de más reciente a más antigua. `--seco` solo informa |

`organizar.mjs` es idempotente: los ejercicios con `% pau-id:` no se vuelven a emparejar y las preguntas ya presentes no
se añaden otra vez. **Los ejercicios se pueden editar a mano** (no hay marcas de «no editar»); al reorganizar se conserva
su texto. Para añadir exámenes nuevos de WebFyQ: pasos 1, 2 y 4.

Ficheros de ajuste a mano:
- `emparejar_manual.json`: examen de un ejercicio del libro cuando el emparejamiento automático falla (o varios si junta preguntas).
- `repetidas.json`: preguntas que salieron casi iguales en dos exámenes; sale la más reciente con «también …».
- `partes.json`: ejercicios del libro que son partes de una misma pregunta (no son repetidos).
- `asignar_unidad.json` (opcional): `{"2019-ordinaria#3": 2}` para cambiar la unidad de una pregunta nueva.

Unidad de cada pregunta nueva (por su bloque en WebFyQ): estructura → UD1 (o UD2 si habla de propiedades periódicas),
enlace → UD3, termoquímica → UD4, cinética → UD5, equilibrio y solubilidad → UD6, ácido-base → UD7, redox → UD8,
orgánica y formulación → UD9. Con varios bloques, la unidad más avanzada.

Etiquetas de las preguntas nuevas: `pau:<año><o|e|m|r1|r2>-<n.º><opción>` (p. ej. `pau:2008r1-5B`); los ejercicios que
ya estaban conservan su etiqueta (`pau:UD5-03`…). `\pauorigen[también …]{año}{convocatoria}` está en el principal.
`organizar_informe.json` guarda qué se quitó y qué se añadió en la última pasada.
