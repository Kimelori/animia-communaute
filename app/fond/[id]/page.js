import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import { getT } from '@/lib/i18n';
import { nettoyer, codePour } from '@/lib/fluide';
import CopierFluide from './CopierFluide';
import Supprimer from './Supprimer';
export const dynamic = 'force-dynamic';

export default async function Fond({ params }) {
  const { id } = await params;
  const q = await db();
  const r = await q`SELECT f.*, u.nom AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.id = ${id}`;
  const f = r[0]; const u = await utilisateur(); const { t } = await getT();
  if (!f || (f.statut !== 'valide' && !(u && (u.admin || u.nom === f.auteur)))) notFound();
  const aime = u ? (await q`SELECT 1 FROM likes WHERE user_id = ${u.id} AND fond_id = ${id}`).length > 0 : false;
  const verrou = f.premium && !u?.pro;
  let fluide = null; try { const o = f.fluide ? nettoyer(JSON.parse(f.fluide)) : null; if (o && Object.keys(o).length) fluide = o; } catch {}
  const codeFl = fluide && !verrou ? await codePour(fluide).catch(() => null) : null;
  return (<div className="hero">
    <img className="big" src={verrou ? f.apercu : f.image} alt={f.nom} />
    <h1 style={{ marginTop: 18 }}>{f.nom}{f.premium && <span className="tag">PRO</span>}</h1>
    <p className="mut">{t('par')} <Link href={'/u/' + f.auteur} style={{ color: 'var(--a)' }}>{f.auteur}</Link> · {t(f.categorie)} · ♥ {f.likes}{f.statut !== 'valide' && ' · ' + t('en attente de validation')}</p>
    <div className="row" style={{ margin: '16px 0' }}>
      {!verrou && f.statut === 'valide' && <a className="btn pri" href={'animia://fond/' + f.id}>{t('🚀 Installer dans Animia')}</a>}
      <form action="/api/like" method="post"><input type="hidden" name="id" value={f.id} /><button className="btn">{aime ? t('♥ Retirer') : t('♡ J’aime')}</button></form>
      {!verrou && <a className="btn" href={f.image + (f.image.includes('?') ? '&' : '?') + 'download=1'} download>{t('⬇ Télécharger l’image')}</a>}
      {u && (u.admin || u.nom === f.auteur) && <Supprimer id={f.id} L={{ bouton: t('🗑 Supprimer ce fond'), confirmer: t('Supprimer ce fond définitivement ?') }} />}
      {!verrou && codeFl && <CopierFluide code={codeFl} L={{ copier: t('📋 Copier le code de fluide') + ' ' + codeFl, ok: t('✓ Code copié !') }} />}
    </div>
    {!verrou && codeFl && <div className="panel"><b>{t('💧 Réglages de fluide inclus')}</b> : {t('le créateur a partagé son fluide avec ce fond. « Installer dans Animia » l’applique automatiquement. Avec le code de fluide, tu peux aussi l’appliquer à n’importe quel autre fond : dans Animia, ouvre les réglages du fond, rubrique Fluide, tape le code puis « Appliquer ce code ».')} <b>{codeFl}</b></div>}
    <div className="panel">
      {verrou ? <>{t('Ce fond est réservé aux membres Pro.')} <Link href="/pro" style={{ color: 'var(--a)' }}>{t('Découvrir Pro')}</Link></>
        : <>
          <b>{t('🚀 Installer dans Animia')}</b> : {t('l’appli s’ouvre et applique ce fond tout de suite. En l’installant dans Animia, tu profites de tout :')}
          <ul style={{ margin: '10px 0 10px 20px', padding: 0, lineHeight: 1.8 }}>
            <li>{t('l’effet de fluide au curseur, ajouté automatiquement (couleurs adaptées à l’image) ;')}</li>
            <li>{t('toutes les options de personnalisation incluses : taille, force et rendu du fluide, parallaxe, animation du fond, vitesse, luminosité, qualité…')}</li>
            <li>{t('changement automatique de fond, favoris et pause sur batterie.')}</li>
          </ul>
          <span className="mut">{t('Il faut avoir Animia installé sur ton PC (version à jour). Le bouton « Télécharger l’image » donne seulement l’image brute, sans aucun effet.')}</span>
        </>}
    </div>
  </div>);
}
