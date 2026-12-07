import Link from 'next/link';
import { db } from '@/lib/db';
import { utilisateur } from '@/lib/auth';
import Pub from './Pub';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Crédits — Animia' };

export default async function Credits() {
  const u = await utilisateur();
  let credits = 0, restant = 5;
  if (u) {
    const q = await db();
    const s = (await q`SELECT credits, credit_gagnes, credit_jour = (now() AT TIME ZONE 'Europe/Paris')::date AS auj FROM users WHERE id = ${u.id}`)[0];
    credits = s.credits; restant = s.auj ? 5 - s.credit_gagnes : 5;
  }
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || '', slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT || '';
  return (<div className="hero">
    <h1>Crédits <span className="tag" style={{ fontSize: 16 }}>GRATUIT</span></h1>
    <p>Chaque jour, tu peux prendre 1 fond de la communauté gratuitement. Pour en prendre plus sans passer Pro, regarde une courte pub : <b>1 pub = 1 crédit = 1 fond de plus</b>.</p>
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Comment ça marche</h2>
      <ul><li>Tu cliques sur « Regarder une pub » : une pub de 5 à 30 secondes s’affiche, que tu peux fermer à tout moment (tu ne reçois alors pas de crédit).</li>
        <li>Si tu la regardes jusqu’au bout, tu reçois <b>1 crédit</b> (5 par jour maximum).</li>
        <li>Dans l’appli Animia, quand tu as déjà pris ton fond du jour, un fond de la communauté te coûte 1 crédit. Un fond déjà acheté avec un crédit ne coûte plus rien si tu le réinstalles.</li>
        <li>Les membres <Link href="/pro" style={{ color: 'var(--a)' }}>Pro</Link> prennent tout sans limite et sans pub.</li></ul>
    </div>
    {!u ? <div className="panel"><Link className="btn pri" href="/connexion">Connecte-toi pour gagner des crédits</Link></div>
      : u.pro ? <p className="okb">Tu es Pro : tout est déjà illimité, pas besoin de crédits.</p>
      : <Pub credits={credits} restant={restant} client={client} slot={slot} admin={!!u.admin} cle={u.cle} />}
  </div>);
}
