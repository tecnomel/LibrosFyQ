// Lista resumida de las preguntas de un bloque:  node _sv.cjs ondas
const d = require("./pau.json");
const txt = x => x == null ? '' : typeof x === 'string' ? x : Array.isArray(x) ? x.map(txt).join(' ') : x.t === 'txt' ? x.v : x.t === 'fig' ? `[FIG ${x.id}]` : x.t ? (x.c || []).map(txt).join(' ') : Object.values(x).map(txt).join(' ');
for (const [k, e] of Object.entries(d)) for (const q of e.preguntas) {
  if (q.bloque !== process.argv[2]) continue;
  const s = (txt(q.enunciado) + ' || ' + txt(q.apartados)).replace(/\s+/g, ' ');
  console.log(`${k}#${q.n}: ${s.slice(0, +(process.argv[3] || 260))}`);
}
