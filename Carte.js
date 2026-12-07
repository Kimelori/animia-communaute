import Link from 'next/link';
export default function Carte({ f }) {
  return (
    <Link href={'/fond/' + f.id} className="card">
      <img src={f.apercu} alt={f.nom} loading="lazy" />
      <div><b>{f.nom}{f.premium && <span className="tag">PRO</span>}</b><span>{f.auteur} · {f.categorie}{f.likes != null ? ' · ♥ ' + f.likes : ''}</span></div>
    </Link>
  );
}
