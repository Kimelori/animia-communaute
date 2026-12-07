import Link from 'next/link';
import { utilisateur } from '@/lib/auth';
import { CATS, MODES } from '@/lib/cats';
import Formulaire from './Formulaire';
export const dynamic = 'force-dynamic';

export default async function Envoyer() {
  const u = await utilisateur();
  return (<div className="hero"><h1>Partager un fond</h1>
    <p>Envoie une image : Animia en fait un fond animé avec parallaxe et fluide, automatiquement. Chaque envoi est vérifié avant publication.</p>
    <div className="panel mut">Pas de personnes reconnaissables, de logos, de jeux ou de films : seulement tes créations ou des images libres de droits.</div>
    {u ? <Formulaire cats={CATS} modes={MODES} /> : <p><Link className="btn pri" href="/connexion">Connecte-toi</Link> pour envoyer une image.</p>}
  </div>);
}
