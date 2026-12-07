import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { ouvrirSession } from '@/lib/auth';
import { redirige } from '@/lib/util';

export async function POST(req) {
  const f = await req.formData();
  const email = String(f.get('email') || '').trim().toLowerCase(), mdp = String(f.get('mdp') || '');
  const q = await db();
  const r = await q`SELECT id, mdp FROM users WHERE email = ${email}`;
  const ok = r[0] && (await bcrypt.compare(mdp, r[0].mdp));
  if (!ok) return redirige('/connexion?e=' + encodeURIComponent('E-mail ou mot de passe incorrect.'), req);
  await ouvrirSession(r[0].id);
  return redirige('/', req);
}
