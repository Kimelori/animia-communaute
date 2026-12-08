import { put } from '@vercel/blob';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { CATS } from '@/lib/cats';
import { resoudre } from '@/lib/fluide';

const MAX = 4 * 1024 * 1024;
const jpeg = async (file) => {
  if (!file || typeof file === 'string' || file.size < 1000 || file.size > MAX) return null;
  const b = Buffer.from(await file.arrayBuffer());
  return b[0] === 0xff && b[1] === 0xd8 ? b : null; // JPEG réel uniquement
};

export async function POST(req) {
  const u = await utilisateur();
  if (!u) return Response.json({ ok: false, erreur: 'Connecte-toi pour envoyer une image.' }, { status: 401 });
  const f = await req.formData();
  const nom = String(f.get('nom') || '').replace(/[<>&"]/g, '').trim().slice(0, 60);
  const cat = String(f.get('categorie') || '');
  const mo = Number(f.get('mo'));
  let dye; try { dye = JSON.parse(String(f.get('dye'))); } catch {}
  if (nom.length < 3) return Response.json({ ok: false, erreur: 'Donne un titre (3 caractères minimum).' }, { status: 400 });
  if (!CATS.includes(cat)) return Response.json({ ok: false, erreur: 'Catégorie invalide.' }, { status: 400 });
  if (![0, 1, 2, 3, 4].includes(mo)) return Response.json({ ok: false, erreur: 'Effet invalide.' }, { status: 400 });
  if (!Array.isArray(dye) || dye.length !== 3 || dye.some((x) => typeof x !== 'number' || x < 0 || x > 1)) dye = [0.6, 0.7, 1];
  if (f.get('droits') !== 'on') return Response.json({ ok: false, erreur: 'Tu dois certifier avoir les droits sur cette image.' }, { status: 400 });
  const img = await jpeg(f.get('image')), ap = await jpeg(f.get('apercu'));
  if (!img || !ap) return Response.json({ ok: false, erreur: 'Image invalide ou trop lourde (4 Mo max, JPEG).' }, { status: 400 });
  const codeFl = String(f.get('fluide') || '').trim();
  const fluide = codeFl ? await resoudre(codeFl) : null;
  if (codeFl && !fluide) return Response.json({ ok: false, erreur: 'Code de fluide introuvable : copie-le depuis Animia (réglages du fond → Fluide → Copier).' }, { status: 400 });
  const q = await db();
  const n = await q`SELECT count(*)::int AS n FROM fonds WHERE user_id = ${u.id} AND statut = 'attente'`;
  if (n[0].n >= 10) return Response.json({ ok: false, erreur: 'Tu as déjà 10 images en attente de validation.' }, { status: 429 });
  const id = crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  const a = await put(`fonds/${id}.jpg`, img, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
  const b = await put(`apercus/${id}.jpg`, ap, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
  await q`INSERT INTO fonds (id, user_id, nom, categorie, image, apercu, mo, dye, taille, fluide) VALUES (${id}, ${u.id}, ${nom}, ${cat}, ${a.url}, ${b.url}, ${mo}, ${JSON.stringify(dye)}, ${img.length}, ${fluide ? JSON.stringify(fluide) : null})`;
  return Response.json({ ok: true, id });
}
