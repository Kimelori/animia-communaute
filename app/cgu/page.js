import Link from 'next/link';
export const metadata = { title: 'Conditions d’utilisation — Animia', description: 'Règles d’utilisation du site et de l’application Animia.' };

export default function CGU() {
  const contact = process.env.CONTACT_EMAIL || '';
  return (<div className="hero" style={{ maxWidth: 820 }}>
    <h1>Conditions d’utilisation</h1>
    <p className="mut">Dernière mise à jour : 7 décembre 2026</p>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>1. Qui sommes-nous</h2>
      <p>Animia est une application Windows de fonds d’écran animés, accompagnée d’un site communautaire où les membres partagent leurs créations. Le site et l’application sont édités par KiMel, à titre individuel. L’hébergement du site est assuré par Vercel Inc. (États-Unis).</p>
      {contact && <p>Contact : <a href={'mailto:' + contact} style={{ color: 'var(--a)' }}>{contact}</a></p>}
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>2. Utiliser Animia</h2>
      <ul>
        <li>L’application est gratuite. Les fonds d’écran de la communauté sont limités à <b>1 par jour</b> sans abonnement.</li>
        <li>Tu peux en prendre davantage avec des <b>crédits</b> (1 crédit = 1 fond, gagnés en regardant une publicité sur le site, dans la limite de 5 par jour) ou avec <b>Animia Pro</b>.</li>
        <li>Un compte est nécessaire pour partager un fond, aimer un fond, gagner des crédits ou passer Pro. Tu es responsable de ton mot de passe et de l’activité de ton compte.</li>
        <li>Il est interdit de contourner les limites (comptes multiples, automatisation des publicités, partage de clé de compte) : le compte concerné peut être suspendu.</li>
      </ul>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>3. Animia Pro</h2>
      <ul>
        <li>Animia Pro est un abonnement mensuel de <b>4 €</b> (TTC), sans engagement, qui débloque les fonds de la communauté sans limite et sans publicité.</li>
        <li>Le paiement est traité par <b>Stripe</b> : nous ne voyons ni ne stockons ton numéro de carte.</li>
        <li>Tu peux résilier à tout moment. La résiliation prend effet à la fin de la période déjà payée, et ton compte repasse alors en gratuit.</li>
        <li>Conformément au droit de la consommation, tu disposes d’un délai de rétractation de 14 jours pour un abonnement à un service numérique, sauf si tu demandes l’accès immédiat au service et reconnais perdre ce droit une fois le service pleinement exécuté. Pour toute demande de remboursement, utilise le contact ci-dessus.</li>
      </ul>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>4. Les fonds d’écran que tu partages</h2>
      <ul>
        <li>Tu ne peux partager que des contenus dont tu es l’auteur ou que tu as le droit de diffuser (images, vidéos, musiques éventuelles incluses).</li>
        <li>Sont interdits : les contenus illégaux, haineux, violents, à caractère sexuel, ou qui portent atteinte à une marque, une œuvre ou une personne.</li>
        <li>Chaque fond envoyé est relu avant d’être publié, et nous pouvons le refuser ou le retirer sans préavis.</li>
        <li>En envoyant un fond, tu nous autorises à l’héberger, l’afficher sur le site et le proposer en téléchargement aux membres, aussi longtemps qu’il reste publié. Tu en restes propriétaire, et tu peux demander son retrait à tout moment.</li>
      </ul>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>5. Publicités</h2>
      <p>Le site peut afficher des publicités (Google AdSense). Elles ne s’affichent jamais dans l’application. Les crédits gagnés en échange d’une publicité ne sont utilisables que dans Animia, n’ont aucune valeur en argent et ne sont ni transférables ni remboursables.</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>6. Responsabilité</h2>
      <p>Animia est fourni tel quel, sans garantie de disponibilité permanente. Les fonds animés peuvent consommer des ressources de ton ordinateur : tu peux les mettre en pause ou les arrêter depuis l’application. Dans la limite permise par la loi, nous ne sommes pas responsables des dommages indirects liés à l’utilisation du site ou de l’application.</p>
    </div>

    <div className="panel">
      <h2 style={{ marginTop: 0 }}>7. Suppression de compte et modifications</h2>
      <p>Tu peux demander la suppression de ton compte à tout moment (voir la <Link href="/confidentialite" style={{ color: 'var(--a)' }}>politique de confidentialité</Link>). Nous pouvons faire évoluer ces conditions ; la date de mise à jour en haut de page fait foi. Le droit français s’applique, et en cas de litige tu peux saisir les tribunaux compétents ou, en tant que consommateur, un médiateur de la consommation.</p>
    </div>
  </div>);
}
