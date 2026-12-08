import Stripe from 'stripe';
import { utilisateur, URL_SITE } from '@/lib/auth';
import { redirige } from '@/lib/util';

export async function POST(req) {
  const u = await utilisateur();
  if (!u) return redirige('/connexion', req);
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PRICE_ID) return redirige('/pro?e=' + encodeURIComponent("Le paiement n'est pas encore activé."), req);
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const s = await stripe.checkout.sessions.create({
    mode: 'subscription', line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }],
    subscription_data: { trial_period_days: 3 }, client_reference_id: String(u.id), customer_email: u.email,
    success_url: URL_SITE() + '/pro?ok=1', cancel_url: URL_SITE() + '/pro',
  });
  return Response.redirect(s.url, 303);
}
