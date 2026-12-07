// Moteur de traduction (même principe que l'appli) : clé = texte français, {x} = valeur variable.
export const LANGS = { fr: 'Français', en: 'English', es: 'Español', de: 'Deutsch', it: 'Italiano', pt: 'Português' };
export const detect = (h) => {
  for (const part of String(h || '').split(',')) { const c = part.trim().slice(0, 2).toLowerCase(); if (LANGS[c]) return c; }
  return /^\s*$/.test(h || '') ? 'fr' : 'en';
};
export function makeTr(dict) {
  const D = dict || {}, P = [];
  for (const k of Object.keys(D)) {
    if (!/\{\w+\}/.test(k)) continue;
    const names = [];
    const src = k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{(\w+)\}/g, (_, n) => { names.push(n); return /^[nab]$/.test(n) ? '(\\d+)' : '(.+?)'; });
    P.push({ re: new RegExp('^' + src + '$', 's'), names, out: D[k], len: k.length });
  }
  P.sort((a, b) => b.len - a.len);
  const tr = (s, d = 0) => {
    if (typeof s !== 'string' || !s || d > 4) return s;
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (const p of P) { const m = p.re.exec(s); if (m) { let o = p.out; p.names.forEach((n, i) => { o = o.split('{' + n + '}').join(tr(m[i + 1], d + 1)); }); return o; } }
    return s;
  };
  return tr;
}
