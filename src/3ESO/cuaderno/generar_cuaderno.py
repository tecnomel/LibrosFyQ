"""Genera Student_notebook.tex a partir de las unidades del libro de 3.º ESO (inglés).

Uso (desde src/3ESO):  python cuaderno/generar_cuaderno.py
OJO: sobrescribe Student_notebook.tex. Los espacios se ajustan aquí, en MANUAL.
"""
import json, re
from pathlib import Path

AQUI = Path(__file__).parent
LIBRO = AQUI.parent
ALTURAS = json.loads((AQUI / "alturas_soluciones.json").read_text(encoding="utf8"))

CAPITULOS = [  # título, cabecera, fichero, n.º de ejercicios esperado
    ("Scientific Work", "cabecera_U1_metodo_cientifico", "Unit_1_Scientific_Method_Libro", 18),
    ("Kinematic", "cabecera_U2_cinematica", "Unit_2_Kinematics_Libro", 30),
    ("Dynamic", "cabecera_U3_dinamica", "Unit_3_Dynamic_Forces_Libro", 30),
    ("Energy", "cabecera_U4_energia", "Unit_4_Energy_Libro", 33),
    ("Material Systems", "cabecera_U5_sistemas_materiales", "Unit_5_Material_Systems_Libro", 14),
    ("Atom and the Periodic Table (PT)", "cabecera_U6_atomo_tp", "Unit_6_PT_Atom_Libro", 27),
    ("Nomenclature", "cabecera_formulacion", "inorganica_apuntes_3_ESO_claude_Libro", 2),
    ("Elements and Compounds", "cabecera_U7_elementos_compuestos", "Unit_7_Elements_Compounds_Libro", 29),
    ("Chemical Reactions", "cabecera_U8_reacciones", "Unit_8_Chemical_Reactions_Libro", 26),
]

# Espacios (cm) puestos a mano: ejercicios sin solución en el libro, con
# solución mucho más larga de lo que escribe un alumno, o gráficas y esquemas.
MANUAL = {
    "1.12": 20, "1.13": 8, "1.14": 15, "1.15": 16, "1.16": 18, "1.17": 10, "1.18": 12,
    "2.1": 6, "2.2": 4.5, "2.3": 7, "2.9": 10, "2.15": 14, "2.16": 6, "2.17": 18, "2.18": 14, "2.30": 20,
    "3.20": 6, "3.21": 6, "3.22": 10, "3.23": 9, "3.24": 8, "3.25": 10, "3.26": 10,
    "3.27": 10, "3.28": 7, "3.29": 12, "3.30": 20,
    "4.32": 12, "4.33": 10, "5.13": 14, "5.14": 14,
    "6.1": 5, "6.2": 6, "6.3": 5, "6.4": 6, "6.5": 12, "6.6": 10, "6.7": 10, "6.8": 4.5,
    "6.9": 8, "6.10": 6, **{f"6.{i}": 5.5 for i in range(11, 18)},
    **{f"6.{i}": 7 for i in range(18, 23)},
    "6.23": 12, "6.24": 8, "6.25": 8, "6.26": 14, "6.27": 12,
    **{f"8.{i}": 10 for i in range(18, 23)}, **{f"8.{i}": 8 for i in range(25, 30)},
    "9.8": 8, "9.9": 12, "9.11": 8, "9.14": 8, "9.15": 10, "9.16": 8, "9.26": 14,
}
MIN, MAX = 4.5, 20


def espacio(k):
    """cm de espacio: solución + 20 % + 1,5 cm; a partir de 10 cm crece más despacio."""
    if k in MANUAL:
        return MANUAL[k]
    h = ALTURAS[k]
    s = 1.2 * min(h, 10) + 1.5 + 0.35 * max(0, h - 10)
    return min(MAX, max(MIN, round(2 * s) / 2))


def leer(fichero):
    """Texto de la unidad sin las líneas/colas comentadas."""
    out = []
    for l in (LIBRO / f"{fichero}.tex").read_text(encoding="utf8").splitlines():
        n = re.sub(r"(?<!\\)%.*", "", l)
        if n.strip() or not l.strip():
            out.append(n.rstrip())
    return "\n".join(out)


def sangrar(t, n=4):
    ls = [l for l in t.split("\n") if l.strip()]
    quita = min((len(l) - len(l.lstrip()) for l in ls), default=0)
    return "\n".join(" " * n + l[quita:] for l in ls)


def enunciado(c):
    c = re.sub(r"\\begin\{solu\}.*?\\end\{solu\}", "", c, flags=re.S)
    c = re.sub(r"\\ifdefined\\LibroENG(.*?)\\else.*?\\fi", r"\1", c, flags=re.S)
    c = re.sub(r"\\label\{.*?\}", "", c)
    if c.strip().startswith(r"\begin{enumerate}"):  # que el apartado a) no quede junto al rótulo
        return "    \\phantom{a}\n" + sangrar(c)
    return sangrar(c)


def tabla_formulacion(t, etiqueta):
    r = re.search(r"\\begin\{longtable\}(?:(?!\\begin\{longtable\}).)*?\\label\{" + etiqueta
                  + r"\}.*?\\end\{longtable\}", t, re.S)[0]
    r = re.sub(r"\\rojo\{(\\ch\{\})?\}", "", r)
    # línea fina entre filas, para escribir encima
    r = re.sub(r"(\\myorder\{\}.*?)\\\\(\[3pt\])?[ ]*$", r"\1\\\\ \\filafina", r, flags=re.M)
    return r


sal = [(AQUI / "preambulo.tex").read_text(encoding="utf8").rstrip()]
for c, (titulo, cab, fich, esperado) in enumerate(CAPITULOS, 1):
    t = leer(fich)
    sal.append(f"\n%{'-' * 70}\n%   CHAPTER {c}\n%{'-' * 70}\n"
               f"    \\chapterimage{{Images/portada_cabeceras/{cab}}}\n    \\chapter{{{titulo}}}\n")
    if c == 7:
        sal.append("    \\newgeometry{top=1.5cm, bottom=1cm, left=1cm, right=1cm}\n    \\pagestyle{empty}\n"
                   "    \\begin{landscape}")
    ejs = list(re.finditer(r"\\begin\{exercise\}(.*?)\\end\{exercise\}", t, re.S))
    assert len(ejs) == esperado, (fich, len(ejs))
    previo = 0
    for n, m in enumerate(ejs, 1):
        k = f"{c}.{n}"
        if c == 1 and n >= 13:  # estos ejercicios solo se entienden con su título
            sal.append("    \\Needspace{13cm}")  # que el título no se quede solo a pie de página
            for s, tit in re.findall(r"\\((?:sub)?section)\{(.*?)\}", t[previo:m.start()]):
                if tit != "Vocabulary":
                    sal.append(f"    \\{s}*{{{tit}}}\n")
        previo = m.end()
        e = f"% --- Exercise {k} ---\n\\begin{{exercise}}\n{enunciado(m[1])}\n\\end{{exercise}}\n"
        if c == 7:
            tab = ["tab:compuestos_binarios", "tab:binary_compounds"][n - 1]
            e += "\\setcounter{numeroformula}{0}\n" + tabla_formulacion(t, tab)
            if n == 1:
                e += "\n\\newpage\n"
        else:
            e += f"\\answerspace{{{espacio(k):g}cm}}\n"
        sal.append("\n".join("    " + l if l else l for l in e.split("\n")))
    if c == 5:  # curvas de solubilidad que piden los dos últimos ejercicios
        fig = [f for f in re.findall(r"\\begin\{figure\}.*?\\end\{figure\}", t, re.S)
               if "fig:curva_solubilidad" in f][0]
        sal.append("    \\clearpage\n" + sangrar(fig) + "\n")
    if c == 7:
        sal.append("    \\end{landscape}\n    \\restoregeometry\n    \\pagestyle{fancy}\n")
sal.append(r"""
%----------------------------------------------------------------------
%   PERIODIC TABLE
%----------------------------------------------------------------------
    \cleardoublepage
    \pagestyle{empty}
    \begin{landscape}
        \begin{figure}[H]
            \centering
            \includegraphics[scale=0.51]{images/SP_atomo/2_3_ESO_TP_EN}
            \caption*{Periodic Table of Elements}
        \end{figure}
    \end{landscape}

\end{document}""")
(LIBRO / "Student_notebook.tex").write_text("\n".join(sal) + "\n", encoding="utf8", newline="\n")
print("Student_notebook.tex:", sum(x[3] for x in CAPITULOS), "ejercicios")
