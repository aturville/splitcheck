import { Redis } from '@upstash/redis';

// KV_* vars come from the Vercel Upstash integration; UPSTASH_* is the older manual setup
export const redis = new Redis({
  url: (process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL)!,
  token: (process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN)!,
});
