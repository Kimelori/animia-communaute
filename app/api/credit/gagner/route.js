import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
export const dynamic = 'force-dynamic';
const MAX_JOUR = 5;      // crédits gagnables par jour et par compte
const MIN_SEC = 5;       // temps minimum entre le début et la fin de la pub (les pubs récompensées durent 5 à 30 s)

// POST { etape: 'debut' | 'fin' | 'test' } — le crédit n'est donné qu'après un « debut » enregistré par le serveur.
export async function POST(req) {
  const u = await utilisateur();
  if (!u) return Response.json({ ok: false, erreur: 'Connecte-toi pour gagner des crédits.' }, { status: 401 });
  const { etape } = await req.json().catch(() => ({}));
  const q = await db();
  await q`UPDATE users SET credit_gagnes = 0, credit_jour = (now() AT TIME ZONE 'Europe/Paris')::date WHERE id = ${u.id} AND (credit_jour IS NULL OR credit_jour <> (now() AT TIME ZONE 'Europe/Paris')::date)`;
  const lire = async () => (await q`SELECT credits, credit_gagnes, credit_debut, EXTRACT(EPOCH FROM (now() - credit_debut)) AS ecoule FROM users WHERE id = ${u.id}`)[0];
  let s = await lire();
  if (etape === 'test' && u.admin) { // l'administrateur peut se donner un crédit pour tester sans pub
    s = (await q`UPDATE users SET credits = credits + 1 WHERE id = ${u.id} RETURNING credits, credit_gagnes`)[0];
    return Response.json({ ok: true, credits: s.credits, restant: MAX_JOUR - s.credit_gagnes });
  }
  if (s.credit_gagnes >= MAX_JOUR) return Response.json({ ok: false, erreur: 'Tu as atteint la limite de ' + MAX_JOUR + ' crédits aujourd’hui. Reviens demain !' }, { status: 429 });
  if (etape === 'debut') {
    await q`UPDATE users SET credit_debut = now() WHERE id = ${u.id}`;
    return Response.json({ ok: true, credits: s.credits, restant: MAX_JOUR - s.credit_gagnes });
  }
  if (etape === 'fin') {
    if (!s.credit_debut || Number(s.ecoule) < MIN_SEC || Number(s.ecoule) > 900) return Response.json({ ok: false, erreur: 'Pub non validée. Réessaie.' }, { status: 400 });
    const r = await q`UPDATE users SET credits = credits + 1, credit_gagnes = credit_gagnes + 1, credit_debut = NULL WHERE id = ${u.id} AND credit_debut IS NOT NULL RETURNING credits, credit_gagnes`;
    if (!r.length) return Response.json({ ok: false, erreur: 'Pub non validée. Réessaie.' }, { status: 400 });
    return Response.json({ ok: true, credits: r[0].credits, restant: MAX_JOUR - r[0].credit_gagnes });
  }
  return Response.json({ ok: false, erreur: 'Requête invalide.' }, { status: 400 });
}
