import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

const B = ({ id, a, children, cls = '' }) => (<form action="/api/admin" method="post"><input type="hidden" name="id" value={id} /><input type="hidden" name="action" value={a} /><button className={'btn sm ' + cls}>{children}</button></form>);

export default async function Admin() {
  const u = await utilisateur();
  if (!u?.admin) notFound();
  const q = await db(); const { t } = await getT();
  const att = await q`SELECT f.*, u.nom AS auteur FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'attente' ORDER BY f.cree`;
  const val = await q`SELECT f.id, f.nom, f.premium, f.apercu FROM fonds f WHERE f.statut = 'valide' ORDER BY f.cree DESC LIMIT 60`;
  return (<div className="hero"><h1>{t('Validation')}</h1><h2>{t('En attente')} ({att.length})</h2>
    <div className="grid">{att.map((f) => (<div className="card" key={f.id}><a href={f.image} target="_blank"><img src={f.apercu} alt="" /></a><div>
      <b>{f.nom}</b><span>{f.auteur} · {t(f.categorie)}</span>
      <div className="row" style={{ padding: '8px 0 0' }}><B id={f.id} a="valider" cls="pri">{t('Valider')}</B><B id={f.id} a="premium">{t('Valider en Pro')}</B><B id={f.id} a="refuser">{t('Refuser')}</B></div></div></div>))}</div>
    <h2>{t('Publiés')}</h2><div className="grid">{val.map((f) => (<div className="card" key={f.id}><img src={f.apercu} alt="" /><div><b>{f.nom}{f.premium && <span className="tag">PRO</span>}</b>
      <div className="row" style={{ padding: '8px 0 0' }}>{f.premium ? <B id={f.id} a="gratuit">{t('Rendre gratuit')}</B> : <B id={f.id} a="premium">{t('Passer en Pro')}</B>}<B id={f.id} a="supprimer">{t('Supprimer')}</B></div></div></div>))}</div></div>);
}
