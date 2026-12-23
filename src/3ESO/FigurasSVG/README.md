# FigurasSVG (3.º ESO)

Figuras de 2.º ESO que el libro de 3.º usa desde el reparto de contenidos (fases B1-B5, 2026-12-20), y figuras propias de 3.º (fase B6).
Son **copias** de `src/2ESO/FigurasSVG/` con la misma estructura, de modo que las rutas de los `.tex`
(`FigurasSVG/Unit_x_Nombre/pdf/nombre.pdf`) funcionan igual desde `src/3ESO`.

| Carpeta | Figuras | Las usa |
|---|---|---|
| `Unit_0_Math_Tools/` | isolate_shortcut, denominator_up, hidden_numerator, axes_names, slope, power10_rules | Herramientas matemáticas, UD 0 (`Unidad_0_Herramientas_Matematicas.tex`, `Unit_0_Math_Tools_Libro.tex`). `slope` ya no se usa en 2.º y aquí tiene las flechas de los ejes más finas |
| `Unit_1_Matter_Measurement/` | lab_safety | Seguridad en el laboratorio, UD 1, fase B2 |
| `Unit_2_State_of_Matter/` | kelvin_scale, states_1_2, gas_laws, boyle_law, gay_lussac_law, charles_law, gas_law_method, `*_isolate`, `*_transpose` | Leyes de los gases (`Unidad_2_Sistemas_materiales.tex`, `Unit_2_Material_Systems_Libro.tex`) |
| `Unit_3_Diversity_of_Matter/` | atomic_models | Modelos atómicos, UD 3 (`Unidad_3_Tabla_periodica_atomo.tex`, `Unit_3_PT_Atom_Libro.tex`), fase B3 |
| `Unit_5_Change_of_Matter/` | changes_signs | Cambios físicos y químicos, UD 6 (`Unidad_6_Reacciones_quimicas.tex`, `Unit_6_Chemical_Reactions_Libro.tex`), fase B4 |
| `Unit_6_Chemical_Reactions/` | environment | Química y medio ambiente, UD 6, fase B4 |
| `Unit_7_Motion/` | acceleration, uarm_graphs | Cinemática, UD 7 (`Unidad_7_Cinematica.tex`, `Unit_7_Kinematics_Libro.tex`), fase B5 |
| `Unit_8_Forces/` | stopping_distance | Seguridad vial, UD 8 (`Unidad_8_Dinamica_fuerzas.tex`, `Unit_8_Dynamic_Forces_Libro.tex`), fase B5 |
| `Unit_9_Energy/` | circuit, ohm_law, series_parallel | Circuitos eléctricos (`Unidad_9_Electricidad_Magnetismo.tex`, `Unit_9_Electricity_Magnetism_Libro.tex`) |
| `Unit_9_Electricity/` | electrization, magnets, oersted_electromagnet, power_generation | **Propias de 3.º** (no son copias): electrización, magnetismo y obtención de la energía eléctrica, UD 9, fase B6. Franja de los títulos con el color de 3.º (ocre) |

Cada figura tiene su versión en inglés (`nombre`) y en español (`nombre_es`), en `fuentes/` (HTML), `pdf/` y `svg/`.
Para volver a exportar: `node exportar.mjs` (lo mismo que en 2.º ESO; ver `src/2ESO/FigurasSVG/README.md`).
La franja de los títulos tiene el color de 2.º ESO (`--libro` en `fuentes/style.css`).
