# Instrucciones para Claude Code · Reparto de contenidos de 2.º y 3.º de ESO

Reorganización de los libros de Física y Química de 2.º y 3.º de ESO y de sus archivos de saberes y criterios.

- **Parte A:** 2.º de ESO (fases A0 a A7)
- **Parte B:** 3.º de ESO (fases B0 a B8; tras la UD 1, química y luego física)
- **Parte C:** 4.º de ESO y otros proyectos (opcional)

## Progreso

Casillas: `[x]` hecho y confirmado en git; `[ ]` pendiente. Claude Code las marca al terminar cada paso.

## Cómo usar este archivo (para Cristóbal)

1. Copia este archivo en la raíz del proyecto, junto a `materias.md`.
2. Abre Claude Code en esa carpeta y pide **una sola fase cada vez**:

   > Lee INSTRUCCIONES_CLAUDE_CODE_2ESO_3ESO.md. Ejecuta solo la fase A0 y para.

3. Revisa el PDF, los `.md` actualizados y los cambios. Si está bien, pide la siguiente fase, mejor en una sesión nueva.
4. Haz la parte A completa antes de la B: 2.º deja apartado material que 3.º reutiliza.

---

## Reglas comunes a todas las fases (para Claude Code)

1. **Ejecuta solo la fase pedida.** Al terminar, resume los cambios y para.
2. **No borres contenido.** Lo que sale de un libro se mueve, se aparta o se marca como ampliación.
3. **Cambios mínimos.** No reescribas, resumas ni «mejores» texto que la fase no mencione.
4. **Edita las dos versiones.** Casi todas las unidades tienen archivo en español (`Unidad_…`) e inglés (`Unit_…`). Todo cambio se hace en ambos. Localiza el apartado equivalente por su contenido, no por el número.
5. **Respeta el estilo del libro.** Usa los entornos y comandos que ya emplea esa unidad y `estilocrispropio.sty`. Matemáticas en línea con `\( \)`, nunca con `$ $`. Unidades con `siunitx` y fórmulas químicas con `\ch{}`. Si existe la skill `latex-cristobal`, úsala.
6. **No cambies nombres de archivos existentes** ni los muevas: otros cursos pueden incluirlos. El número de unidad del libro puede no coincidir con el del nombre del archivo.
7. **Numeración de apartados.** Los números (§) de este documento son los de `materias_2ESO.md` y `materias_3ESO.md` **antes** de los cambios. Consúltalos en la copia de `_antes_del_reparto` (fases A1 y B1), porque los archivos vivos se van actualizando. Si no coinciden con el libro, busca por título.
8. **Solo cuenta lo que se compila.** Lo comentado en el `.tex` no está en el libro.
9. **Ejercicios y soluciones.** Al mover un apartado, mueve también sus ejercicios, soluciones, figuras y etiquetas. Comprueba que no queden `\ref` rotas.
10. **Compila antes y después** con el método que ya use el proyecto. No debe haber errores ni referencias sin definir que no estuvieran antes.
11. **Git.** Si hay cambios sin confirmar al empezar, avisa y para. Trabaja en una rama por curso (`reparto-2eso`, `reparto-3eso`) y haz un commit por fase. No hagas push.
12. **Si algo no encaja** con lo que describe la fase, para y pregunta. No inventes.
13. **Actualiza los archivos del proyecto al terminar cada tema**, como se explica a continuación. Un tema no está terminado hasta que sus `.md` y los comentarios de sus `.tex` reflejan el libro.

### Al terminar cada tema: actualizar los archivos del proyecto

Hazlo **tema a tema**, aunque la fase incluya varios: termina una unidad, compila, actualiza sus archivos y pasa a la siguiente. Inclúyelo en el mismo commit que el cambio del libro.

**1. `src/<curso>/materias_<curso>.md`**
- En la sección 5, la ficha de la unidad: archivos, tabla de apartados con sus saberes y criterios, saberes básicos, criterios de evaluación y criterios que faltan.
- En la ficha, las líneas **Criterios que se evalúan** y **Sesiones**, con los valores de la tabla «Estructura final» del curso.
- Los datos que dependen de esa unidad en el resto del documento: situación del curso (sección 1), temas entre paréntesis (secciones 2 y 3), criterios por competencia (sección 4), tablas resumen (secciones 6 y 7) y saberes pendientes (sección 8).

**2. `src/<curso>/criterios_que_faltan_<curso>.md`**
- Los criterios que faltan en esa unidad y sus actividades, con la numeración nueva.
- La tabla resumen y la lista inicial de criterios que no aparecen en ningún tema.

**3. Comentarios de los `.tex` de la unidad**
- Si han cambiado los saberes o los criterios, actualiza los comentarios que los citan, tanto en la cabecera del archivo como junto a cada apartado, ejercicio o actividad.
- Hazlo en las versiones en español e inglés, y en `Situaciones_Aprendizaje.tex` si sus comentarios citan esa unidad.
- Si un apartado cambia de unidad o de curso, su comentario va con él y se corrige el número de unidad.
- Usa los mismos códigos y el mismo formato que ya tengan los comentarios. Deben coincidir con `materias_<curso>.md`.
- Si la unidad es nueva, ponle los comentarios con el formato de las demás. Si ninguna los tiene, no los añadas: avisa.
- No descomentes ni borres contenido del libro que esté comentado: esta norma solo afecta a los comentarios sobre saberes y criterios.

**4. `materias.md`**
- La tabla **Estado del reparto** (se crea en la fase A1): una fila por unidad, con curso, unidad, estado (pendiente, en curso o terminada) y fecha.
- Los enlaces, si alguno ha cambiado.

**Normas**
- Anota solo lo que está en el libro compilado, no lo previsto. Un apartado de ampliación se incluye y se marca con «(ampliación)», pero no basta para dar por trabajado un saber o un criterio.
- Conserva el formato actual y no toques las fichas de otras unidades, salvo que un apartado se haya movido a ellas o desde ellas.
- Si un apartado pasa de un curso a otro, quítalo del `.md` de origen al retirarlo. Añádelo al de destino solo cuando esté en ese libro.
- No modifiques los archivos de 4.º ni de Bachillerato.
- Al acabar, di en el chat qué archivos y comentarios has actualizado y qué saberes o criterios han cambiado.

### Cómo marcar la ampliación

Primero comprueba si el estilo ya tiene un entorno o comando para ampliación y úsalo. Si no existe, propón uno sencillo y espera el visto bueno antes de tocar `estilocrispropio.sty`, porque lo comparten todos los cursos. El apartado queda en el libro, al final de su unidad, con el título «Ampliación» («Extension» en inglés).

### Cómo apartar material de 2.º para 3.º

Guarda cada fragmento en `src/3ESO/_desde_2ESO/`, en un archivo por tema y lengua, sin incluirlo en el libro. Copia también las figuras, o anota su ruta en un comentario inicial. Archivos previstos, cada uno con `_ES` y `_EN`:

- `electricidad`: magnitudes eléctricas, ley de Ohm, circuitos
- `leyes_gases`: escala Kelvin, leyes con cálculo, ejercicios, anexo de despejes
- `segunda_ley`: segunda ley de Newton con cálculo
- `aceleracion`: gráficas velocidad-tiempo, aceleración y MRUA

---

# PARTE A · 2.º DE ESO

## Estructura final de 2.º

99 sesiones (33 semanas × 3). Las actividades se citan con su número **actual**.

| UD nueva | Procede de | Saberes | Criterios que se evalúan | Actividades principales | Sesiones |
|---|---|---|---|---|---|
| 1. La materia y su medida | UD 0 + UD 1 | A.1, A.2, A.3, A.4, A.5, A.6, B.2 | 1.2, 2.1, 2.2, 3.2, 3.3, 5.1 | 1.1 | 15 |
| 2. Los estados de la materia | UD 2 | A.6, B.1, C.4 | 1.1, 2.2, 3.1, 4.2 | 2.1, 2.2 | 12 |
| 3. Mezclas y técnicas de separación | UD 3 §1–2 + UD 5 §2 | A.2, A.3, B.1, B.2 | 1.2, 1.3, 2.1, 3.1, 3.3 | 5.1, 3.3 | 12 |
| 4. El átomo y la tabla periódica | UD 3 §3–4 | A.7, B.3, B.4 | 1.1, 1.2, 4.1, 4.2, 6.1 | 3.2 | 12 |
| 5. Formulación con prefijos | UD 4 | B.5 | 3.2, 5.1, 6.2 | 4.1, 4.4 | 9 |
| 6. Cambios y reacciones químicas | UD 5 §1 + UD 6 | A.7, E.1, E.2, E.3, E.4 | 1.1, 1.2, 2.2, 2.3, 6.1 | 6.1 | 12 |
| 7. El movimiento | UD 7 §1–4.3 | A.5, A.6, D.1 | 1.2, 1.3, 2.3, 3.1, 3.2 | 7.1, 7.3 | 9 |
| 8. Las fuerzas | UD 8 sin §2.3 | D.2, D.3, D.4 | 1.1, 2.1, 3.1, 5.2, 6.2 | 8.1, 8.3 | 9 |
| 9. La energía | UD 9 sin §4.2–4.4 | C.1, C.2, C.3, C.4, C.5 | 1.1, 4.1, 5.2, 6.1, 6.2 | 9.2, 9.3 | 9 |

Trimestres: UD 1–3 (39 sesiones), UD 4–6 (33) y UD 7–9 (27).

La UD 0 (Herramientas matemáticas) se queda como capítulo inicial con su archivo; se imparte dentro de la unidad 1.

## [x] Fase A0 · Inventario, sin modificar nada

1. Localiza el archivo principal del libro de 2.º y cómo se compila. Anota motor, opciones y orden de los `\input` o `\include`.
2. Averigua cómo se numeran las unidades: contador, título escrito a mano o ambos.
3. Compila y guarda como referencia el número de páginas, errores y avisos de referencias.
4. Comprueba que existen los archivos citados en `src/2ESO/materias_2ESO.md` y que los apartados coinciden.
5. Busca qué archivos de `src/2ESO` se usan desde otros cursos.
6. Mira si el estilo tiene entorno de ampliación.
7. Localiza los comentarios de los `.tex` que citan saberes o criterios: en qué archivos están y con qué formato.

**Entrega:** informe breve en el chat, con discrepancias y dudas.

## [x] Fase A1 · Nueva estructura, solo mover

Antes de empezar, copia `materias_2ESO.md` y `criterios_que_faltan_2ESO.md` en `src/2ESO/_antes_del_reparto/`. Esa copia no se modifica.

1. [x] Crea los archivos de la nueva **UD 3, Mezclas y técnicas de separación** (`Unidad_3_Mezclas_Separacion.tex` y `Unit_3_Mixtures_Separation.tex`) con la UD 3 §1–2 y, a continuación, la UD 5 §2.
2. [x] Deja en `Unidad_3_Diversidad_Materia.tex` y `Unit_3_Diversity_of_Matter.tex` solo §3–4. Pasan a ser la **UD 4, El átomo y la tabla periódica**.
3. [x] Formulación pasa a ser la **UD 5**.
4. [x] Crea la **UD 6, Cambios y reacciones químicas**: coloca la UD 5 §1 al principio de los archivos de `Unidad_6_Reacciones_Quimicas.tex` y `Unit_6_Chemical_Reactions.tex`.
5. [x] Quita del principal los archivos de la antigua UD 5 cuando estén vacíos de contenido útil. No los borres.
6. [x] Reparte los ejercicios finales de las antiguas UD 3 y UD 5 entre las unidades nuevas, según su contenido.
7. [x] Corrige los títulos, la numeración y frases como «en la unidad anterior».
8. [x] Adapta los archivos del proyecto a la nueva estructura:
   - En los `.tex`, corrige el número de unidad en los comentarios y mueve los de cada apartado con su texto.
   - En `materias_2ESO.md`, reordena y renumera las fichas y las tablas resumen. No cambies todavía saberes ni criterios, salvo los de apartados movidos.
   - En `criterios_que_faltan_2ESO.md`, conserva el texto de las actividades y renuméralas según la tabla siguiente. Señala con «(principal)» las de la tabla final; las demás son opcionales.
   - En `materias.md`, crea la tabla **Estado del reparto** con las nueve unidades de 2.º y las diez de 3.º, todas como pendientes.

| Actividades actuales | UD nueva |
|---|---|
| 0.1, 0.2, 0.3, 1.1, 1.2, 1.3 | 1 |
| 2.1, 2.2, 2.3 | 2 |
| 3.1, 3.3, 5.1, 5.2, 5.3 | 3 |
| 3.2 | 4 |
| 4.1, 4.2, 4.3, 4.4 | 5 |
| 6.1, 6.2, 6.3 | 6 |
| 7.1, 7.2, 7.3 | 7 |
| 8.1, 8.2, 8.3 | 8 |
| 9.1, 9.2, 9.3 | 9 |

**Comprueba:** no se ha perdido ni duplicado ningún apartado, ejercicio ni figura.

## [x] Fase A2 · Unidades 1 y 2

**UD 1**
1. [x] Añade al principio el apartado **El método científico** (A.1). Parte del texto comentado en `Unit_1_Matter_Measurement.tex`: recupéralo en inglés y redacta la versión en español. Etapas: observación, pregunta, hipótesis, experimento y conclusión. Incluye un ejemplo cotidiano y la diferencia entre ciencia y pseudociencia.

**UD 2**
1. [x] Mantén la presión de un gas (§3.1) y explica de forma **cualitativa** qué ocurre al cambiar volumen o temperatura, a partir de §3.4 y con el modelo de partículas.
2. [x] Aparta en `leyes_gases` los apartados §3.2, §3.3, §3.5, §3.6, §3.7, §3.8 y el anexo §7.
3. [x] Mantén las curvas de calentamiento y enfriamiento. Si hay cálculos con calor latente, pásalos a ampliación.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase A3 · Unidades 3 y 4

**UD 3**
1. [x] Revisa que el texto enlace bien la clasificación de mezclas con las técnicas de separación.
2. [x] Mantén la concentración en g/L y porcentaje en masa con aplicación directa de la fórmula.

**UD 4**
1. [x] Mantén los modelos atómicos, Z y A, iones, isótopos sencillos y la organización de la tabla.
2. [x] No añadas configuración electrónica, masa molecular ni mol: son de 3.º.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase A4 · Unidades 5 y 6

**UD 5, Formulación con prefijos** (archivo único `Unit_4_nomenclature_EN_ES.tex`)
1. [x] Añade, antes de los óxidos, un apartado breve sobre **sustancias simples** (H₂, O₂, N₂, O₃, Fe, Na…) e **iones monoatómicos** (Na⁺, Ca²⁺, Cl⁻, S²⁻…), con ejercicios y soluciones, en las dos lenguas.
2. [x] Pasa **Hidróxidos** (§8) a ampliación, con sus ejercicios. Quítalos también del repaso final y de «Todo mezclado».
3. [x] Mantén solo la nomenclatura con prefijos. Los números de oxidación son de 3.º.

**UD 6, Cambios y reacciones químicas**
1. [x] Mantén la conservación de la masa y el ajuste muy sencillo por tanteo.
2. [x] Deja los factores de velocidad en nivel cualitativo.
3. [x] No añadas la ley de las proporciones definidas: es de 3.º.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase A5 · Unidades 7, 8 y 9

**UD 7, El movimiento**
1. [x] Aparta en `aceleracion` las gráficas velocidad-tiempo (§4.4) y la aceleración (§5 y §5.1).
2. [x] Deja en el libro una ampliación breve con la idea de aceleración y MRUA, sin ecuaciones de posición.

**UD 8, Las fuerzas**
1. [x] Aparta en `segunda_ley` los cálculos de §2.3. Deja un enunciado cualitativo: a más fuerza, más aceleración; a más masa, menos.
2. [x] Revisa §2.6 (seguridad vial): si hay cálculos con F = m·a, apártalos también.
3. [x] Mantén el cálculo del peso y, en §3, la relación entre fuerza y alargamiento con tabla y gráfica. Los cálculos con la constante elástica pasan a ampliación.
4. [x] Añade un recuadro o apartado corto con una experiencia de **imanes y brújula** (D.4).

**UD 9, La energía**
1. [x] Aparta en `electricidad` los apartados §4.2, §4.3 y §4.4.
2. [x] Mantén el ahorro energético (§7). Si algún cálculo usa magnitudes eléctricas ya retiradas, simplifícalo con datos en kWh.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase A6 · Revisión de los archivos de 2.º

Los archivos ya se han actualizado tema a tema. Aquí se comprueban en conjunto; no se rehacen.

1. [x] Recorre el libro compilado y contrasta cada apartado con `src/2ESO/materias_2ESO.md`. Corrige lo que no coincida.
2. [x] Comprueba que los recuentos y las tablas resumen cuadran con las fichas de las unidades.
3. [x] Compara el resultado con la tabla «Estructura final de 2.º» y avisa de las diferencias.
4. [x] Recalcula en `criterios_que_faltan_2ESO.md` los criterios que faltan. Si alguno queda sin actividad, indícalo; no inventes una nueva.

## [x] Fase A7 · Revisión final de 2.º

- [x] El libro compila en las dos lenguas, sin errores nuevos.
- [x] Hay nueve unidades en orden, más la UD 0 inicial.
- [x] Cada apartado del inventario inicial está en el libro, en ampliación o en `_desde_2ESO`.
- [x] No quedan ejercicios de contenidos retirados.
- [x] Las soluciones corresponden a sus ejercicios.
- [x] Los 15 criterios figuran al menos en dos unidades en «Criterios que se evalúan».
- [x] Los comentarios de los `.tex` sobre saberes y criterios coinciden con `materias_2ESO.md`, en las dos lenguas.
- [x] Los enlaces de `materias.md` funcionan y las nueve unidades de 2.º constan como terminadas.

---

# PARTE B · 3.º DE ESO

Requisito: parte A terminada y `src/3ESO/_desde_2ESO/` con los cuatro temas. Si falta alguno, avisa y para.

## Estructura final de 3.º

99 sesiones (33 semanas × 3). Las actividades se citan con su número **actual** (el de `criterios_que_faltan_3ESO.md` antes del reparto). La columna «Procede de» usa la numeración actual de `materias_3ESO.md`: UD 1 Método científico, UD 2 Cinemática, UD 3 Dinámica, UD 4 Energía, UD 5 Sistemas materiales, UD 6 Átomo y tabla periódica, UD 7 Formulación, UD 8 Elementos y compuestos, UD 9 Reacciones químicas.

**Orden (cambios.md, 2026-12-20):** tras la UD 1 van todos los temas de química y después los de física.

| UD nueva | Procede de | Saberes | Criterios que se evalúan | Actividades y situaciones principales | Sesiones |
|---|---|---|---|---|---|
| 1. Método científico y medida | UD 1 | A.1, A.2, A.3, A.4, A.5, A.6 | 2.1, 2.2, 3.2, 3.3, 4.2 | 1.1; SA «¿Cuánta agua gastamos realmente?» | 6 |
| 2. Leyes de los gases y disoluciones | `leyes_gases` + UD 5 | A.5, A.6, B.1, B.2 | 1.2, 2.2, 3.1, 3.3, 5.1 | 5.1; SA «El laboratorio del suero casero» | 9 |
| 3. El átomo y el sistema periódico | UD 6 completa | A.7, B.3 | 1.1, 1.2, 4.2, 6.1, 6.2 | 6.2, 6.3; SA «Detectives atómicos» | 15 |
| 4. Formulación inorgánica | UD 7 (Formulación) | B.4, B.5 | 1.3, 3.2, 4.1 | F.4; SA «Lo que dice la etiqueta» | 9 |
| 5. Compuestos, mol y gases ideales | UD 8 completa | A.5, B.1, B.4 | 1.1, 1.2, 2.1, 3.1 | 7.1 | 9 |
| 6. Las reacciones químicas | UD 9 | E.1, E.2, E.3, E.4 | 1.2, 2.2, 2.3, 3.2, 6.2 | 8.1, 8.3 | 9 |
| 7. Cinemática | UD 2 | A.5, A.6, D.1 | 1.2, 1.3, 2.3, 3.1, 5.1 | 2.1; SA «Ruta segura al instituto» | 12 |
| 8. Fuerzas y leyes de Newton | UD 3 §1–4 | A.2, A.3, D.2, D.3, D.4 | 1.1, 1.2, 2.2, 3.1, 5.2 | 3.1; SA «Diseñamos una atracción de feria segura» | 12 |
| 9. Electricidad y magnetismo | UD 3 §5 + `electricidad` + texto nuevo | A.7, C.5, D.4 | 1.1, 1.2, 2.1, 4.1, 6.1 | 6.1, 3.2 | 9 |
| 10. La energía y su uso | UD 4 | A.6, C.1, C.2, C.3, C.4 | 1.1, 1.3, 2.3, 5.2, 6.2 | 4.1, 4.3; SA «¿Cuánto cuesta encender el instituto?» | 9 |

Trimestres: UD 1–4 (39 sesiones), UD 5–7 (30) y UD 8–10 (30).

**Decisiones cerradas. No las cambies:**

- La **configuración electrónica** se mantiene completa (UD 6 actual, nueva UD 3), no como ampliación.
- Los **gases ideales** se mantienen (UD 8 actual §6, nueva UD 5), junto con el **mol** y la **masa molar**, que son necesarios para usarlos.
- Los **hidróxidos** van en el tronco común de 3.º (cambios.md, 2026-12-20). La formulación ya es una unidad propia (`Unidad_7_Formulacion_ES_EN.tex` / `Unit_7_Nomenclature_EN_ES.tex`), con sustancias simples e iones (§5) e hidróxidos (§11).
- Las **leyes de los gases** (nueva UD 2) van antes que la cinemática y las fuerzas: el despeje de fórmulas que necesitan se da en la UD 1 (fase B2).

## [x] Fase B0 · Inventario, sin modificar nada

Igual que la fase A0, pero con el libro de 3.º. Comprueba además:

1. Desde dónde se incluye `inorganica_apuntes_3_ESO_claude_Libro.tex`. El principal de 4.º tiene su `\input` comentado.
2. En qué orden están las situaciones en `Situaciones_Aprendizaje.tex` y cómo se citan.
3. Que `src/3ESO/_desde_2ESO/` está completo.
4. Cómo están separadas física y química en los principales (partes, cabeceras) y qué hay que mover para poner la química detrás de la UD 1.

## [x] Fase B1 · Nueva estructura, solo mover

Antes de empezar, copia `materias_3ESO.md` y `criterios_que_faltan_3ESO.md` en `src/3ESO/_antes_del_reparto/`. Esa copia no se modifica.

1. [x] Crea `Unidad_10_Electricidad_Magnetismo.tex` y `Unit_10_Electricity_Magnetism_Libro.tex` (el número del nombre no es el de la unidad: regla 6). Mueve a ellos la UD 3 §5 (fuerza eléctrica) e incorpora el material de `electricidad`.
2. [x] Ordena el libro según la tabla final, en los dos principales: UD 1, después los cinco temas de química (UD 2–6) y al final los cuatro de física (UD 7–10). Si el libro está dividido en partes (física / química), cambia el orden de las partes y deja la UD 1 delante.
3. [x] Incorpora `leyes_gases` al principio de la unidad de sistemas materiales, que será la UD 2.
4. [x] Corrige títulos, numeración y referencias entre unidades (frases como «en la unidad anterior», «como vimos en cinemática»…).
5. [x] Reordena las situaciones de aprendizaje para que sigan las unidades nuevas, sin cambiar su texto.
6. [x] Adapta los archivos del proyecto a la nueva estructura:
   - En los `.tex`, corrige el número de unidad en los comentarios y mueve los de cada apartado con su texto.
   - En `materias_3ESO.md`, reordena y renumera las fichas y las tablas resumen. No cambies todavía saberes ni criterios, salvo los de apartados movidos.
   - En `criterios_que_faltan_3ESO.md`, conserva el texto de las actividades y renuméralas según la tabla siguiente. Señala con «(principal)» las de la tabla final; las demás son opcionales.
   - En `materias.md`, pon las diez unidades de 3.º de **Estado del reparto** en el orden nuevo.

| Actividades actuales | UD nueva |
|---|---|
| 1.1, 1.2, 1.3 | 1 |
| 5.1, 5.2, 5.3 | 2 |
| 6.2, 6.3 | 3 |
| F.1, F.2, F.3, F.4 | 4 |
| 7.1, 7.2, 7.3 | 5 |
| 8.1, 8.2, 8.3 | 6 |
| 2.1, 2.2, 2.3 | 7 |
| 3.1, 3.3 | 8 |
| 3.2, 6.1 | 9 |
| 4.1, 4.2, 4.3 | 10 |

## [x] Fase B2 · Unidades 1 y 2

**UD 1, Método científico y medida**
1. [x] Añade **normas de laboratorio** y pictogramas, partiendo de la UD 1 §6 de 2.º, y un apartado breve de **seguridad en la red** (A.4).
2. [x] Añade un apartado corto de **despeje de fórmulas**, partiendo de la UD 0 de 2.º. Lo usan ya las leyes de los gases de la UD 2.

**UD 2, Leyes de los gases y disoluciones**
1. [x] Empieza con un repaso de la teoría cinético-molecular, de media página.
2. [x] Mantén la escala Kelvin y las leyes de Boyle, Gay-Lussac y Charles, con gráficas y despejes.
3. [x] No incluyas aquí la ley de los gases ideales: va en la UD 5, después del mol.
4. [x] Añade **diluciones sencillas** si no están. Mantén concentración y curvas de solubilidad.
5. [x] Incluye un cuadro de repaso de las técnicas de separación (B.2).

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B3 · Unidades 3, 4 y 5

**UD 3, El átomo y el sistema periódico**
1. [x] Mantén la unidad completa, incluida la **configuración electrónica**.
2. [x] Añade un repaso de una página de los **modelos atómicos**: Dalton, Thomson, Rutherford y Bohr.
3. [x] Relaciona los electrones de valencia con el grupo y con los iones que forma cada elemento, si no está ya.
4. [x] Si la unidad habla de la carga eléctrica o de la electrización como algo ya visto, cámbialo: ahora la electricidad va después (UD 9).

**UD 4, Formulación inorgánica** (`Unidad_7_Formulacion_ES_EN.tex` y `Unit_7_Nomenclature_EN_ES.tex`; los cambios se hacen en las dos)
1. [x] Comprueba que tiene **sustancias simples** e **iones monoatómicos** (§5) y los **hidróxidos** en el tronco común (§11). Si falta algo, avisa: no se añade nada nuevo.
2. [x] Mantén óxidos, peróxidos, hidruros, combinaciones de hidrógeno con no metales, sales binarias e hidróxidos, con las dos nomenclaturas.
3. [x] Corrige las referencias a otras unidades (por ejemplo, a la tabla periódica, que ahora es la UD 3).

**UD 5, Compuestos, mol y gases ideales**
1. [x] Mantén todos los apartados: enlace, masa atómica y molecular, **mol**, **masa molar** y **gases ideales**.
2. [x] Al empezar los gases ideales, añade una referencia a las leyes de los gases de la UD 2.
3. [x] Añade un apartado de **propiedades y aplicaciones** de compuestos habituales (B.4), como agua, sal, amoniaco y dióxido de carbono.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B4 · Unidad 6, reacciones químicas

**UD 6, Las reacciones químicas**
1. [x] Empieza con un repaso de **cambios físicos y químicos** (E.1), de media página.
2. [x] Añade la **ley de las proporciones definidas** (E.3), con un ejemplo resuelto y ejercicios de proporcionalidad entre masas.
3. [x] **No aplicar esto** (no se ha aplicado: los cálculos con moles siguen en el tronco común): En «Cálculos con reacciones químicas» (§3), deja en el tronco común los cálculos por **proporcionalidad de masas**. Los que exijan moles pasan a ampliación.
4. [x] Añade un apartado de **química, medio ambiente y sociedad** (E.2): combustión, lluvia ácida y capa de ozono.
5. [x] Si la unidad usa la energía (reacciones exotérmicas y endotérmicas) como algo ya visto, cámbialo: ahora la energía va después (UD 10).

- [x] **Al terminar la unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B5 · Unidades 7 y 8

**UD 7, Cinemática**
1. [x] Mantén el MRU, las gráficas posición-tiempo y velocidad-tiempo y el cálculo de la **aceleración media**.
2. [x] Pasa a ampliación las ecuaciones del **MRUA** (§5.2) y sus ejercicios.
3. [x] Compara con `aceleracion` y aprovecha solo lo que no esté ya en el libro.

**UD 8, Fuerzas y leyes de Newton**
1. [x] Mantén la ley de Hooke, F = m·a, el peso y la suma de fuerzas en la misma dirección.
2. [x] Si hay fuerzas oblicuas con descomposición, pásalas a ampliación. (no hay: las fuerzas perpendiculares se suman con Pitágoras, sin descomponer, y se quedan)
3. [x] Comprueba si se trabaja el rozamiento. Si no, añade un apartado breve y cualitativo.
4. [x] Compara con `segunda_ley` y aprovecha solo lo que no esté repetido. Si faltan aplicaciones de seguridad vial, incorpóralas.

- [x] **Al terminar cada unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B6 · Unidad 9, electricidad y magnetismo

Orden de la unidad:

1. [x] **Electrización** por frotamiento, contacto e inducción, explicada con electrones (nuevo). Remite al modelo atómico de la UD 3.
2. [x] **Fuerza eléctrica:** atracción y repulsión. Si hay cálculos con la ley de Coulomb, pásalos a ampliación.
3. [x] **Magnetismo:** imanes, polos, brújula, experimento de Oersted y electroimán (nuevo).
4. [x] **Circuitos:** magnitudes eléctricas, ley de Ohm, serie y paralelo (de 2.º). Adapta los ejercicios al nivel de 3.º, con despejes.
5. [x] **Obtención de energía eléctrica:** generador, centrales y transporte, en una o dos páginas (nuevo).

Incluye ejercicios con solución en cada apartado nuevo y figuras sencillas en el estilo del libro.

- [x] **Al terminar la unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B7 · Unidad 10 y actividades

**UD 10, La energía y su uso**
1. [ ] Mantén §1 y explica la **conservación de la energía** de forma cualitativa, con ejemplos de transformación entre energía potencial y cinética.
2. [ ] Pasa a ampliación, con sus ejercicios, los apartados §2 a §7: trabajo, energía cinética, potencial y mecánica con fórmulas, y potencia mecánica.
3. [ ] Mantén el consumo doméstico (§8) y define ahí la **potencia eléctrica** y la energía en kWh.
4. [ ] Completa las fuentes de energía (§9) con el impacto ambiental y la **eólica en Castilla-La Mancha**. Puedes partir de la UD 9 de 2.º sin repetirla entera.
5. [ ] Completa calor y temperatura (§10) con equilibrio térmico, dilatación y aislamiento, sin fórmulas de calor.

**Actividades y situaciones de aprendizaje**
1. [ ] «La canica que rueda»: se decide si es MRU o MRUA por la forma de la gráfica, no con las ecuaciones.
2. [ ] «La pelota que pierde altura»: se comparan las alturas de cada bote en lugar de calcular la energía potencial.
3. [ ] «Émilie du Châtelet y la energía»: ampliación.
4. [ ] «La cal y el dióxido de carbono»: se mantiene, porque los hidróxidos ya son de tronco común en 3.º.
5. [ ] «¿Cuántas moléculas de agua se pierden?»: opcional en la UD 5.
6. [ ] Lleva los ajustes 1 a 5 también a `criterios_que_faltan_3ESO.md`.

- [ ] **Al terminar la unidad:** actualiza sus archivos del proyecto y los comentarios de sus `.tex` (regla 13).

## [x] Fase B8 · Archivos de 3.º y revisión final

1. [x] Revisa `src/3ESO/materias_3ESO.md` y `src/3ESO/criterios_que_faltan_3ESO.md` como en la fase A6. No los rehagas: ya se han actualizado tema a tema.
2. [x] Compáralos con la tabla «Estructura final de 3.º» y avisa de las diferencias.
3. [x] Comprueba:

- [x] El libro compila en las dos lenguas, sin errores nuevos.
- [x] Hay diez unidades en el orden de la tabla: UD 1, química (UD 2–6) y física (UD 7–10).
- [x] Configuración electrónica, mol, gases ideales e hidróxidos están en el tronco común.
- [x] Ninguna unidad da por visto un contenido que ahora va después (carga eléctrica, energía, fuerzas…).
- [x] No queda ningún ejercicio del tronco común que necesite un contenido de ampliación.
- [x] Todo el material de `_desde_2ESO` está usado o descartado con motivo. No borres la carpeta sin permiso.
- [x] Los 15 criterios figuran al menos en dos unidades en «Criterios que se evalúan».
- [x] 4.º sigue compilando igual que antes.
- [x] Los comentarios de los `.tex` sobre saberes y criterios coinciden con `materias_3ESO.md`, en las dos lenguas.
- [x] En `materias.md`, las diez unidades de 3.º constan como terminadas y los enlaces funcionan.

---

# PARTE C · OTROS PROYECTOS (OPCIONAL)

## [ ] Fase C1 · Libro de 4.º, solo informe

No modifiques nada. Indica qué apartados de 4.º repiten configuración electrónica, mol y gases ideales, para tratarlos como repaso. Señala también que falta la nomenclatura inorgánica (B.6), donde encajarían los hidróxidos.

## [ ] Fase C2 · Web y cuaderno de evaluación

Ejecútala desde el repositorio de cada aplicación (por ejemplo WebFyQ o el cuaderno de evaluación), después de cerrar el curso correspondiente.

1. [ ] Busca dónde se definen las unidades de 2.º y 3.º, y los criterios asociados a cada una. **No modifiques nada todavía.**
2. [ ] Presenta una tabla con la unidad actual, la unidad nueva y los archivos o datos afectados.
3. [ ] Avisa si el cambio de numeración afecta a notas, pruebas, rutas o enlaces ya guardados.
4. [ ] Espera el visto bueno. No cambies una base de datos con calificaciones del curso en marcha.
