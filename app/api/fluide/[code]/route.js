import { reglagesDe } from '@/lib/fluide';
export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { code } = await params;
  const o = await reglagesDe(code);
  return o ? Response.json({ ok: true, fluide: o }, { headers: { 'Cache-Control': 'no-store' } }) : Response.json({ ok: false }, { status: 404 });
}
