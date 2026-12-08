import Link from 'next/link';
import { utilisateur } from '@/lib/auth';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';

const GRATUIT = ['Fonds de la communauté', 'Effet de fluide au curseur', '3 images personnelles'];
const MANQUE = ['Réglages avancés du fluide', 'Personnalisation de l’appli', 'Fonds Pro exclusifs'];
const PRO = ['Fonds de la communauté', 'Effet de fluide au curseur', 'Images personnelles illimitées', 'Tous les réglages du fluide sur tes fonds', 'Thème, couleurs, polices, disposition', 'Fonds Pro exclusifs et profil créateur'];
const REGL = ['Viscosité', 'Turbulence', 'Vent', 'Lueur'];
const W = [70, 45, 30, 85];

export default async function Pro({ searchParams }) {
  const sp = await searchParams, u = await utilisateur(), { t } = await getT();
  const Action = () => !u ? <Link className="btn pri" href="/inscription">{t('Créer un compte pour commencer')}</Link>
    : u.pro ? <><p className="okb">{t('Tu es Pro. Merci !')}</p><form action="/api/portail" method="post"><button className="btn">{t('Gérer mon abonnement')}</button></form></>
    : <form action="/api/pro" method="post"><button className="btn pri">{t('Essayer 3 jours gratuitement')}</button></form>;
  return (<div className="pro">
    <span className="pbadge">⭐ Animia Pro</span>
    <h1 className="pbig">{t('Règle chaque goutte de')} <span className="pgrad">{t('ton fluide')}</span></h1>
    <p className="psub">{t('Style, vent, viscosité, lueur : tout est à toi, sur tous tes fonds d’écran personnels.')}</p>
    {sp.e && <p className="err" style={{ maxWidth: 460 }}>{t(sp.e)}</p>}{sp.ok && <p className="okb" style={{ maxWidth: 460 }}>{t('Merci ! Ton compte passe Pro dans quelques instants.')}</p>}
    <div className="pdemo" aria-hidden="true"><i className="pbl b1" /><i className="pbl b2" /><i className="pbl b3" />
      <div className="pctl">{REGL.map((r, i) => <div key={r}>{t(r)}<b style={{ '--w': W[i] + '%' }} /></div>)}</div></div>
    <div className="pcmp">
      <div className="pcol"><h3>{t('Gratuit')}</h3><ul>{GRATUIT.map((a) => <li key={a}><span className="y">✓</span>{t(a)}</li>)}{MANQUE.map((a) => <li key={a} className="off"><span>–</span>{t(a)}</li>)}</ul></div>
      <div className="pcol pp"><h3>Pro <span className="pbadge">{t('Recommandé')}</span></h3><ul>{PRO.map((a) => <li key={a}><span className="y">✓</span>{t(a)}</li>)}</ul>
        <div className="pprix"><small>{t('3 jours gratuits, puis')}</small> 3,99 € <small>{t('par mois')}</small></div><Action /></div>
    </div>
    {u?.pro && <div className="panel"><h2 style={{ marginTop: 0 }}>{t('Ta clé Pro')}</h2><p className="mut">{t('Dans Animia : bouton Pro → colle cette clé pour tout débloquer.')}</p><code>{u.cle}</code></div>}
  </div>);
}
