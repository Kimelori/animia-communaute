import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
// L'appli Animia appelle cette adresse : elle reconnaît n'importe quelle clé de compte (Pro ou gratuit) et renvoie le solde de crédits.
export async function GET(req) {
  const cle = new URL(req.url).searchParams.get('cle') || '';
  const q = await db();
  const r = cle.length > 10 ? await q`SELECT nom, pro, credits FROM users WHERE cle = ${cle}` : [];
  const u = r[0];
  return Response.json({ valide: !!u, pro: !!u?.pro, credits: u?.credits || 0, nom: u?.nom || null }, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
}
