import { createRemoteJWKSet, jwtVerify } from 'jose'
import { NextResponse } from 'next/server'

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const code = searchParams.get('code')
  if (!code) return new Response('Missing code', { status: 400 })

  const domain = process.env.COGNITO_DOMAIN
  const tokenUrl = `${domain}/oauth2/token`

  const form = new URLSearchParams()
  form.set('grant_type', 'authorization_code')
  form.set('code', code)
  form.set('redirect_uri', process.env.COGNITO_REDIRECT_URI)
  form.set('client_id', process.env.COGNITO_CLIENT_ID)

  // Basic auth with client secret
  const basic = Buffer.from(`${process.env.COGNITO_CLIENT_ID}:${process.env.COGNITO_CLIENT_SECRET}`).toString('base64')

  const resp = await fetch(tokenUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: `Basic ${basic}` },
    body: form.toString(),
    cache: 'no-store',
  })

  if (!resp.ok) {
    const text = await resp.text()
    return new Response(`Token exchange failed: ${text}`, { status: 502 })
  }

  const tokens = await resp.json() // { id_token, access_token, refresh_token? }
  const idToken = tokens.id_token

  // Verify ID token before trusting it
  const issuer = process.env.COGNITO_ISSUER
  const jwks = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`))
  await jwtVerify(idToken, jwks, { issuer, audience: process.env.COGNITO_CLIENT_ID })

  // Set secure httpOnly cookie
  const res = NextResponse.redirect(new URL('/', req.url), { status: 302})
  res.cookies.set({
    name: 'session',
    value: idToken,
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 3600,
    secure: process.env.NODE_ENV === 'production', // false on localhost
  })
  return res
}
