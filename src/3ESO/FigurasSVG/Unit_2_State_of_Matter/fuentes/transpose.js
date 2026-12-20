// Builder of the "pass to the other side" figures (transposition) of the gas laws, ES/EN.
// Needs isolate.js or isolate_es.js loaded first (f, g, q, buildIsolate).
// lawProduct: a·b = c·d        (Boyle-Mariotte)
// lawFraction: a/b = c/d       (Gay-Lussac, Charles): first the denominators go across multiplying.
const m = x => `<span class="mv">${x}</span>`;
const TXT = {
    es: {
        write: (p, x) => `Escribe la ley. ${p} está <b>multiplicando</b> a ${g(x)}.`,
        pass: p => `${p} pasa al otro lado <b>dividiendo</b>.`,
        writeF: (b, d) => `Escribe la ley. ${b} y ${d} están <b>dividiendo</b>.`,
        cross: `Cada una pasa al otro lado <b>multiplicando</b> (en cruz).`,
        passF: (p, x) => `${p} está <b>multiplicando</b> a ${g(x)}: pasa al otro lado <b>dividiendo</b>.`,
    },
    en: {
        write: (p, x) => `Write the law. ${p} is <b>multiplying</b> ${g(x)}.`,
        pass: p => `${p} goes to the other side <b>dividing</b>.`,
        writeF: (b, d) => `Write the law. ${b} and ${d} are <b>dividing</b>.`,
        cross: `Each one goes to the other side <b>multiplying</b> (cross).`,
        passF: (p, x) => `${p} is <b>multiplying</b> ${g(x)}: it goes to the other side <b>dividing</b>.`,
    },
};
// eq: [[l1, l2], [r1, r2]] as products. For the unknown x at side s, index i: partner = other factor.
function isolateCard(eq, s, i, firstSteps, passText, lang) {
    const x = eq[s][i], p = eq[s][1 - i], other = eq[1 - s].join(' · ');
    const lhs = eq[0].map(t => t === x ? g(t) : t === p ? m(t) : t).join(' · ');
    const rhs = eq[1].map(t => t === x ? g(t) : t === p ? m(t) : t).join(' · ');
    const moved = f(other, m(p));
    const steps = firstSteps.concat([
        [passText(p, x), s === 0 ? `${g(x)} = ${moved}` : `${moved} = ${g(x)}`]]);
    return { goal: x, steps, result: `${g(x)} = ${f(other, p)}`, show: `${lhs} = ${rhs}` };
}
function lawProduct(lang, title, a, b, c, d, tip) {
    const T = TXT[lang], eq = [[a, b], [c, d]];
    const order = [[1, 1], [1, 0], [0, 1], [0, 0]];   // d, c, b, a
    buildIsolate(title, order.map(([s, i]) => {
        const x = eq[s][i], p = eq[s][1 - i];
        const k = isolateCard(eq, s, i, [], T.pass, lang);
        k.steps.unshift([T.write(p, x), k.show]);
        return k;
    }), tip);
}
function lawFraction(lang, title, a, b, c, d, tip) {
    const T = TXT[lang], eq = [[a, d], [c, b]];      // a·d = c·b
    const r = (t, x) => t === x ? g(t) : t;           // unknown in red
    const law = x => [T.writeF(b, d), `${f(r(a, x), m(r(b, x)))} = ${f(r(c, x), m(r(d, x)))}`];
    const cross = x => [T.cross, `${r(a, x)} · ${m(r(d, x))} = ${r(c, x)} · ${m(r(b, x))}`];
    const order = [[1, 0], [0, 1], [0, 0], [1, 1]];   // c, d, a, b
    buildIsolate(title, order.map(([s, i]) => isolateCard(eq, s, i, [law(eq[s][i]), cross(eq[s][i])], T.passF, lang)), tip);
}
