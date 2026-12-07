import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

export default async function Fond({ params }) {
  const { id } = await params;
  const q = await db();
  const r = await q`SELECT f.*, u.nom AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.id = ${id}`;
  const f = r[0]; const u = await utilisateur(); const { t } = await getT();
  if (!f || (f.statut !== 'valide' && !(u && (u.admin || u.nom === f.auteur)))) notFound();
  const aime = u ? (await q`SELECT 1 FROM likes WHERE user_id = ${u.id} AND fond_id = ${id}`).length > 0 : false;
  const verrou = f.premium && !u?.pro;
  return (<div className="hero">
    <img className="big" src={verrou ? f.apercu : f.image} alt={f.nom} />
    <h1 style={{ marginTop: 18 }}>{f.nom}{f.premium && <span className="tag">PRO</span>}</h1>
    <p className="mut">{t('par')} <Link href={'/u/' + f.auteur} style={{ color: 'var(--a)' }}>{f.auteur}</Link> · {t(f.categorie)} · ♥ {f.likes}{f.statut !== 'valide' && ' · ' + t('en attente de validation')}</p>
    <div className="row" style={{ margin: '16px 0' }}>
      <form action="/api/like" method="post"><input type="hidden" name="id" value={f.id} /><button className="btn">{aime ? t('♥ Retirer') : t('♡ J’aime')}</button></form>
    </div>
    <div className="panel">
      {verrou ? <>{t('Ce fond est réservé aux membres Pro.')} <Link href="/pro" style={{ color: 'var(--a)' }}>{t('Découvrir Pro')}</Link></>
        : <>{t('Dans Animia, ouvre la bibliothèque, rubrique Communauté : ce fond se télécharge en un clic et s’adapte avec tous les réglages du fluide.')}</>}
    </div>
  </div>);
}
