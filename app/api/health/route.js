export async function GET() {
   console.log('[health] hit', new Date().toISOString(), 'PORT=', process.env.PORT)
  return new Response('ok', { status: 200 })
}
