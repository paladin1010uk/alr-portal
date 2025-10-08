// app/view-as/set/route.js
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { decodeJwt } from 'jose';
import {  isALR } from '../../../src/lib/session'

export async function GET(req) {
  const url = new URL(req.url);
  const email = (url.searchParams.get('email') || '').trim();

  // Optional: only allow ALR staff to set "view as"
  const jar = await cookies();
  const session = jar.get('session')?.value;
  console.log (`Session: ${JSON.stringify(decodeJwt(session))}`)
  const sessionEmail = session ? decodeJwt(session)?.email : null;
  if (!isALR(sessionEmail)) {
    return new Response('Not allowed', { status: 403 });
  }

  // Set/replace the override cookie (do NOT touch session)
  const res = NextResponse.redirect(
    url.searchParams.get('to')
      ? new URL(url.searchParams.get('to'), req.url)
      : new URL(req.headers.get('referer') || '/', req.url),
    302
  );
  if (email) {
    res.cookies.set('ctxEmail', email, {
      path: '/',
      sameSite: 'lax',
      httpOnly: false, // matches how you’ve been using it
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24,
    });
  } else {
    // empty = clear override (optional)
    res.cookies.set('ctxEmail', '', { path: '/', maxAge: 0, sameSite: 'lax' });
  }
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
