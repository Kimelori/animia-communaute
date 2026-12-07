import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
// L'appli Animia appelle cette adresse pour savoir si une clé correspond à un compte Pro.
export async function GET(req) {
  const cle = new URL(req.url).searchParams.get('cle') || '';
  const q = await db();
  const r = cle.length > 10 ? await q`SELECT nom FROM users WHERE cle = ${cle} AND pro = TRUE` : [];
  return Response.json({ pro: r.length > 0, nom: r[0]?.nom || null }, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
}
