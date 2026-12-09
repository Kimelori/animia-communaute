🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — comunidad

Fondos de pantalla animados para Windows, creados por la comunidad, con un fluido que reacciona al ratón.

## ✨ Qué es

El sitio de la comunidad de Animia, la app que convierte tu escritorio de Windows en un fondo animado. Los miembros comparten sus creaciones y la app las descarga con un clic.

- **🖼️ Galería pública** — Explora los fondos por categoría, con vista previa y likes
- **📤 Subida de imágenes** — Comparte tus creaciones (JPEG), revisadas antes de publicarse
- **💧 Ajustes de fluido** — Copia el código de un ajuste desde la app y compártelo
- **👤 Cuentas y perfiles** — Tu página, tus fondos, tus favoritos
- **⭐ Animia Pro** — Fondos exclusivos y personalización completa
- **🌍 6 idiomas** — Francés, inglés, español, alemán, italiano, portugués

## 🚀 Probar Animia

Descarga Animia en la Microsoft Store, gratis.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Técnica

- Next.js (App Router), desplegado en Vercel
- Postgres (Neon) para cuentas, fondos y likes
- Vercel Blob para las imágenes
- Stripe para la oferta Pro (suscripción, portal, webhook)
- Sesiones firmadas (JWT), contraseñas con hash (bcrypt), imágenes verificadas en el servidor

## 📦 Puesta en línea (Vercel)

1. Sube esta carpeta a GitHub y luego «Add New Project» en vercel.com.
2. Pestaña Storage: añade Neon (Postgres) y Blob (las variables DATABASE_URL y BLOB_READ_WRITE_TOKEN se crean solas).
3. Variables de entorno: SESSION_SECRET (una frase larga al azar), ADMIN_EMAIL (tu correo), NEXT_PUBLIC_SITE_URL (la dirección del sitio).
4. Crea tu cuenta en el sitio con ese correo: verás «Validación» en el menú.
5. Pago Pro (opcional): producto recurrente en Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID; webhook a /api/webhook (eventos checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 Conectar la app

- Variable ANIMIA_SITE=https://tu-sitio.vercel.app: verificación de las claves Pro.
- Catálogo de la comunidad: https://tu-sitio.vercel.app/catalog/catalog.json (los fondos Pro piden ?cle=…).

---

Hecho con ❤️ por KiMel · [Orbit](https://orbit-kimel.netlify.app) — todas mis apps
