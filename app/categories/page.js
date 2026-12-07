import { db } from '@/lib/db';
import Univers from '@/lib/Univers';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Catégories — Animia' };

export default async function Categories() {
  const q = await db();
  const st = await q`SELECT categorie, count(*)::int AS n, (array_agg(apercu ORDER BY cree DESC))[1] AS img FROM fonds WHERE statut = 'valide' GROUP BY categorie`;
  const stats = Object.fromEntries(st.map((r) => [r.categorie, { n: r.n, img: r.img }]));
  return (<>
    <section className="hero"><h1>Toutes les catégories</h1><p>Choisis un univers, puis une catégorie : chaque page regroupe uniquement les fonds de ce style.</p></section>
    <Univers stats={stats} /><div style={{ height: 40 }} />
  </>);
}
