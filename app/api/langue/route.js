import { NextResponse } from 'next/server';
import { LANGS } from '@/lib/tr';

export async function GET(req) {
  const l = new URL(req.url).searchParams.get('l');
  let back = new URL('/', req.url).href;
  try { const r = req.headers.get('referer'); if (r && new URL(r).origin === new URL(req.url).origin) back = r; } catch {}
  const res = NextResponse.redirect(back);
  if (LANGS[l]) res.cookies.set('lang', l, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  return res;
}
