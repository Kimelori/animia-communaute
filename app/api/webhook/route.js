import Stripe from 'stripe';
import { db } from '@/lib/db';

export async function POST(req) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return new Response('désactivé', { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let ev;
  try { ev = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET); }
  catch { return new Response('signature invalide', { status: 400 }); }
  const q = await db();
  if (ev.type === 'checkout.session.completed') {
    const s = ev.data.object;
    await q`UPDATE users SET pro = TRUE, stripe_client = ${s.customer} WHERE id = ${Number(s.client_reference_id)}`;
  } else if (ev.type === 'customer.subscription.deleted') {
    await q`UPDATE users SET pro = FALSE WHERE stripe_client = ${ev.data.object.customer}`;
  }
  return new Response('ok');
}
