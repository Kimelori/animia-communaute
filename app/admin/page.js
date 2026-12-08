import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { getT } from '@/lib/i18n';
import { CATS } from '@/lib/cats';
import { suggerer } from '@/lib/suggest';
export const dynamic = 'force-dynamic';

const B = ({ id, a, children, cls = '' }) => (<form action="/api/admin" method="post"><input type="hidden" name="id" value={id} /><input type="hidden" name="action" value={a} /><button className={'btn sm ' + cls}>{children}</button></form>);

const Choix = ({ f, t, boutons }) => (<form action="/api/admin" method="post" style={{ padding: '8px 0 0' }}><input type="hidden" name="id" value={f.id} />
  <select name="categorie" defaultValue={f.sug || f.categorie} style={{ width: '100%', marginBottom: 8 }} aria-label={t('Catégorie')}>{CATS.map((c) => <option key={c} value={c}>{t(c)}</option>)}</select>
  <div className="row" style={{ padding: 0, flexWrap: 'wrap', gap: 8 }}>{boutons.map(([a, txt, cls]) => <button key={a} name="action" value={a} className={'btn sm ' + (cls || '')}>{txt}</button>)}</div></form>);

export default async function Admin() {
  const u = await utilisateur();
  if (!u?.admin) notFound();
  const q = await db(); const { t } = await getT();
  const att = await q`SELECT f.*, u.nom AS auteur FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'attente' ORDER BY f.cree`;
  att.forEach((f) => { f.sug = suggerer(f.nom); });
  const val = await q`SELECT f.id, f.nom, f.premium, f.apercu, f.categorie FROM fonds f WHERE f.statut = 'valide' ORDER BY f.cree DESC LIMIT 60`;
  return (<div className="hero"><h1>{t('Validation')}</h1><h2>{t('En attente')} ({att.length})</h2>
    <div className="grid">{att.map((f) => (<div className="card" key={f.id}><a href={f.image} target="_blank"><img src={f.apercu} alt="" /></a><div>
      <b>{f.nom}</b><span>{f.auteur} · {t(f.categorie)}{f.sug && f.sug !== f.categorie ? ' → ' + t('suggestion') + ' : ' + t(f.sug) : ''}</span>
      <Choix f={f} t={t} boutons={[['valider', t('Valider'), 'pri'], ['premium', t('Valider en Pro')], ['refuser', t('Refuser')]]} /></div></div>))}</div>
    <h2>{t('Publiés')}</h2><div className="grid">{val.map((f) => (<div className="card" key={f.id}><img src={f.apercu} alt="" /><div><b>{f.nom}{f.premium && <span className="tag">PRO</span>}</b>
      <Choix f={f} t={t} boutons={[['categorie', t('Changer la catégorie')], f.premium ? ['gratuit', t('Rendre gratuit')] : ['premium', t('Passer en Pro')], ['supprimer', t('Supprimer')]]} /></div></div>))}</div></div>);
}
