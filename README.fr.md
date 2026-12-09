🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — communauté

Des fonds d'écran animés pour Windows, créés par la communauté, avec un fluide qui réagit à ta souris.

## ✨ Ce que c'est

Le site de la communauté d'Animia, l'appli qui transforme ton bureau Windows en fond d'écran animé. Les membres y partagent leurs créations et l'appli les télécharge en un clic.

- **🖼️ Galerie publique** — Parcours les fonds par catégorie, avec aperçu et likes
- **📤 Envoi d'images** — Partage tes créations (JPEG), validées avant publication
- **💧 Réglages de fluide** — Copie le code d'un réglage depuis l'appli et partage-le
- **👤 Comptes et profils** — Ta page, tes fonds, tes favoris
- **⭐ Animia Pro** — Fonds exclusifs et personnalisation complète
- **🌍 6 langues** — Français, anglais, espagnol, allemand, italien, portugais

## 🚀 Essayer Animia

Télécharger Animia sur le Microsoft Store, gratuit.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Technique

- Next.js (App Router), déployé sur Vercel
- Postgres (Neon) pour les comptes, fonds et likes
- Vercel Blob pour les images
- Stripe pour l'offre Pro (abonnement, portail, webhook)
- Sessions signées (JWT), mots de passe hachés (bcrypt), images vérifiées côté serveur

## 📦 Mise en ligne (Vercel)

1. Mets ce dossier sur GitHub, puis « Add New Project » sur vercel.com.
2. Onglet Storage : ajoute Neon (Postgres) et Blob (les variables DATABASE_URL et BLOB_READ_WRITE_TOKEN se créent seules).
3. Variables d'environnement : SESSION_SECRET (longue phrase au hasard), ADMIN_EMAIL (ton e-mail), NEXT_PUBLIC_SITE_URL (l'adresse du site).
4. Crée ton compte sur le site avec cet e-mail : tu vois alors « Validation » dans le menu.
5. Paiement Pro (optionnel) : produit récurrent sur Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID ; webhook vers /api/webhook (évènements checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 Brancher l'appli

- Variable ANIMIA_SITE=https://ton-site.vercel.app : vérification des clés Pro.
- Catalogue communauté : https://ton-site.vercel.app/catalog/catalog.json (les fonds Pro demandent ?cle=…).

---

Fait avec ❤️ par KiMel · [Orbit](https://orbit-kimel.netlify.app) — toutes mes applis
