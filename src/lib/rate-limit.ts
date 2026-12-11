import "server-only";
import { headers } from "next/headers";

/**
 * In-memory fixed-window rate limiter. Deliberately simple for the MVP:
 * it is per-process, so it resets on redeploy and does not share state across
 * multiple server instances. That's an acceptable tradeoff for an MVP on a
 * single instance, but must move to a shared store (Redis/Upstash) before
 * scaling past one instance or it stops limiting anything meaningfully.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  return headerList.get("x-real-ip") ?? "unknown";
}

interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
}

export function checkRateLimit(key: string, limit: number, windowSeconds: number): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { allowed: true };
  }

  if (bucket.count >= limit) {
    return { allowed: false, retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000) };
  }

  bucket.count += 1;
  return { allowed: true };
}
