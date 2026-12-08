// Réglages de fluide partageables : même format que l'appli Animia (code « ANIMIA-FLUIDE:… » = JSON en base64).
import { createHash, randomInt } from 'node:crypto';
import { db } from './db';

const CLES = ['fStyle', 'fCoul', 'fHex', 'fHex2', 'fHex3', 'fTaille', 'fForce', 'fDuree', 'fInt', 'fTourb', 'fDist', 'fVisc', 'fLueur', 'fReflet', 'fBrillance', 'fAberr', 'fFlott', 'fVentX', 'fVentY', 'fOpac', 'fIter', 'fRes', 'fNette'];

export function nettoyer(o) {
  const r = {};
  if (!o || typeof o !== 'object') return r;
  for (const k of CLES) {
    if (!(k in o)) continue;
    const v = o[k];
    if (k === 'fStyle' || k === 'fCoul') { if (typeof v === 'string' && /^[a-z]{1,20}$/.test(v)) r[k] = v; }
    else if (k.startsWith('fHex')) { if (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)) r[k] = v; }
    else if (typeof v === 'number' && Number.isFinite(v)) r[k] = Math.max(-1000, Math.min(1000, v));
  }
  return r;
}

// Texte collé par un visiteur → objet propre, ou null si le code n'est pas valide.
export function decoder(texte) {
  try {
    const m = /ANIMIA-FLUIDE:([A-Za-z0-9+/=]{8,4000})/.exec(String(texte || ''));
    if (!m) return null;
    const r = nettoyer(JSON.parse(Buffer.from(m[1], 'base64').toString('utf8')));
    return Object.keys(r).length ? r : null;
  } catch { return null; }
}

export const encoder = (o) => 'ANIMIA-FLUIDE:' + Buffer.from(JSON.stringify(nettoyer(o))).toString('base64');

// Code court (4 chiffres, plus si besoin) : le même réglage donne toujours le même code.
export async function codePour(o) {
  const n = nettoyer(o);
  if (!Object.keys(n).length) return null;
  const json = JSON.stringify(Object.fromEntries(Object.keys(n).sort().map((k) => [k, n[k]])));
  const hash = createHash('sha256').update(json).digest('hex');
  const q = await db();
  const ex = await q`SELECT code FROM fluides WHERE hash = ${hash}`;
  if (ex[0]) return ex[0].code;
  for (let long = 4; long <= 8; long++) {
    for (let essai = 0; essai < 25; essai++) {
      const code = String(randomInt(0, 10 ** long)).padStart(long, '0');
      const r = await q`INSERT INTO fluides (code, hash, data) VALUES (${code}, ${hash}, ${json}) ON CONFLICT DO NOTHING RETURNING code`;
      if (r[0]) return code;
      const dej = await q`SELECT code FROM fluides WHERE hash = ${hash}`; if (dej[0]) return dej[0].code;
    }
  }
  return null;
}
export async function reglagesDe(code) {
  const c = String(code || '').trim();
  if (!/^\d{4,8}$/.test(c)) return null;
  const q = await db();
  const r = await q`SELECT data FROM fluides WHERE code = ${c}`;
  try { const o = r[0] ? nettoyer(JSON.parse(r[0].data)) : null; return o && Object.keys(o).length ? o : null; } catch { return null; }
}
// Un code court OU un long code « ANIMIA-FLUIDE:… » → réglages propres (ou null).
export async function resoudre(texte) {
  const t = String(texte || '').trim();
  if (/^\d{4,8}$/.test(t)) return reglagesDe(t);
  return decoder(t);
}
