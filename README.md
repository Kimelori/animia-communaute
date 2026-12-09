🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — community

Animated wallpapers for Windows, made by the community, with a fluid effect that reacts to your mouse.

## ✨ What it is

The community website of Animia, the app that turns your Windows desktop into an animated wallpaper. Members share their creations and the app downloads them in one click.

- **🖼️ Public gallery** — Browse wallpapers by category, with previews and likes
- **📤 Image upload** — Share your creations (JPEG), reviewed before publication
- **💧 Fluid settings** — Copy a setting code from the app and share it
- **👤 Accounts and profiles** — Your page, your wallpapers, your favorites
- **⭐ Animia Pro** — Exclusive wallpapers and full customization
- **🌍 6 languages** — French, English, Spanish, German, Italian, Portuguese

## 🚀 Try Animia

Get Animia on the Microsoft Store — free.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Tech

- Next.js (App Router), deployed on Vercel
- Postgres (Neon) for accounts, wallpapers and likes
- Vercel Blob for images
- Stripe for the Pro plan (subscription, portal, webhook)
- Signed sessions (JWT), hashed passwords (bcrypt), images checked server-side

## 📦 Deployment (Vercel)

1. Put this folder on GitHub, then “Add New Project” on vercel.com.
2. Storage tab: add Neon (Postgres) and Blob (DATABASE_URL and BLOB_READ_WRITE_TOKEN are created automatically).
3. Environment variables: SESSION_SECRET (a long random phrase), ADMIN_EMAIL (your email), NEXT_PUBLIC_SITE_URL (the site address).
4. Create your account on the site with that email: you will then see “Validation” in the menu.
5. Pro payments (optional): recurring product on Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID; webhook to /api/webhook (events checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 Connect the app

- Variable ANIMIA_SITE=https://your-site.vercel.app: Pro key verification.
- Community catalog: https://your-site.vercel.app/catalog/catalog.json (Pro wallpapers need ?cle=…).

---

Made with ❤️ by KiMel · [Orbit](https://orbit-kimel.netlify.app) — all my apps
