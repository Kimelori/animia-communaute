import { del } from '@vercel/blob';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { redirige } from '@/lib/util';

// Un membre supprime son propre fond (l'admin peut supprimer n'importe lequel).
export async function POST(req) {
  const u = await utilisateur();
  if (!u) return redirige('/connexion', req);
  const f = await req.formData();
  const id = String(f.get('id') || '');
  const q = await db();
  const r = u.admin
    ? await q`DELETE FROM fonds WHERE id = ${id} RETURNING image, apercu`
    : await q`DELETE FROM fonds WHERE id = ${id} AND user_id = ${u.id} RETURNING image, apercu`;
  if (r[0]) {
    await q`DELETE FROM likes WHERE fond_id = ${id}`;
    await del([r[0].image, r[0].apercu]).catch(() => {});
  }
  return redirige('/u/' + encodeURIComponent(u.nom), req);
}
