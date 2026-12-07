import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
export const dynamic = 'force-dynamic';

export default async function Fond({ params }) {
  const { id } = await params;
  const q = await db();
  const r = await q`SELECT f.*, u.nom AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.id = ${id}`;
  const f = r[0]; const u = await utilisateur();
  if (!f || (f.statut !== 'valide' && !(u && (u.admin || u.nom === f.auteur)))) notFound();
  const aime = u ? (await q`SELECT 1 FROM likes WHERE user_id = ${u.id} AND fond_id = ${id}`).length > 0 : false;
  const verrou = f.premium && !u?.pro;
  return (<div className="hero">
    <img className="big" src={verrou ? f.apercu : f.image} alt={f.nom} />
    <h1 style={{ marginTop: 18 }}>{f.nom}{f.premium && <span className="tag">PRO</span>}</h1>
    <p className="mut">par <Link href={'/u/' + f.auteur} style={{ color: 'var(--a)' }}>{f.auteur}</Link> · {f.categorie} · ♥ {f.likes}{f.statut !== 'valide' && ' · en attente de validation'}</p>
    <div className="row" style={{ margin: '16px 0' }}>
      {!verrou && f.statut === 'valide' && <a className="btn pri" href={'animia://fond/' + f.id}>🚀 Installer dans Animia</a>}
      <form action="/api/like" method="post"><input type="hidden" name="id" value={f.id} /><button className="btn">{aime ? '♥ Retirer' : '♡ J’aime'}</button></form>
      {!verrou && <a className="btn" href={f.image + (f.image.includes('?') ? '&' : '?') + 'download=1'} download>⬇ Télécharger l’image</a>}
    </div>
    <div className="panel">
      {verrou ? <>Ce fond est réservé aux membres Pro. <Link href="/pro" style={{ color: 'var(--a)' }}>Découvrir Pro</Link></>
        : <>
          <b>🚀 Installer dans Animia</b> : l’appli s’ouvre et applique ce fond tout de suite. En l’installant dans Animia, tu profites de tout :
          <ul style={{ margin: '10px 0 10px 20px', padding: 0, lineHeight: 1.8 }}>
            <li>l’effet de <b>fluide au curseur</b>, ajouté automatiquement (couleurs adaptées à l’image) ;</li>
            <li><b>toutes les options de personnalisation</b> incluses : taille, force et rendu du fluide, parallaxe, animation du fond, vitesse, luminosité, qualité…</li>
            <li>changement automatique de fond, favoris et pause sur batterie.</li>
          </ul>
          <span className="mut">Il faut avoir Animia installé sur ton PC (version à jour). Le bouton « Télécharger l’image » donne seulement l’image brute, sans aucun effet.</span>
        </>}
    </div>
  </div>);
}
