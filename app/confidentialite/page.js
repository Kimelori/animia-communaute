import Link from 'next/link';
export const metadata = { title: 'Confidentialité — Animia', description: 'Les données que nous collectons, pourquoi et comment les supprimer.' };

export default function Confidentialite() {
  const contact = process.env.CONTACT_EMAIL || '';
  return (<div className="hero" style={{ maxWidth: 820 }}>
    <h1>Politique de confidentialité</h1>
    <p className="mut">Dernière mise à jour : 7 décembre 2026</p>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Responsable du traitement</h2>
      <p>KiMel, éditeur d’Animia (voir les <Link href="/cgu" style={{ color: 'var(--a)' }}>conditions d’utilisation</Link>).{contact && <> Contact : <a href={'mailto:' + contact} style={{ color: 'var(--a)' }}>{contact}</a>.</>}</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Ce que nous collectons</h2>
      <ul>
        <li><b>Ton compte :</b> adresse e-mail, pseudo et mot de passe (stocké uniquement sous forme chiffrée, illisible), ainsi qu’une clé personnelle qui relie l’application à ton compte.</li>
        <li><b>Ton activité :</b> les fonds que tu partages, les fonds que tu aimes, tes crédits et les fonds que tu as pris avec un crédit.</li>
        <li><b>Ton abonnement :</b> si tu passes Pro, Stripe nous indique que ton paiement a réussi et nous donne un identifiant client. <b>Nous ne recevons jamais ton numéro de carte.</b></li>
        <li><b>Données techniques :</b> comme tout site, notre hébergeur reçoit des journaux techniques (adresse IP, navigateur) pour assurer le bon fonctionnement et la sécurité.</li>
      </ul>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Pourquoi</h2>
      <ul>
        <li>Faire fonctionner ton compte, les limites quotidiennes, les crédits et l’abonnement Pro (exécution du service).</li>
        <li>Afficher les fonds partagés par la communauté et modérer les envois (intérêt légitime).</li>
        <li>Financer le service grâce aux publicités affichées sur le site (voir ci-dessous).</li>
      </ul>
      <p>Nous ne vendons pas tes données et ne t’envoyons pas de messages publicitaires.</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Publicités et cookies</h2>
      <p>Le site peut afficher des publicités de <b>Google AdSense</b>. Google peut utiliser des cookies pour diffuser et mesurer des annonces, éventuellement personnalisées si tu y consens. Tu peux gérer ces choix dans la fenêtre de consentement du site et dans les paramètres d’annonces de ton compte Google. Pour en savoir plus : <a href="https://policies.google.com/technologies/ads" style={{ color: 'var(--a)' }}>policies.google.com/technologies/ads</a>. Aucune publicité n’est affichée dans l’application Animia.</p>
      <p>Pour te garder connecté, le site utilise un cookie de session indispensable à son fonctionnement.</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Qui reçoit tes données</h2>
      <ul>
        <li><b>Vercel</b> (hébergement du site et des fichiers, États-Unis).</li>
        <li><b>Neon</b> (base de données).</li>
        <li><b>Stripe</b> (paiement de l’abonnement Pro).</li>
        <li><b>Google</b> (publicités AdSense).</li>
      </ul>
      <p>Certains de ces prestataires sont situés hors de l’Union européenne ; ils s’appuient sur des garanties reconnues (clauses contractuelles types ou cadre de protection des données UE-États-Unis).</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Combien de temps</h2>
      <p>Tes données de compte sont conservées tant que ton compte existe. Si tu le supprimes, elles sont effacées, sauf ce que la loi nous oblige à garder (par exemple les justificatifs de paiement, conservés par Stripe).</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Tes droits</h2>
      <p>Tu peux demander l’accès à tes données, leur correction, leur suppression, leur export, ou t’opposer à leur traitement. {contact ? <>Écris-nous à <a href={'mailto:' + contact} style={{ color: 'var(--a)' }}>{contact}</a>.</> : 'Utilise le contact indiqué sur le site.'} Tu peux aussi introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" style={{ color: 'var(--a)' }}>cnil.fr</a>).</p>
      <p>Cette page peut évoluer ; la date de mise à jour en haut fait foi.</p>
    </div>
  </div>);
}
