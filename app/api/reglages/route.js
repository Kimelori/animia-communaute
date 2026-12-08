import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { resoudre, codePour } from '@/lib/fluide';
export const dynamic = 'force-dynamic';

// Partage de réglages de fluide seuls (sans image) : le visiteur donne un nom et son code Animia.
export async function POST(req) {
  const u = await utilisateur();
  if (!u) return Response.json({ ok: false, erreur: 'Connecte-toi pour partager tes réglages.' }, { status: 401 });
  let f; try { f = await req.json(); } catch { return Response.json({ ok: false, erreur: 'Erreur serveur.' }, { status: 400 }); }
  const nom = String(f.nom || '').replace(/[<>&"]/g, '').trim().slice(0, 60);
  if (nom.length < 3) return Response.json({ ok: false, erreur: 'Donne un titre (3 caractères minimum).' }, { status: 400 });
  const o = await resoudre(String(f.code || '').trim());
  if (!o) return Response.json({ ok: false, erreur: 'Code de fluide introuvable : copie-le depuis Animia (réglages du fond → Fluide → Copier).' }, { status: 400 });
  const q = await db();
  const n = await q`SELECT count(*)::int AS n FROM reglages WHERE user_id = ${u.id} AND cree > now() - interval '1 day'`;
  if (n[0].n >= 10) return Response.json({ ok: false, erreur: 'Tu as déjà partagé 10 réglages aujourd’hui.' }, { status: 429 });
  const code = await codePour(o);
  if (!code) return Response.json({ ok: false, erreur: 'Erreur serveur.' }, { status: 500 });
  const id = crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  await q`INSERT INTO reglages (id, user_id, nom, code) VALUES (${id}, ${u.id}, ${nom}, ${code})`;
  return Response.json({ ok: true, code });
}
