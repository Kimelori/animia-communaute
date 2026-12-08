import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import Carte from '@/lib/Carte';
import Univers from '@/lib/Univers';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

export default async function Accueil({ searchParams }) {
  const { t } = await getT();
  const sp = await searchParams;
  if (sp.c || sp.q) redirect('/galerie?' + new URLSearchParams({ ...(sp.c ? { c: sp.c } : {}), ...(sp.q ? { q: sp.q } : {}) }).toString());
  const q = await db();
  const st = await q`SELECT categorie, count(*)::int AS n, (array_agg(apercu ORDER BY cree DESC))[1] AS img FROM fonds WHERE statut = 'valide' GROUP BY categorie`;
  const stats = Object.fromEntries(st.map((r) => [r.categorie, { n: r.n, img: r.img }]));
  const total = st.reduce((a, r) => a + r.n, 0);
  const [nouveaux, aimes] = await Promise.all([
    q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, u.nom AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'valide' ORDER BY f.cree DESC LIMIT 8`,
    q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, u.nom AS auteur, (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'valide' ORDER BY (SELECT count(*) FROM likes l WHERE l.fond_id = f.id) DESC, f.cree DESC LIMIT 4`,
  ]);
  return (<>
    <section className="hero"><h1>{t('Des fonds d’écran qui vivent.')}</h1>
      <p>{t('Des images transformées en fonds animés avec parallaxe et fluide qui réagit au curseur. Crée les tiens, découvre ceux de la communauté et installe-les en un clic dans Animia.')}</p>
      <form className="row" action="/galerie" style={{ marginTop: 22 }}><input name="q" placeholder={t('Rechercher un fond…')} style={{ maxWidth: 360 }} /><button className="btn pri">{t('Rechercher')}</button>
        <Link className="btn" href="/envoyer">{t('➕ Partager un fond')}</Link></form>
      <p className="mut" style={{ marginTop: 14, fontSize: 14 }}>{total} {t('fonds')} · {t('6 univers')}</p></section>
    {nouveaux.length > 0 && <section className="univ"><h2>{t('🆕 Nouveautés')}</h2><div className="grid" style={{ marginTop: 14, marginBottom: 0 }}>{nouveaux.map((f) => <Carte key={f.id} f={f} t={t} />)}</div><p style={{ marginTop: 12 }}><Link href="/galerie" style={{ color: 'var(--a)' }}>{t('Voir toute la galerie ›')}</Link></p></section>}
    {aimes.some((f) => f.likes > 0) && <section className="univ"><h2>{t('♥ Les plus aimés')}</h2><div className="grid" style={{ marginTop: 14, marginBottom: 0 }}>{aimes.map((f) => <Carte key={f.id} f={f} t={t} />)}</div></section>}
    <h2 style={{ marginTop: 44 }}>{t('Explorer par univers')}</h2>
    <Univers stats={stats} />
    {!total && <div className="panel">{t('Aucun fond pour l’instant.')} <Link href="/envoyer" style={{ color: 'var(--a)' }}>{t('Sois le premier à en partager un !')}</Link></div>}
    <div style={{ height: 40 }} />
  </>);
}
