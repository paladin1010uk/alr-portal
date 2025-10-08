export async function GET() {
  const domain = process.env.COGNITO_DOMAIN
  const clientId = process.env.COGNITO_CLIENT_ID
  const redirect = encodeURIComponent(process.env.COGNITO_REDIRECT_URI)
  const url = `${domain}/oauth2/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirect}&scope=openid+email+profile`
  return Response.redirect(url, 302)
}
