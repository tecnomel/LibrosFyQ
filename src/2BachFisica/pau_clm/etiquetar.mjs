// Pone \ejlabel{ej:UDn-NN} a los ejercicios de los ficheros Fisica2Bach_UDn_*_Ejercicios.tex que aún no lo tienen
// (numeración por orden de aparición; los que ya tienen etiqueta se respetan). Se ejecuta una vez; es idempotente.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LIBRO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const f of fs.readdirSync(LIBRO).filter(f => /^Fisica2Bach_UD\d_.*_Ejercicios\.tex$/.test(f))) {
  const ud = f.match(/UD(\d)/)[1];
  let n = 0;
  const lineas = fs.readFileSync(path.join(LIBRO, f), 'utf8').split('\n');
  const out = [];
  for (let i = 0; i < lineas.length; i++) {
    out.push(lineas[i]);
    const m = lineas[i].match(/^(\s*)\\begin\{exercise\}\s*$/);
    if (!m) continue;
    n++;
    if (/\\ejlabel/.test(lineas[i + 1] ?? '')) continue;
    out.push(`${m[1]}    \\ejlabel{ej:UD${ud}-${String(n).padStart(2, '0')}}`);
  }
  fs.writeFileSync(path.join(LIBRO, f), out.join('\n'));
  console.log(f, n);
}
