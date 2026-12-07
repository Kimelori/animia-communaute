import { del } from '@vercel/blob';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { redirige } from '@/lib/util';

export async function POST(req) {
  const u = await utilisateur();
  if (!u?.admin) return new Response('Interdit', { status: 403 });
  const f = await req.formData();
  const id = String(f.get('id') || ''), action = String(f.get('action') || '');
  const q = await db();
  if (action === 'valider') await q`UPDATE fonds SET statut = 'valide' WHERE id = ${id}`;
  else if (action === 'premium') await q`UPDATE fonds SET statut = 'valide', premium = TRUE WHERE id = ${id}`;
  else if (action === 'gratuit') await q`UPDATE fonds SET premium = FALSE WHERE id = ${id}`;
  else if (action === 'refuser' || action === 'supprimer') {
    const r = await q`DELETE FROM fonds WHERE id = ${id} RETURNING image, apercu`;
    if (r[0]) await del([r[0].image, r[0].apercu]).catch(() => {});
  }
  return redirige('/admin', req);
}
