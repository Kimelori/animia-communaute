import { db } from '@/lib/db';

// Catalogue au format de l'appli Animia.
// Les fonds Pro sont listés pour tout le monde (aperçu verrouillé) mais leur image HD n'est donnée qu'avec une clé Pro valide (?cle=…).
export const dynamic = 'force-dynamic';
export async function GET(req) {
  const cle = new URL(req.url).searchParams.get('cle') || '';
  const q = await db();
  const pro = cle ? (await q`SELECT 1 FROM users WHERE cle = ${cle} AND pro = TRUE`).length > 0 : false;
  const r = await q`SELECT f.id, f.nom, f.categorie, f.image, f.apercu, f.mo, f.dye, f.taille, f.premium, f.fluide, u.nom AS auteur
    FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'valide' ORDER BY f.cree DESC LIMIT 2000`;
  const fonds = r.map((x) => ({
    id: 'com-' + x.id, nom: x.nom, type: 'photo', categories: ['Communauté', x.categorie], images: x.premium && !pro ? [] : [x.image], apercu: x.apercu,
    params: { dm: 0, fx: 1, mo: x.mo, px: 0.03, dye: x.dye }, ...(x.fluide ? { fluide: (() => { try { return JSON.parse(x.fluide); } catch { return undefined; } })() } : {}), credit: 'par ' + x.auteur + ' · Communauté Animia' + (x.premium ? ' · Pro' : ''), taille: x.taille,
  }));
  return Response.json({ version: 1, fonds }, { headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } });
}
