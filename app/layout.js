import './globals.css';
import Link from 'next/link';
import { Inter, Space_Grotesk } from 'next/font/google';
const texte = Inter({ subsets: ['latin'], variable: '--font-text', display: 'swap' });
const titre = Space_Grotesk({ subsets: ['latin'], variable: '--font-title', display: 'swap' });
import { utilisateur } from '@/lib/auth';

export const metadata = { title: 'Animia — Communauté', description: 'Fonds d’écran animés créés par la communauté Animia.' };

export default async function Layout({ children }) {
  let u = null; try { u = await utilisateur(); } catch {}
  return (
    <html lang="fr" className={texte.variable + ' ' + titre.variable}><body>
      <header><div className="w">
        <Link href="/" className="logo">Animia</Link>
        <nav><Link href="/">Accueil</Link><Link href="/categories">Catégories</Link><Link href="/galerie">Galerie</Link><Link href="/envoyer">Partager un fond</Link><Link href="/credits">Crédits</Link><Link href="/pro">Pro</Link>{u?.admin && <Link href="/admin">Validation</Link>}</nav>
        {u ? (<><Link href={'/u/' + u.nom} className="btn">{u.nom}{u.pro && <span className="tag">PRO</span>}</Link>
          <form action="/api/deconnexion" method="post"><button className="btn">Déconnexion</button></form></>)
          : (<><Link href="/connexion" className="btn">Connexion</Link><Link href="/inscription" className="btn pri">Créer un compte</Link></>)}
      </div></header>
      <main className="w">{children}</main>
      <footer><div className="w"><span>© Animia · fonds d’écran animés pour Windows</span><span><Link href="/envoyer">Partager un fond</Link> · <Link href="/pro">Animia Pro</Link></span></div></footer>
    </body></html>
  );
}
