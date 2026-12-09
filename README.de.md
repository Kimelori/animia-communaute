🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — Community

Animierte Hintergründe für Windows, von der Community gemacht, mit einem Fluid-Effekt, der auf deine Maus reagiert.

## ✨ Was es ist

Die Community-Website von Animia, der App, die deinen Windows-Desktop in einen animierten Hintergrund verwandelt. Mitglieder teilen ihre Kreationen, und die App lädt sie mit einem Klick herunter.

- **🖼️ Öffentliche Galerie** — Hintergründe nach Kategorie durchstöbern, mit Vorschau und Likes
- **📤 Bilder hochladen** — Teile deine Kreationen (JPEG), vor der Veröffentlichung geprüft
- **💧 Fluid-Einstellungen** — Kopiere den Code einer Einstellung aus der App und teile ihn
- **👤 Konten und Profile** — Deine Seite, deine Hintergründe, deine Favoriten
- **⭐ Animia Pro** — Exklusive Hintergründe und volle Anpassung
- **🌍 6 Sprachen** — Französisch, Englisch, Spanisch, Deutsch, Italienisch, Portugiesisch

## 🚀 Animia ausprobieren

Animia im Microsoft Store herunterladen, kostenlos.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Technik

- Next.js (App Router), bereitgestellt auf Vercel
- Postgres (Neon) für Konten, Hintergründe und Likes
- Vercel Blob für Bilder
- Stripe für das Pro-Angebot (Abo, Portal, Webhook)
- Signierte Sitzungen (JWT), gehashte Passwörter (bcrypt), serverseitig geprüfte Bilder

## 📦 Veröffentlichung (Vercel)

1. Lege diesen Ordner auf GitHub und wähle dann „Add New Project“ auf vercel.com.
2. Tab Storage: Neon (Postgres) und Blob hinzufügen (DATABASE_URL und BLOB_READ_WRITE_TOKEN werden automatisch erstellt).
3. Umgebungsvariablen: SESSION_SECRET (ein langer Zufallssatz), ADMIN_EMAIL (deine E-Mail), NEXT_PUBLIC_SITE_URL (die Adresse der Website).
4. Erstelle auf der Website ein Konto mit dieser E-Mail: Dann siehst du „Validierung“ im Menü.
5. Pro-Zahlung (optional): wiederkehrendes Produkt bei Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID; Webhook an /api/webhook (Ereignisse checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 App verbinden

- Variable ANIMIA_SITE=https://deine-seite.vercel.app: Prüfung der Pro-Schlüssel.
- Community-Katalog: https://deine-seite.vercel.app/catalog/catalog.json (Pro-Hintergründe brauchen ?cle=…).

---

Gemacht mit ❤️ von KiMel · [Orbit](https://orbit-kimel.netlify.app) — alle meine Apps
