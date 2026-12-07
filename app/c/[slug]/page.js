import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import { ICONES, parSlug, groupeDe, slug } from '@/lib/cats';
import Carte from '@/lib/Carte';
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) { const { slug: s } = await params; const c = parSlug(s); return { title: (c || 'Catégorie') + ' — Animia' }; }

export default async function Categorie({ params, searchParams }) {
  const { slug: s } = await params; const sp = await searchParams;
  const cat = parSlug(s); if (!cat) notFound();
  const tri = sp.t === 'likes' ? 'likes' : 'recent', g = groupeDe(cat);
  const q = await db();
  const r = await q`SELECT f.id, f.nom, f.categorie, f.apercu, f.premium, u.nom AS auteur,
      (SELECT count(*)::int FROM likes l WHERE l.fond_id = f.id) AS likes
    FROM fonds f JOIN users u ON u.id = f.user_id WHERE f.statut = 'valide' AND f.categorie = ${cat}
    ORDER BY CASE WHEN ${tri} = 'likes' THEN (SELECT count(*) FROM likes l WHERE l.fond_id = f.id) ELSE 0 END DESC, f.cree DESC LIMIT 120`;
  const base = '/c/' + s;
  return (<>
    <section className="hero" style={{ paddingBottom: 10 }}>
      <p className="mut" style={{ fontSize: 14, margin: '0 0 8px' }}><Link href="/categories">Catégories</Link> › {g && <span>{g.ic} {g.nom} › </span>}{cat}</p>
      <h1>{ICONES[cat]} {cat}</h1><p>{r.length} fond{r.length > 1 ? 's' : ''} dans cette catégorie.</p></section>
    {g && g.cats.length > 1 && <div className="chips">{g.cats.map((c) => <Link key={c} className={'chip ' + (c === cat ? 'on' : '')} href={'/c/' + slug(c)}>{ICONES[c]} {c}</Link>)}</div>}
    <div className="row" style={{ marginBottom: 18 }}><Link className={'chip ' + (tri === 'recent' ? 'on' : '')} href={base + '?t=recent'}>Récents</Link><Link className={'chip ' + (tri === 'likes' ? 'on' : '')} href={base + '?t=likes'}>Les plus aimés</Link></div>
    {r.length ? <div className="grid">{r.map((f) => <Carte key={f.id} f={f} />)}</div>
      : <div className="panel">Aucun fond dans « {cat} » pour l’instant. <Link href="/envoyer" style={{ color: 'var(--a)' }}>Sois le premier à en partager un !</Link></div>}
  </>);
}
