# FigurasSVG (3.º ESO)

Figuras de 2.º ESO que el libro de 3.º usa desde el reparto de contenidos (fase B1, 2026-12-20).
Son **copias** de `src/2ESO/FigurasSVG/` con la misma estructura, de modo que las rutas de los `.tex`
(`FigurasSVG/Unit_x_Nombre/pdf/nombre.pdf`) funcionan igual desde `src/3ESO`.

| Carpeta | Figuras | Las usa |
|---|---|---|
| `Unit_2_State_of_Matter/` | kelvin_scale, states_1_2, gas_laws, boyle_law, gay_lussac_law, charles_law, gas_law_method, `*_isolate`, `*_transpose` | Leyes de los gases (`Unidad_5_Sistemas_materiales.tex`, `Unit_5_Material_Systems_Libro.tex`) |
| `Unit_9_Energy/` | circuit, ohm_law, series_parallel | Circuitos eléctricos (`Unidad_10_Electricidad_Magnetismo.tex`, `Unit_10_Electricity_Magnetism_Libro.tex`) |

Cada figura tiene su versión en inglés (`nombre`) y en español (`nombre_es`), en `fuentes/` (HTML), `pdf/` y `svg/`.
Para volver a exportar: `node exportar.mjs` (lo mismo que en 2.º ESO; ver `src/2ESO/FigurasSVG/README.md`).
La franja de los títulos tiene el color de 2.º ESO (`--libro` en `fuentes/style.css`).
