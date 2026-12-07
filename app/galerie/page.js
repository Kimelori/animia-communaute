import Link from 'next/link';
import { db } from '@/lib/db';
import { CATS, slug } from '@/lib/cats';
import Carte from '@/lib/Carte';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Galerie — Animia' };

export default async function Galerie({ searchParams }) {
  const sp = await searchParams, cat = sp.c || '', rech = (sp.q || '').slice(0, 60), tri = sp.t === 'likes' ? 'likes' : 'recent';
  const q = await db();
  const r = await q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, u.nom AS auteur,
      (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes
    FROM fonds f JOIN users u ON u.id = f.user_id
    WHERE f.statut = 'valide' AND (${cat} = '' OR f.categorie = ${cat}) AND (${rech} = '' OR f.nom ILIKE ${'%' + rech + '%'})
    ORDER BY CASE WHEN ${tri} = 'likes' THEN (SELECT count(*) FROM likes l WHERE l.fond_id = f.id) ELSE 0 END DESC, f.cree DESC LIMIT 120`;
  const href = (c, t = tri) => '/galerie?' + new URLSearchParams({ ...(c ? { c } : {}), ...(rech ? { q: rech } : {}), t }).toString();
  return (<>
    <section className="hero" style={{ paddingBottom: 10 }}><h1>Galerie</h1><p>Tous les fonds de la communauté. Pour parcourir par style, va dans les <Link href="/categories" style={{ color: 'var(--a)' }}>catégories</Link>.</p></section>
    <form className="row" action="/galerie"><input name="q" defaultValue={rech} placeholder="Rechercher un fond…" style={{ maxWidth: 360 }} />{cat && <input type="hidden" name="c" value={cat} />}<button className="btn">Rechercher</button>
      <Link className={'chip ' + (tri === 'recent' ? 'on' : '')} href={href(cat, 'recent')}>Récents</Link><Link className={'chip ' + (tri === 'likes' ? 'on' : '')} href={href(cat, 'likes')}>Les plus aimés</Link></form>
    <div className="chips"><Link className={'chip ' + (!cat ? 'on' : '')} href={href('')}>Tout</Link>{CATS.map((c) => <Link key={c} className={'chip ' + (cat === c ? 'on' : '')} href={href(c)}>{c}</Link>)}</div>
    {cat && <p className="mut" style={{ marginTop: -8 }}><Link href={'/c/' + slug(cat)} style={{ color: 'var(--a)' }}>Ouvrir la page « {cat} » ›</Link></p>}
    {r.length ? <div className="grid">{r.map((f) => <Carte key={f.id} f={f} />)}</div>
      : <div className="panel">Aucun fond trouvé. <Link href="/envoyer" style={{ color: 'var(--a)' }}>Partage le tien !</Link></div>}
  </>);
}
