<div align="center">

# 🌌 Animia — communauté

**Des fonds d'écran animés pour Windows, créés par la communauté, avec un fluide qui réagit à ta souris.**

[![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-Animia-0078D4?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9PHMMGDKJ37F)
[![Site](https://img.shields.io/badge/Site-communaut%C3%A9-34c759)](https://animia-communaute.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![Langues](https://img.shields.io/badge/langues-FR%20·%20EN%20·%20ES%20·%20DE%20·%20IT%20·%20PT-30d5c8)

</div>

---

## ✨ Ce que c'est

Le site de la communauté d'**Animia**, l'appli qui transforme ton bureau Windows en fond d'écran animé. Les membres y partagent leurs créations et l'appli les télécharge en un clic.

| | |
|---|---|
| 🖼️ **Galerie publique** | Parcours les fonds par catégorie, avec aperçu et likes |
| 📤 **Envoi d'images** | Partage tes créations (JPEG), validées avant publication |
| 💧 **Réglages de fluide** | Copie le code d'un réglage depuis l'appli et partage-le |
| 👤 **Comptes et profils** | Ta page, tes fonds, tes favoris |
| ⭐ **Animia Pro** | Fonds exclusifs et personnalisation complète |
| 🌍 **6 langues** | Français, anglais, espagnol, allemand, italien, portugais |

## 🚀 Essayer Animia

**[Télécharger Animia sur le Microsoft Store](https://apps.microsoft.com/detail/9PHMMGDKJ37F)**, gratuit.

## 🛠️ Technique

- **Next.js** (App Router), déployé sur **Vercel**
- **Postgres (Neon)** pour les comptes, fonds et likes
- **Vercel Blob** pour les images
- **Stripe** pour l'offre Pro (abonnement, portail, webhook)
- Sessions signées (JWT), mots de passe hachés (bcrypt), images vérifiées côté serveur

## 📦 Mise en ligne (Vercel)

1. Mets ce dossier sur GitHub, puis « Add New Project » sur vercel.com.
2. Onglet Storage : ajoute Neon (Postgres) et Blob (les variables `DATABASE_URL` et `BLOB_READ_WRITE_TOKEN` se créent seules).
3. Variables d'environnement : `SESSION_SECRET` (longue phrase au hasard), `ADMIN_EMAIL` (ton e-mail), `NEXT_PUBLIC_SITE_URL` (l'adresse du site).
4. Crée ton compte sur le site avec cet e-mail : tu vois alors « Validation » dans le menu.
5. Paiement Pro (optionnel) : produit récurrent sur Stripe → `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` ; webhook vers `/api/webhook` (évènements `checkout.session.completed`, `customer.subscription.deleted`) → `STRIPE_WEBHOOK_SECRET`.

## 🔌 Brancher l'appli

- Variable `ANIMIA_SITE=https://ton-site.vercel.app` : vérification des clés Pro.
- Catalogue communauté : `https://ton-site.vercel.app/catalog/catalog.json` (les fonds Pro demandent `?cle=…`).

---

<div align="center">

**English:** community website for **Animia**, an animated wallpaper app for Windows with a fluid effect that follows your mouse. [Get it on the Microsoft Store](https://apps.microsoft.com/detail/9PHMMGDKJ37F).

Fait avec ❤️ par **KiMel** · [Orbit — toutes mes applis](https://orbit-kimel.netlify.app)

</div>
