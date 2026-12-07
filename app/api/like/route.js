import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { redirige } from '@/lib/util';

export async function POST(req) {
  const u = await utilisateur();
  const f = await req.formData();
  const id = String(f.get('id') || '');
  if (!u) return redirige('/connexion', req);
  const q = await db();
  const ex = await q`SELECT 1 FROM likes WHERE user_id = ${u.id} AND fond_id = ${id}`;
  if (ex.length) await q`DELETE FROM likes WHERE user_id = ${u.id} AND fond_id = ${id}`;
  else await q`INSERT INTO likes (user_id, fond_id) SELECT ${u.id}, ${id} WHERE EXISTS (SELECT 1 FROM fonds WHERE id = ${id} AND statut = 'valide')`;
  return redirige('/fond/' + encodeURIComponent(id), req);
}
