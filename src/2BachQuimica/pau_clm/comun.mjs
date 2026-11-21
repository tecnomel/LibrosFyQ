// Utilidades comunes: lectura de los ejercicios PAU del libro y comparación de textos.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { plano } from './tex.mjs';

export const AQUI = path.dirname(fileURLToPath(import.meta.url));
export const LIBRO = path.join(AQUI, '..');

export const FICH = {
  1: 'Quimica2Bach_UD1_Estructura_Atomica_Ejercicios.tex',
  2: 'Quimica2BAch_UD2_Tabla_Periodica_Ejercicios.tex',
  3: 'Quimica2Bach_UD3_Enlace_Quimica_Ejercicios.tex',
  4: 'Quimica2Bach_UD4_Termoquimica_Ejercicios.tex',
  5: 'Quimica2Bach_UD5_Cinetica_Quimica_Ejercicios.tex',
  6: 'Quimica2Bach_UD6_Equilibrio_Quimico_Ejercicios.tex',
  7: 'Quimica2Bach_UD7_Equilibrio_Acido_Base_Ejercicios.tex',
  8: 'Quimica2Bach_UD8_Reacciones_Redox_Ejercicios.tex',
  9: 'Quimica2Bach_UD9_Quimica_Organica_Ejercicios.tex',
};

/** Bloques \begin{exerciseEVAU}…\end{exerciseEVAU} de un fichero, con su posición y etiqueta. */
export function bloquesPAU(txt) {
  const res = [];
  const re = /\\begin\{exerciseEVAU\}[\s\S]*?\\end\{exerciseEVAU\}/g;
  let m;
  while ((m = re.exec(txt))) {
    const b = m[0];
    const lab = /\\ejlabel\{([^}]*)\}/.exec(b)?.[1] ?? null;
    const enun = b.split('\\begin{solu}')[0];
    res.push({ ini: m.index, fin: m.index + b.length, texto: b, label: lab, enun });
  }
  return res;
}

const SIN = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const VACIAS = new Set('los las del que una por con para como uno unos unas este esta estos estas sus son ser cual cuales sobre entre cada dos tres sea muy mas solo debe calcule calcula calcular indique indica razone razona justifique justifica explique explica datos dato siguiente siguientes respuesta apartado'.split(' '));

/** Tokens de un texto (LaTeX o marcado de WebFyQ): palabras de 3+ letras y números normalizados. */
export function tokens(s) {
  s = String(s);
  s = s.replace(/%.*$/gm, ' ');
  s = s.replace(/\\num\{([^}]*)\}/g, ' $1 ').replace(/\\qty\{([^}]*)\}\{[^}]*\}/g, ' $1 ');
  s = s.replace(/(\d)\{?[,.]\}?(\d)/g, '$1$2'); // 0,250 → 0250 ; 0.250 → 0250
  // fórmulas químicas: cada especie como un token (NH3 → nh3, Cr2O7^2- → cr2o7)
  s = s.replace(/\\(?:ch|ce)\{((?:[^{}]|\{[^{}]*\})*)\}/g, (m, b) => ' ' + b.replace(/\^\{?[\d+-]+\}?|[{}()\[\]]/g, '').replace(/[\s+\-=<>]+/g, ' ') + ' ');
  s = s.replace(/\\[a-zA-Z]+/g, ' ');
  s = SIN(s.toLowerCase());
  const t = s.match(/[a-zñ]+\d[a-z\d]*|[a-zñ]{3,}|\d+/g) ?? [];
  return t.filter(x => !VACIAS.has(x)).map(x => /^\d+$/.test(x) ? x.replace(/0+$/, '') || '0' : x);
}

export function similitud(a, b) {
  const A = new Set(a), B = new Set(b);
  let c = 0;
  for (const x of A) if (B.has(x)) c++;
  return { cont: c / Math.max(1, Math.min(A.size, B.size)), jac: c / Math.max(1, A.size + B.size - c) };
}

export function textoPregunta(q) { return plano([q.enunciado, (q.apartados ?? []).map(a => a?.texto ?? a), q.datos]); }

export const CONV = { o: 'ordinaria', e: 'extraordinaria', m: 'modelo', r: 'reserva' };
/** «2008-reserva-1» → { anio: 2008, c: 'r1', nombre: 'reserva 1', orden } */
export function convocatoria(ex) {
  const [anio, tipo, num] = ex.split('-');
  const c = tipo[0] + (num ?? '');
  const nombre = tipo === 'reserva' ? `reserva ${num}` : tipo;
  // orden dentro del año (más reciente primero): extraordinaria, ordinaria, reservas, modelo
  const orden = { e: 0, o: 1, r: 2, m: 3 }[tipo[0]] + (num ? +num / 10 : 0);
  return { anio: +anio, c, nombre, orden };
}
