import Stripe from 'stripe';
import { db } from '@/lib/db';
import { utilisateur, URL_SITE } from '@/lib/auth';
import { redirige } from '@/lib/util';

export async function POST(req) {
  const u = await utilisateur();
  if (!u) return redirige('/connexion', req);
  if (!process.env.STRIPE_SECRET_KEY) return redirige('/pro?e=' + encodeURIComponent("Le paiement n'est pas encore activé."), req);
  const q = await db();
  const c = (await q`SELECT stripe_client FROM users WHERE id = ${u.id}`)[0]?.stripe_client;
  if (!c) return redirige('/pro?e=' + encodeURIComponent('Aucun abonnement trouvé pour ce compte.'), req);
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const s = await stripe.billingPortal.sessions.create({ customer: c, return_url: URL_SITE() + '/pro' });
    return Response.redirect(s.url, 303);
  } catch { return redirige('/pro?e=' + encodeURIComponent("Impossible d'ouvrir la gestion de l'abonnement pour le moment."), req); }
}
