export async function GET(req) {
  const res = new Response(null, { status: 302 })
  res.headers.append('Set-Cookie', 'session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0')
  res.headers.append('Set-Cookie', 'ctxEmail=; Path=/; SameSite=Lax; Max-Age=0');
  const domain = process.env.COGNITO_DOMAIN
  const clientId = process.env.COGNITO_CLIENT_ID
  const postLogout = encodeURIComponent(process.env.COGNITO_LOGOUT_REDIRECT_URI)
  const url = `${domain}/logout?client_id=${clientId}&logout_uri=${postLogout}`
  res.headers.set('Location', url)
  return res
}
