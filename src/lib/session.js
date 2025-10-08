import { cookies, headers } from 'next/headers';
import { decodeJwt } from 'jose';

export async function getSessionEmail() {
  const jar = await cookies();
  const token = jar.get('session')?.value;
  if (!token) return null;
  return decodeJwt(token)?.email || null;
}

export async function getEffectiveEmail() {
  const jar = await cookies();
  const override = jar.get('ctxEmail')?.value;
  //console.log (`Override: ${override}`)
  if (override) return override;

  const h = await headers();
  const fromHeader = h.get('x-id-email');
  //console.log (`Header: ${fromHeader}`)
  if (fromHeader) return fromHeader;

  const token = jar.get('session')?.value;
  //console.log (`Token: ${token}`)
  if (!token) return null;
  return decodeJwt(token)?.email || null;
}

export function isALR(email) {
  console.log (`Email: ${email}`)
  return typeof email === 'string' && email.toLowerCase().endsWith('@alrmusic.co.uk') || email.toLowerCase().endsWith('@strategicit.co.uk')
}
