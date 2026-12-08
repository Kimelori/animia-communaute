import Stripe from 'stripe';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) return new Response('non configuré', { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let ev;
  try { ev = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature') || '', process.env.STRIPE_WEBHOOK_SECRET); }
  catch { return new Response('signature invalide', { status: 400 }); }
  const q = await db();
  const o = ev.data.object;
  if (ev.type === 'checkout.session.completed' && o.client_reference_id) {
    await q`UPDATE users SET pro = TRUE, stripe_client = ${String(o.customer || '')} WHERE id = ${Number(o.client_reference_id)}`;
  } else if (ev.type === 'customer.subscription.deleted' && o.customer) {
    await q`UPDATE users SET pro = FALSE WHERE stripe_client = ${String(o.customer)} AND LOWER(email) <> LOWER(${process.env.ADMIN_EMAIL || ''})`;
  }
  return Response.json({ ok: true });
}
