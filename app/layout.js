import './globals.css';
import Link from 'next/link';
import { utilisateur } from '@/lib/auth';
import { getT, LANGS } from '@/lib/i18n';

export async function generateMetadata() { const { t } = await getT(); return { title: t('Animia — Communauté'), description: t('Fonds d’écran animés créés par la communauté Animia.') }; }

export default async function Layout({ children }) {
  let u = null; try { u = await utilisateur(); } catch {}
  const { t, lang } = await getT();
  return (
    <html lang={lang}><body>
      <header><div className="w">
        <Link href="/" className="logo">Animia</Link>
        <nav><Link href="/">{t('Galerie')}</Link><Link href="/envoyer">{t('Partager un fond')}</Link><Link href="/pro">Pro</Link>{u?.admin && <Link href="/admin">{t('Validation')}</Link>}</nav>
        {u ? (<><Link href={'/u/' + u.nom} className="btn">{u.nom}{u.pro && <span className="tag">PRO</span>}</Link>
          <form action="/api/deconnexion" method="post"><button className="btn">{t('Déconnexion')}</button></form></>)
          : (<><Link href="/connexion" className="btn">{t('Connexion')}</Link><Link href="/inscription" className="btn pri">{t('Créer un compte')}</Link></>)}
      </div></header>
      <main className="w">{children}</main>
      <footer className="w" style={{ padding: '24px 20px 40px', color: 'var(--m)', fontSize: 13 }}>{Object.keys(LANGS).map((k) => <a key={k} href={'/api/langue?l=' + k} style={{ marginRight: 14, color: k === lang ? 'var(--a)' : 'inherit' }}>{LANGS[k]}</a>)}</footer>
    </body></html>
  );
}
