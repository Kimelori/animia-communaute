import Link from 'next/link';
import { db } from '@/lib/db';
import { CATS } from '@/lib/cats';
import Carte from '@/lib/Carte';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

export default async function Accueil({ searchParams }) {
  const { t } = await getT();
  const sp = await searchParams, cat = sp.c || '', rech = (sp.q || '').slice(0, 60), tri = sp.t === 'likes' ? 'likes' : 'recent';
  const q = await db();
  const r = await q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, u.nom AS auteur,
      (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes
    FROM fonds f JOIN users u ON u.id = f.user_id
    WHERE f.statut = 'valide' AND (${cat} = '' OR f.categorie = ${cat}) AND (${rech} = '' OR f.nom ILIKE ${'%' + rech + '%'})
    ORDER BY CASE WHEN ${tri} = 'likes' THEN (SELECT count(*) FROM likes l WHERE l.fond_id = f.id) ELSE 0 END DESC, f.cree DESC LIMIT 120`;
  const href = (c, t = tri) => `/?${new URLSearchParams({ ...(c ? { c } : {}), ...(rech ? { q: rech } : {}), t }).toString()}`;
  return (<>
    <section className="hero"><h1>{t('Les fonds d’écran animés de la communauté')}</h1>
      <p>{t('Des images transformées en fonds vivants avec parallaxe et fluide qui réagit au curseur. Partage les tiens, découvre ceux des autres, installe-les en un clic dans Animia.')}</p></section>
    <form className="row" action="/"><input name="q" defaultValue={rech} placeholder={t('Rechercher un fond…')} style={{ maxWidth: 360 }} />{cat && <input type="hidden" name="c" value={cat} />}<button className="btn">{t('Rechercher')}</button>
      <Link className={'chip ' + (tri === 'recent' ? 'on' : '')} href={href(cat, 'recent')}>{t('Récents')}</Link><Link className={'chip ' + (tri === 'likes' ? 'on' : '')} href={href(cat, 'likes')}>{t('Les plus aimés')}</Link></form>
    <div className="chips"><Link className={'chip ' + (!cat ? 'on' : '')} href={href('')}>{t('Tout')}</Link>{CATS.map((c) => <Link key={c} className={'chip ' + (cat === c ? 'on' : '')} href={href(c)}>{t(c)}</Link>)}</div>
    {r.length ? <div className="grid">{r.map((f) => <Carte key={f.id} f={f} t={t} />)}</div>
      : <div className="panel">{t('Aucun fond pour l’instant.')} <Link href="/envoyer" style={{ color: 'var(--a)' }}>{t('Sois le premier à en partager un !')}</Link></div>}
  </>);
}
