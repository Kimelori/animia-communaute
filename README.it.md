🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — community

Sfondi animati per Windows, creati dalla community, con un fluido che reagisce al mouse.

## ✨ Che cos'è

Il sito della community di Animia, l'app che trasforma il desktop di Windows in uno sfondo animato. I membri condividono le loro creazioni e l'app le scarica con un clic.

- **🖼️ Galleria pubblica** — Sfoglia gli sfondi per categoria, con anteprima e like
- **📤 Invio di immagini** — Condividi le tue creazioni (JPEG), verificate prima della pubblicazione
- **💧 Impostazioni del fluido** — Copia il codice di un'impostazione dall'app e condividilo
- **👤 Account e profili** — La tua pagina, i tuoi sfondi, i tuoi preferiti
- **⭐ Animia Pro** — Sfondi esclusivi e personalizzazione completa
- **🌍 6 lingue** — Francese, inglese, spagnolo, tedesco, italiano, portoghese

## 🚀 Prova Animia

Scarica Animia dal Microsoft Store, gratis.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Tecnica

- Next.js (App Router), pubblicato su Vercel
- Postgres (Neon) per account, sfondi e like
- Vercel Blob per le immagini
- Stripe per l'offerta Pro (abbonamento, portale, webhook)
- Sessioni firmate (JWT), password con hash (bcrypt), immagini verificate lato server

## 📦 Messa online (Vercel)

1. Metti questa cartella su GitHub, poi «Add New Project» su vercel.com.
2. Scheda Storage: aggiungi Neon (Postgres) e Blob (le variabili DATABASE_URL e BLOB_READ_WRITE_TOKEN si creano da sole).
3. Variabili d'ambiente: SESSION_SECRET (una frase lunga a caso), ADMIN_EMAIL (la tua e-mail), NEXT_PUBLIC_SITE_URL (l'indirizzo del sito).
4. Crea il tuo account sul sito con quell'e-mail: vedrai «Convalida» nel menu.
5. Pagamento Pro (facoltativo): prodotto ricorrente su Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID; webhook verso /api/webhook (eventi checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 Collegare l'app

- Variabile ANIMIA_SITE=https://tuo-sito.vercel.app: verifica delle chiavi Pro.
- Catalogo della community: https://tuo-sito.vercel.app/catalog/catalog.json (gli sfondi Pro richiedono ?cle=…).

---

Fatto con ❤️ da KiMel · [Orbit](https://orbit-kimel.netlify.app) — tutte le mie app
