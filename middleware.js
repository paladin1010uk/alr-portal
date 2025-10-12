// middleware.js (project root)
import { NextResponse } from 'next/server'
import { createRemoteJWKSet, jwtVerify } from 'jose'

const issuer = process.env.COGNITO_ISSUER
const audience = process.env.COGNITO_CLIENT_ID
const jwks = issuer ? createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`)) : null


export async function middleware(req) {

  const { pathname } = new URL(req.url)
   console.log(`[${pathname}] hit`, new Date().toISOString(), 'PORT=', process.env.PORT)

  // Only allow framework assets and the auth endpoints without a session
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/api/health') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/api/auth/callback')
  ) {
    return NextResponse.next()
  }

  const token = req.cookies.get('session')?.value
  if (!token || !jwks || !issuer || !audience) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  try {
    await jwtVerify(token, jwks, { issuer, audience })
    return NextResponse.next()
  } catch {
    const res = NextResponse.redirect(new URL('/login', req.url))
    res.cookies.set('session', '', { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 0, secure: process.env.NODE_ENV === 'production' })
    return res
  }
}

export const config = {
  matcher: ['/((?!_next|favicon\\.ico|_health\\.txt|api/health).*)', '/((?!_next|favicon.ico).*)'], // protect everything except assets
}
