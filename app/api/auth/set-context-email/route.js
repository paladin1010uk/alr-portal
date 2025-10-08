import { cookies } from 'next/headers'

export async function POST(req) {
  const body = await req.formData()
  const email = String(body.get('email') || '').trim()
  // minimal guard; add stricter validation if needed
  const jar = cookies()
  jar.set('ctxEmail', email, { path: '/', httpOnly: false, secure: true, sameSite: 'Lax', maxAge: 60 * 60 * 6 }) // 6h
  return new Response(null, { status: 204 })
}
