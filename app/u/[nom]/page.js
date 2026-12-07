import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import Carte from '@/lib/Carte';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

export default async function Profil({ params }) {
  const { nom } = await params;
  const q = await db(); const { t } = await getT();
  const u = (await q`SELECT id, nom, pro, cree FROM users WHERE nom = ${decodeURIComponent(nom)}`)[0];
  if (!u) notFound();
  const r = await q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, ${u.nom}::text AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f WHERE f.user_id = ${u.id} AND f.statut = 'valide' ORDER BY f.cree DESC`;
  return (<><div className="hero"><h1>{u.nom}{u.pro && <span className="tag">PRO</span>}</h1><p>{t(r.length > 1 ? '{n} fonds partagés' : '{n} fond partagé').replace('{n}', r.length)}</p></div>
    <div className="grid">{r.map((f) => <Carte key={f.id} f={f} t={t} />)}</div></>);
}
