export const metadata = { title: 'Télécharger Animia pour Windows', description: 'Installe Animia, l’application de fonds d’écran animés pour Windows.' };

const FICHIER = 'https://github.com/Kimelori/animia/releases/latest/download/Animia-Setup-1.0.0.exe';
const VERSIONS = 'https://github.com/Kimelori/animia/releases/latest';

export default function Telecharger() {
  return (<div className="hero" style={{ maxWidth: 820 }}>
    <h1>Télécharger Animia</h1>
    <p>Des fonds d’écran animés qui suivent ton curseur, pour Windows 10 et 11. Gratuit.</p>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '22px 0 8px' }}>
      <a className="btn pri" href={FICHIER}>Télécharger pour Windows (v1.0.0)</a>
      <a className="btn" href={VERSIONS}>Toutes les versions</a>
    </div>
    <p className="mut" style={{ fontSize: 14 }}>Fichier d’environ 90 Mo · Windows 10 ou 11, 64 bits.</p>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Installer en 3 étapes</h2>
      <ol>
        <li>Télécharge le fichier <b>Animia-Setup-1.0.0.exe</b> et ouvre-le.</li>
        <li>Si Windows affiche « Windows a protégé votre PC », clique sur <b>Informations complémentaires</b>, puis sur <b>Exécuter quand même</b>. Cet avertissement apparaît pour toutes les applications récentes d’un créateur indépendant : il disparaîtra quand Animia sera publiée sur le Microsoft Store.</li>
        <li>Lance Animia depuis le Bureau, choisis un fond, c’est tout.</li>
      </ol>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Bon à savoir</h2>
      <ul>
        <li>Les fonds de la communauté sont limités à 1 par jour sans abonnement. Tu peux en débloquer d’autres avec des crédits ou avec Animia Pro.</li>
        <li>Pour désinstaller, passe par Paramètres de Windows, Applications.</li>
      </ul>
    </div>
  </div>);
}
