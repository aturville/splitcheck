import { NextRequest, NextResponse } from 'next/server';
import { redis } from '@/lib/redis';

// Called daily by Vercel Cron (vercel.json). Free Upstash databases are archived after a
// stretch with no traffic, which takes the whole app down, so touch it once a day.
export async function GET(req: NextRequest) {
  // When CRON_SECRET is set in Vercel, its cron sends it as a bearer token; reject anyone else
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const at = new Date().toISOString();
    await redis.set('keepalive', at, { ex: 60 * 60 * 24 * 7 });
    return NextResponse.json({ ok: true, at });
  } catch (err) {
    console.error('Keep-alive failed', err);
    return new NextResponse('Storage is unavailable. Check the Upstash Redis connection.', { status: 503 });
  }
}
