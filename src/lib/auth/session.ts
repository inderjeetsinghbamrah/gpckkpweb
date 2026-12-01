import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import type { AuthSession } from '@/types/database';

export const SESSION_COOKIE_NAME = 'gpckot_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSigningSecret(): string {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) {
    throw new Error('SUPABASE_SECRET_KEY is required for session signing.');
  }
  return secret;
}

interface SignedPayload {
  session: AuthSession;
  exp: number;
}

export function createSessionToken(session: AuthSession): string {
  const payload: SignedPayload = {
    session,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AuthSession | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SignedPayload;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed.session;
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<AuthSession | null> {
  const session = await getServerSession();
  if (!session) return null;
  if (session.role !== 'admin' && session.role !== 'superadmin') return null;
  return session;
}
