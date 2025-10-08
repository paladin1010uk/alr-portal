// app/view-as/revert/route.js
import { NextResponse } from 'next/server';

export async function GET(req) {
  const url = new URL(req.url);
  const to  = url.searchParams.get('to') || '/'; // default to dashboard

  const res = NextResponse.redirect(new URL(to, req.url), 302);

  // IMPORTANT: only clear the ctxEmail override; do NOT touch the session cookie
  res.cookies.set('ctxEmail', '', {
    path: '/',
    maxAge: 0,           // delete
    sameSite: 'lax',
    httpOnly: false,     // matches how you set it
    secure: process.env.NODE_ENV === 'production',
  });

  // avoid caching this redirect
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
