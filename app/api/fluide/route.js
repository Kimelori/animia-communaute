import { db } from '@/lib/db';
import { codePour, nettoyer } from '@/lib/fluide';
export const dynamic = 'force-dynamic';

// L'appli envoie ses réglages de fluide et reçoit un code court à partager.
export async function POST(req) {
  let o; try { const t = await req.text(); if (t.length > 4000) throw 0; o = nettoyer(JSON.parse(t)); } catch { return Response.json({ ok: false }, { status: 400 }); }
  if (!Object.keys(o).length) return Response.json({ ok: false }, { status: 400 });
  const q = await db();
  const n = await q`SELECT count(*)::int AS n FROM fluides WHERE cree > now() - interval '1 hour'`;
  if (n[0].n > 500) return Response.json({ ok: false, erreur: 'trop de demandes' }, { status: 429 });
  const code = await codePour(o);
  return code ? Response.json({ ok: true, code }) : Response.json({ ok: false }, { status: 500 });
}
