import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { ouvrirSession } from '@/lib/auth';
import { redirige, nomOk, emailOk } from '@/lib/util';

export async function POST(req) {
  const f = await req.formData();
  const email = String(f.get('email') || '').trim().toLowerCase(), nom = String(f.get('nom') || '').trim(), mdp = String(f.get('mdp') || '');
  const err = (m) => redirige('/inscription?e=' + encodeURIComponent(m), req);
  if (!emailOk(email)) return err('Adresse e-mail invalide.');
  if (!nomOk(nom)) return err('Pseudo : 3 à 24 caractères (lettres, chiffres, - et _).');
  if (mdp.length < 8 || mdp.length > 100) return err('Mot de passe : 8 caractères minimum.');
  const q = await db();
  const hash = await bcrypt.hash(mdp, 10), cle = crypto.randomUUID().replace(/-/g, '');
  try {
    const r = await q`INSERT INTO users (email, nom, mdp, cle) VALUES (${email}, ${nom}, ${hash}, ${cle}) RETURNING id`;
    await ouvrirSession(r[0].id);
  } catch (e) {
    return err('Cet e-mail ou ce pseudo est déjà pris.');
  }
  return redirige('/', req);
}
