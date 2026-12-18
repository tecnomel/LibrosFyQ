"""Mide en el PDF del libro la altura (cm) de cada solución -> alturas_soluciones.json

Uso (desde src/3ESO, con el libro recién compilado):
    python cuaderno/medir_soluciones.py ../../out/Libro_3_ESO_ENG.pdf
"""
import json, re, sys
from pathlib import Path
import fitz  # PyMuPDF

CM = 72 / 2.54
TOP, BOTTOM = 2.6 * CM, (29.7 - 2.3) * CM   # caja de texto de la página

doc = fitz.open(sys.argv[1])
heads = []      # (página, y, "c.n") de todos los rótulos «Exercise c.n»
for p in range(len(doc)):
    for b in doc[p].get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            m = re.match(r"\W*Exercise\s+(\d+\.\d+)", "".join(s["text"] for s in l["spans"]))
            if m:
                heads.append((p, l["bbox"][1], m[1]))

# Las soluciones van al final: empiezan en la ÚLTIMA aparición de 1.1
start = max(i for i, h in enumerate(heads) if h[2] == "1.1")
sols = heads[start:]

def bottom(p):
    """Último contenido de la página p dentro de la caja de texto."""
    ys = [b[3] for b in doc[p].get_text("blocks") if b[3] <= BOTTOM + 5]
    return max(ys, default=TOP)

res = {}
for i, (p, y, k) in enumerate(sols):
    if i + 1 < len(sols) and sols[i + 1][0] == p:
        h = sols[i + 1][1] - y
    else:
        h = bottom(p) - y
        if i + 1 < len(sols):
            q, yq = sols[i + 1][:2]
            h += sum(max(0, bottom(r) - TOP) for r in range(p + 1, q)) + max(0, yq - TOP)
    res[k] = round(h / CM, 1)

out = Path(__file__).with_name("alturas_soluciones.json")
out.write_text(json.dumps(res, indent=0), encoding="utf8")
print(len(res), "soluciones medidas")
