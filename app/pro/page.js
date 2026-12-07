import Link from 'next/link';
import { utilisateur } from '@/lib/auth';
export const dynamic = 'force-dynamic';

const AV = ['Personnalise absolument tout dans l’appli : thème, couleurs, polices, disposition, effets', 'Tous les réglages du fluide, de l’animation et de chaque fond, sans limite', 'Images personnelles illimitées (3 en gratuit)', 'Fonds Pro exclusifs de la communauté', 'Profil créateur Pro'];

export default async function Pro({ searchParams }) {
  const sp = await searchParams, u = await utilisateur();
  return (<div className="hero"><h1>Animia <span className="tag" style={{ fontSize: 16 }}>PRO</span></h1>
    <p>Prends le contrôle total de ton bureau.</p>
    {sp.e && <p className="err" style={{ maxWidth: 460, marginTop: 14 }}>{sp.e}</p>}{sp.ok && <p className="okb" style={{ maxWidth: 460, marginTop: 14 }}>Merci ! Ton compte passe Pro dans quelques instants.</p>}
    <div className="panel"><ul>{AV.map((a) => <li key={a}>{a}</li>)}</ul>
      {!u ? <Link className="btn pri" href="/inscription">Créer un compte pour commencer</Link>
        : u.pro ? <p className="okb">Tu es Pro. Merci !</p>
        : <form action="/api/pro" method="post"><button className="btn pri">Passer en Pro</button></form>}</div>
    {u?.pro && <div className="panel"><h2 style={{ marginTop: 0 }}>Ta clé Pro</h2><p className="mut">Dans Animia : bouton <b>Pro</b> → colle cette clé pour tout débloquer.</p><code>{u.cle}</code></div>}
  </div>);
}
