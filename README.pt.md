🇬🇧 [English](README.md) · 🇫🇷 [Français](README.fr.md) · 🇪🇸 [Español](README.es.md) · 🇩🇪 [Deutsch](README.de.md) · 🇮🇹 [Italiano](README.it.md) · 🇵🇹 [Português](README.pt.md)

# 🌌 Animia — comunidade

Fundos de ecrã animados para Windows, criados pela comunidade, com um fluido que reage ao rato.

## ✨ O que é

O site da comunidade do Animia, a aplicação que transforma o ambiente de trabalho do Windows num fundo animado. Os membros partilham as suas criações e a aplicação descarrega-as com um clique.

- **🖼️ Galeria pública** — Explora os fundos por categoria, com pré-visualização e gostos
- **📤 Envio de imagens** — Partilha as tuas criações (JPEG), validadas antes de serem publicadas
- **💧 Definições do fluido** — Copia o código de uma definição na aplicação e partilha-o
- **👤 Contas e perfis** — A tua página, os teus fundos, os teus favoritos
- **⭐ Animia Pro** — Fundos exclusivos e personalização completa
- **🌍 6 idiomas** — Francês, inglês, espanhol, alemão, italiano, português

## 🚀 Experimentar o Animia

Descarrega o Animia na Microsoft Store, grátis.

https://apps.microsoft.com/detail/9PHMMGDKJ37F

## 🛠️ Técnica

- Next.js (App Router), alojado na Vercel
- Postgres (Neon) para contas, fundos e gostos
- Vercel Blob para as imagens
- Stripe para a oferta Pro (subscrição, portal, webhook)
- Sessões assinadas (JWT), palavras-passe com hash (bcrypt), imagens verificadas no servidor

## 📦 Colocação online (Vercel)

1. Põe esta pasta no GitHub e depois «Add New Project» em vercel.com.
2. Separador Storage: adiciona Neon (Postgres) e Blob (as variáveis DATABASE_URL e BLOB_READ_WRITE_TOKEN criam-se sozinhas).
3. Variáveis de ambiente: SESSION_SECRET (uma frase longa ao acaso), ADMIN_EMAIL (o teu e-mail), NEXT_PUBLIC_SITE_URL (o endereço do site).
4. Cria a tua conta no site com esse e-mail: vais ver «Validação» no menu.
5. Pagamento Pro (opcional): produto recorrente no Stripe → STRIPE_SECRET_KEY, STRIPE_PRICE_ID; webhook para /api/webhook (eventos checkout.session.completed, customer.subscription.deleted) → STRIPE_WEBHOOK_SECRET.

## 🔌 Ligar a aplicação

- Variável ANIMIA_SITE=https://o-teu-site.vercel.app: verificação das chaves Pro.
- Catálogo da comunidade: https://o-teu-site.vercel.app/catalog/catalog.json (os fundos Pro pedem ?cle=…).

---

Feito com ❤️ por KiMel · [Orbit](https://orbit-kimel.netlify.app) — todas as minhas apps
