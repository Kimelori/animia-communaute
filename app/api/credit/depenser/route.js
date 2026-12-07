import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
// L'appli Animia appelle cette adresse pour payer 1 crédit un fond de la communauté. Gratuit pour les Pro et pour un fond déjà payé.
export async function POST(req) {
  const { cle, id } = await req.json().catch(() => ({}));
  if (typeof cle !== 'string' || cle.length < 10 || typeof id !== 'string' || !/^com-[a-z0-9-]{1,60}$/.test(id)) return Response.json({ ok: false, erreur: 'Requête invalide.' }, { status: 400 });
  const q = await db();
  const u = (await q`SELECT id, pro, credits FROM users WHERE cle = ${cle}`)[0];
  if (!u) return Response.json({ ok: false, erreur: 'Clé inconnue.' }, { status: 404 });
  if (u.pro) return Response.json({ ok: true, credits: u.credits });
  if ((await q`SELECT 1 FROM credit_prises WHERE user_id = ${u.id} AND fond_id = ${id}`).length) return Response.json({ ok: true, credits: u.credits });
  const r = await q`UPDATE users SET credits = credits - 1 WHERE id = ${u.id} AND credits > 0 RETURNING credits`;
  if (!r.length) return Response.json({ ok: false, erreur: 'Plus de crédit.' }, { status: 402 });
  await q`INSERT INTO credit_prises (user_id, fond_id) VALUES (${u.id}, ${id}) ON CONFLICT DO NOTHING`;
  return Response.json({ ok: true, credits: r[0].credits });
}
