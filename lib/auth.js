import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { db } from './db';

const NOM = 'animia_s';
const cle = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error('SESSION_SECRET manquant (16 caractères minimum)');
  return new TextEncoder().encode(s);
};

export async function ouvrirSession(id) {
  const jwt = await new SignJWT({ id }).setProtectedHeader({ alg: 'HS256' }).setExpirationTime('30d').sign(cle());
  (await cookies()).set(NOM, jwt, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 30 });
}
export async function fermerSession() { (await cookies()).delete(NOM); }

export async function utilisateur() {
  try {
    const t = (await cookies()).get(NOM)?.value;
    if (!t) return null;
    const { payload } = await jwtVerify(t, cle());
    const q = await db();
    const r = await q`SELECT id, email, nom, pro, cle FROM users WHERE id = ${payload.id}`;
    const u = r[0];
    if (!u) return null;
    u.admin = !!process.env.ADMIN_EMAIL && u.email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();
    if (u.admin && !u.pro) { await q`UPDATE users SET pro = TRUE WHERE id = ${u.id}`; u.pro = true; } // le propriétaire est toujours Pro
    return u;
  } catch { return null; }
}
export const URL_SITE = () => process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
