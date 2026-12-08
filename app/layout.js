import './globals.css';
import Link from 'next/link';
import { Inter, Space_Grotesk } from 'next/font/google';
const texte = Inter({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
const titre = Space_Grotesk({ subsets: ['latin'], variable: '--font-title', display: 'swap' });
import { utilisateur } from '@/lib/auth';
import { getT, LANGS } from '@/lib/i18n';

export async function generateMetadata() { const { t } = await getT(); return { title: t('Animia — Communauté'), description: t('Fonds d’écran animés créés par la communauté Animia.') }; }

export default async function Layout({ children }) {
  let u = null; try { u = await utilisateur(); } catch {}
  const { t, lang } = await getT();
  return (
    <html lang={lang} className={texte.variable + ' ' + titre.variable}><head><meta name="google-adsense-account" content="ca-pub-2280139471941806" /><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2280139471941806" crossOrigin="anonymous"></script></head><body>
      <header><div className="w">
        <Link href="/" className="logo"><svg className="lg" aria-hidden="true" viewBox="0 0 512 512"><defs><linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f1c33"/><stop offset="1" stopColor="#04070d"/></linearGradient><linearGradient id="sr" x1="90" y1="420" x2="420" y2="90" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#35e0c2"/><stop offset=".55" stopColor="#7b6cff"/><stop offset="1" stopColor="#ff5fa2"/></linearGradient><radialGradient id="sg1" cx=".2" cy=".1" r=".9"><stop offset="0" stopColor="#35e0c2" stopOpacity=".32"/><stop offset="1" stopColor="#35e0c2" stopOpacity="0"/></radialGradient><radialGradient id="sg2" cx=".95" cy=".95" r=".7"><stop offset="0" stopColor="#ff5fa2" stopOpacity=".28"/><stop offset="1" stopColor="#ff5fa2" stopOpacity="0"/></radialGradient><filter id="sgl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="512" height="512" rx="116" fill="url(#sbg)"/><rect width="512" height="512" rx="116" fill="url(#sg1)"/><rect width="512" height="512" rx="116" fill="url(#sg2)"/><g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M112 404C168 248 212 112 256 100C300 112 344 248 400 404" stroke="url(#sr)" strokeWidth="44" filter="url(#sgl)" opacity=".55"/><path d="M112 404C168 248 212 112 256 100C300 112 344 248 400 404" stroke="url(#sr)" strokeWidth="40"/><path d="M170 318C208 282 242 350 282 316C304 297 322 296 340 308" stroke="#eafffb" strokeWidth="20"/></g><circle cx="362" cy="322" r="26" fill="#35e0c2" opacity=".35" filter="url(#sgl)"/><circle cx="362" cy="322" r="15" fill="#fff"/><rect x="1.5" y="1.5" width="509" height="509" rx="115" fill="none" stroke="#ffffff" strokeOpacity=".14" strokeWidth="3"/></svg><span>Animia</span></Link>
        <nav><Link href="/">{t('Accueil')}</Link><Link href="/categories">{t('Catégories')}</Link><Link href="/galerie">{t('Galerie')}</Link><Link href="/envoyer">{t('Partager un fond')}</Link><Link href="/reglages">{t('Fluides')}</Link><Link href="/credits">{t('Crédits')}</Link><Link href="/telecharger">{t('Télécharger')}</Link><Link href="/pro">Pro</Link>{u?.admin && <Link href="/admin">{t('Validation')}</Link>}</nav>
        {u ? (<><Link href={'/u/' + u.nom} className="btn">{u.nom}{u.pro && <span className="tag">PRO</span>}</Link>
          <form action="/api/deconnexion" method="post"><button className="btn">{t('Déconnexion')}</button></form></>)
          : (<><Link href="/connexion" className="btn">{t('Connexion')}</Link><Link href="/inscription" className="btn pri">{t('Créer un compte')}</Link></>)}
      </div></header>
      <main className="w">{children}</main>
      <footer><div className="w"><span>{t('© Animia · fonds d’écran animés pour Windows')}</span><span><Link href="/envoyer">{t('Partager un fond')}</Link> · <Link href="/pro">{t('Animia Pro')}</Link> · <Link href="/cgu">{t('Conditions')}</Link> · <Link href="/confidentialite">{t('Confidentialité')}</Link> · <a href="https://abolink.netlify.app" target="_blank" rel="noopener">{t('Abolink : suivi de tes abonnements')}</a> · <a href="https://orbit-kimel.netlify.app" target="_blank" rel="noopener">{t('Orbit : toutes mes applis')}</a></span><span>{Object.keys(LANGS).map((k) => <a key={k} href={'/api/langue?l=' + k} style={{ marginRight: 12, color: k === lang ? 'var(--a)' : 'inherit' }}>{LANGS[k]}</a>)}</span></div></footer>
    </body></html>
  );
}
