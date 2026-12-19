"""Regenera los datos de currículo de 2.º ESO a partir de las tablas de apartados de materias_2ESO.md.

La fuente de verdad son las tablas «Apartado | Saberes | Criterios» de cada ficha (sección 5).
A partir de ellas se rehacen:
  - en cada ficha: «Saberes básicos», «Criterios de evaluación» y «Criterios que faltan»;
  - las secciones 1 (situación), 2 y 3 («temas: …»), 6 y 7 (tablas resumen);
  - la cabecera «CURRÍCULO DE 2.º ESO» de los .tex de cada unidad (bloque entre las dos primeras
    líneas «% ====…»).
La sección 4 (descriptores) no depende de las unidades. La sección 8 y la columna «Solo en parte» de la
sección 1 se escriben a mano (la columna se lee de las líneas «(en parte)» de la sección 8).

Uso (desde src/2ESO):  python curriculo_2ESO.py            -> comprueba, no escribe
                       python curriculo_2ESO.py --escribir -> actualiza el .md y las cabeceras
"""
import re
import sys
import textwrap

MD = 'materias_2ESO.md'
SEP = '% ' + '=' * 88


def leer(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read()


def escribir(path, texto):
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(texto)


def codigos_orden(c):
    return tuple(int(x) if x.isdigit() else x for x in re.split(r'\.', c))


class Curriculo:
    def __init__(self, md):
        self.md = md
        s2 = self.seccion(2)
        s3 = self.seccion(3)
        self.saberes = {m[0]: re.sub(r'\s*\*\(.*?\)\*\s*$', '', m[1]).strip()
                        for m in re.findall(r'^- \*\*([A-E]\.\d)\*\* (.+)$', s2, re.M)}
        self.criterios = {m[0]: re.sub(r'\s*\*\(.*?\)\*\s*$', '', m[1]).strip()
                          for m in re.findall(r'^- \*\*(\d\.\d)\*\* (.+)$', s3, re.M)}
        self.saber_corto = dict(re.findall(r'^\| \*\*([A-E]\.\d)\*\* (.+?) \|', self.seccion(7), re.M))
        self.crit_corto = dict(re.findall(r'^\| \*\*(\d\.\d)\*\* (.+?) \|', self.seccion(6), re.M))
        self.unidades = self.leer_unidades()

    def seccion(self, n):
        m = re.search(r'^## %d\. .*?(?=^## \d+\. |\Z)' % n, self.md, re.M | re.S)
        return m.group(0)

    def leer_unidades(self):
        uds = []
        for bloque in re.split(r'^(?=### UD )', self.seccion(5), flags=re.M)[1:]:
            cab = re.match(r'### UD (\d+)\. (.+)', bloque)
            filas = []
            for l in bloque.splitlines():
                m = re.match(r'^\| (?:&emsp;)?(\*\*)?(\d+(?:\.\d+)*)\.? (.+?)(?:\*\*)? \| (.*?) \| (.*?) \|$', l)
                if m:
                    filas.append(dict(num=m.group(2), titulo=m.group(3).rstrip('*'),
                                      saberes=[x.strip() for x in m.group(4).split(',') if x.strip()],
                                      criterios=[x.strip() for x in m.group(5).split(',') if x.strip()]))
            archivos = re.findall(r'`([^`]+\.tex)`', re.search(r'^Archivos: .*$', bloque, re.M).group(0))
            uds.append(dict(n=int(cab.group(1)), titulo=cab.group(2).strip(), archivos=archivos,
                            filas=filas, bloque=bloque))
        return uds

    # ---- cálculos ----
    @staticmethod
    def union(ud, clave):
        return sorted({c for f in ud['filas'] for c in f[clave]}, key=codigos_orden)

    def faltan(self, ud):
        dentro = set(self.union(ud, 'criterios'))
        return [c for c in sorted(self.criterios, key=codigos_orden) if c not in dentro]

    def temas(self, codigo, clave):
        return [str(u['n']) for u in self.unidades if codigo in self.union(u, clave)]

    # ---- ficha del .md ----
    def ficha(self, ud):
        b = ud['bloque']
        sab = '\n'.join(f'- **{c}**: {self.saberes[c]}' for c in self.union(ud, 'saberes'))
        cri = '\n'.join(f'- **{c}** {self.crit_corto[c]}' for c in self.union(ud, 'criterios'))
        b = re.sub(r'(\*\*Saberes básicos\*\*\n\n).*?(\n\n\*\*Criterios de evaluación\*\*)',
                   lambda m: m.group(1) + sab + m.group(2), b, flags=re.S)
        b = re.sub(r'(\*\*Criterios de evaluación\*\*\n\n).*?(\n\n\*\*Criterios que faltan\*\*)',
                   lambda m: m.group(1) + cri + m.group(2), b, flags=re.S)
        b = re.sub(r'(\*\*Criterios que faltan\*\*: ).*', lambda m: m.group(1) + ', '.join(self.faltan(ud)), b)
        return b

    # ---- cabecera de los .tex ----
    def apartados(self, ud, codigo, clave):
        return [f['num'] for f in ud['filas'] if codigo in f[clave]]

    @staticmethod
    def envolver(codigo, texto):
        return textwrap.fill(texto, width=110, initial_indent=f'%   {codigo:<4} ',
                             subsequent_indent='%        ', break_on_hyphens=False, break_long_words=False)

    def cabecera(self, ud):
        l = [SEP,
             f'% CURRÍCULO DE 2.º ESO (LOMLOE, Castilla-La Mancha) · Unidad {ud["n"]}. {ud["titulo"]}',
             '% Los códigos están definidos en el materias_2ESO.md de esta carpeta. Los \\subsubsection comparten los de su apartado.',
             '%', '% SABERES BÁSICOS QUE SE VEN EN ESTE TEMA']
        for c in self.union(ud, 'saberes'):
            l.append(self.envolver(c, f'{self.saberes[c]} [Apartados: {", ".join(self.apartados(ud, c, "saberes"))}]'))
        l += ['%', '% CRITERIOS DE EVALUACIÓN QUE SE PUEDEN EVALUAR EN ESTE TEMA']
        for c in self.union(ud, 'criterios'):
            l.append(self.envolver(c, f'{self.criterios[c]} [Apartados: {", ".join(self.apartados(ud, c, "criterios"))}]'))
        l += ['%', '% Los criterios que faltan y las actividades para trabajarlos están en criterios_que_faltan_2ESO.md.', SEP]
        return '\n'.join(l)

    # ---- secciones generales ----
    def tabla(self, n, codigos, cortos, clave):
        nums = [u['n'] for u in self.unidades]
        sec = self.seccion(n)
        cab = '| ' + sec.split('\n| ')[1].split(' | ')[0] + ' | ' + ' | '.join(map(str, nums)) + ' |'
        lin = '|---|' + ':-:|' * len(nums)
        filas = []
        for c in codigos:
            marcas = ''.join(' ✓ |' if c in self.union(u, clave) else '  |' for u in self.unidades)
            filas.append(f'| **{c}** {cortos[c]} |' + marcas)
        return cab, lin, filas

    def regenerar_md(self):
        md = self.md
        # fichas
        for ud in self.unidades:
            md = md.replace(ud['bloque'], self.ficha(ud))

        # secciones 2 y 3: (temas: …)
        def temas_txt(c, clave):
            t = self.temas(c, clave)
            return '*(ningún tema)*' if not t else f'*(temas: {", ".join(t)})*'

        def sub_temas(sec_n, patron, clave):
            nonlocal md
            sec = self.seccion_de(md, sec_n)
            nueva = re.sub(patron, lambda m: f'{m.group(1)} {temas_txt(m.group(2), clave)}', sec, flags=re.M)
            md = md.replace(sec, nueva)

        sub_temas(2, r'^(- \*\*([A-E]\.\d)\*\* .+?)\s*\*\(.*?\)\*$', 'saberes')
        sub_temas(3, r'^(- \*\*(\d\.\d)\*\* .+?)\s*\*\(.*?\)\*$', 'criterios')

        # secciones 6 y 7
        for n, cods, cortos, clave in ((6, self.crit_corto, self.crit_corto, 'criterios'),
                                       (7, self.saber_corto, self.saber_corto, 'saberes')):
            sec = self.seccion_de(md, n)
            cab, lin, filas = self.tabla(n, list(cods), cortos, clave)
            vieja = re.search(r'^\|.*\|\n(?:^\|.*\|\n?)+', sec, re.M).group(0)
            md = md.replace(sec, sec.replace(vieja, '\n'.join([cab, lin] + filas) + '\n'))

        # sección 1
        en_parte = re.findall(r'^- \*\*([A-E]\.\d) \(en parte\)\*\*', self.seccion_de(md, 8), re.M)
        cri_si = [c for c in sorted(self.criterios, key=codigos_orden) if self.temas(c, 'criterios')]
        cri_no = [c for c in sorted(self.criterios, key=codigos_orden) if not self.temas(c, 'criterios')]
        sab_todos = sorted(self.saberes, key=codigos_orden)
        sab_si = [c for c in sab_todos if self.temas(c, 'saberes') and c not in en_parte]
        sab_parte = [c for c in sab_todos if self.temas(c, 'saberes') and c in en_parte]
        sab_no = [c for c in sab_todos if not self.temas(c, 'saberes')]

        def celda(lista):
            return f'{len(lista)}: {", ".join(lista)}' if lista else '—'

        sec1 = self.seccion_de(md, 1)
        nueva1 = re.sub(r'^\| \*\*Criterios\*\* \((\d+)\) \|.*$',
                        lambda m: f'| **Criterios** ({m.group(1)}) | {celda(cri_si)} | — | {celda(cri_no)} |', sec1, flags=re.M)
        nueva1 = re.sub(r'^\| \*\*Saberes\*\* \((\d+)\) \|.*$',
                        lambda m: f'| **Saberes** ({m.group(1)}) | {celda(sab_si)} | {celda(sab_parte)} | {celda(sab_no)} |', nueva1, flags=re.M)
        md = md.replace(sec1, nueva1)
        return md

    @staticmethod
    def seccion_de(md, n):
        return re.search(r'^## %d\. .*?(?=^## \d+\. |\Z)' % n, md, re.M | re.S).group(0)

    def regenerar_tex(self, archivo, ud):
        t = leer(archivo)
        nl = '\r\n' if '\r\n' in t else '\n'
        t2 = t.replace('\r\n', '\n')
        m = re.match(r'(% =+\n% CURRÍCULO DE 2\.º ESO.*?\n% =+)', t2, re.S)
        if not m:
            return None
        t2 = self.cabecera(ud) + t2[m.end():]
        return t2.replace('\n', nl)


CF = 'criterios_que_faltan_2ESO.md'


def regenerar_cf(c, texto):
    """criterios_que_faltan: lista «no aparecen en ningún tema», tabla «Resumen» y «Criterios que faltan» de cada UD."""
    nl = '\r\n' if '\r\n' in texto else '\n'
    t = texto.replace('\r\n', '\n')
    ninguno = [k for k in sorted(c.criterios, key=codigos_orden) if not c.temas(k, 'criterios')]
    lista = '\n'.join(f'- **{k}** {c.criterios[k]}' for k in ninguno) or '- Ninguno: todos los criterios aparecen en algún tema.'
    t = re.sub(r'(## Criterios que no aparecen en ningún tema\n\n).*?(\n\n)', lambda m: m.group(1) + lista + m.group(2), t, count=1, flags=re.S)
    filas = '\n'.join(f'| UD {u["n"]}. {u["titulo"]} | {", ".join(c.faltan(u))} |' for u in c.unidades)
    t = re.sub(r'(## Resumen\n\n\| Tema \| Criterios que faltan en el libro \|\n\|---\|---\|\n)(?:\|.*\|\n)+',
               lambda m: m.group(1) + filas + '\n', t, count=1)
    for u in c.unidades:
        lst = '\n'.join(f'- **{k}** {c.crit_corto[k]}' for k in c.faltan(u))
        t = re.sub(r'(## UD %d\. [^\n]*\n\n\*\*Criterios que faltan\*\*\n\n)(?:- .*\n)+' % u['n'],
                   lambda m: m.group(1) + lst + '\n', t, count=1)
    return t.replace('\n', nl)


def main():
    escribir_cambios = '--escribir' in sys.argv
    c = Curriculo(leer(MD))
    md_nuevo = c.regenerar_md()
    cambios = []
    if md_nuevo != c.md:
        cambios.append(MD)
        if escribir_cambios:
            escribir(MD, md_nuevo)
    c = Curriculo(md_nuevo)
    cf_viejo = leer(CF)
    cf_nuevo = regenerar_cf(c, cf_viejo)
    if cf_nuevo != cf_viejo:
        cambios.append(CF)
        if escribir_cambios:
            escribir(CF, cf_nuevo)
    for ud in c.unidades:
        for a in ud['archivos']:
            nuevo = c.regenerar_tex(a, ud)
            if nuevo is None:
                print(f'  aviso: {a} no tiene cabecera CURRÍCULO')
                continue
            if nuevo != leer(a):
                cambios.append(a)
                if escribir_cambios:
                    escribir(a, nuevo)
    print(('Actualizados: ' if escribir_cambios else 'Cambiarían: ') + (', '.join(cambios) or 'ninguno'))


if __name__ == '__main__':
    main()
