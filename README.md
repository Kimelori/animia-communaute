# Animia — site communauté

Galerie publique, envoi d'images avec validation, comptes/profils, likes, fonds et offre Pro, catalogue consommé par l'appli.

## Mise en ligne (Vercel)
1. Mets ce dossier sur GitHub puis « Add New Project » sur vercel.com.
2. Onglet **Storage** : ajoute **Neon (Postgres)** et **Blob** (les variables DATABASE_URL et BLOB_READ_WRITE_TOKEN se créent seules).
3. Variables d'environnement : `SESSION_SECRET` (longue phrase au hasard), `ADMIN_EMAIL` (ton e-mail), `NEXT_PUBLIC_SITE_URL` (l'adresse du site).
4. Crée ton compte sur le site avec cet e-mail : tu vois alors « Validation » dans le menu.
5. Paiement Pro (optionnel) : produit récurrent sur Stripe → `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` ; webhook vers `/api/webhook` (évènements `checkout.session.completed`, `customer.subscription.deleted`) → `STRIPE_WEBHOOK_SECRET`.

## Brancher l'appli
- Variable `ANIMIA_SITE=https://ton-site.vercel.app` : vérification des clés Pro.
- Catalogue communauté : `https://ton-site.vercel.app/catalog/catalog.json` (les fonds Pro demandent `?cle=…`).
