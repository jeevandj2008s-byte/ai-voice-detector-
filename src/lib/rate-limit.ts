import { createAdminClient } from '@/lib/supabase/admin';

export interface RateLimitResult {
  allowed: boolean;
  count: number;
  remaining: number;
  resetInSeconds: number;
}

const memoryWindows = new Map<string, { windowStartMs: number; count: number }>();

function checkMemoryRateLimit(key: string, limit: number, windowSeconds: number): RateLimitResult {
  const nowMs = Date.now();
  const windowMs = windowSeconds * 1000;
  const windowStartMs = Math.floor(nowMs / windowMs) * windowMs;
  const resetInSeconds = Math.max(1, Math.ceil((windowStartMs + windowMs - nowMs) / 1000));

  const current = memoryWindows.get(key);
  if (!current || current.windowStartMs !== windowStartMs) {
    memoryWindows.set(key, { windowStartMs, count: 1 });
    return {
      allowed: true,
      count: 1,
      remaining: Math.max(0, limit - 1),
      resetInSeconds,
    };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      count: current.count,
      remaining: 0,
      resetInSeconds,
    };
  }

  current.count += 1;
  return {
    allowed: true,
    count: current.count,
    remaining: Math.max(0, limit - current.count),
    resetInSeconds,
  };
}

/**
 * Checks and updates rate limits using PostgreSQL rate_limits table,
 * with an in-memory fallback when service-role credentials are unavailable.
 */
export async function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds = 3600
): Promise<RateLimitResult> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return checkMemoryRateLimit(key, limit, windowSeconds);
  }

  const admin = createAdminClient();
  const nowMs = Date.now();
  const windowMs = windowSeconds * 1000;
  const windowStartMs = Math.floor(nowMs / windowMs) * windowMs;
  const windowStart = new Date(windowStartMs).toISOString();
  const resetInSeconds = Math.max(1, Math.ceil((windowStartMs + windowMs - nowMs) / 1000));

  try {
    const { data: existing, error: selectErr } = await admin
      .from('rate_limits')
      .select('count')
      .eq('key', key)
      .eq('window_start', windowStart)
      .maybeSingle();

    if (selectErr) {
      return checkMemoryRateLimit(key, limit, windowSeconds);
    }

    if (!existing) {
      await admin.from('rate_limits').insert({
        key,
        window_start: windowStart,
        count: 1,
      });

      return {
        allowed: true,
        count: 1,
        remaining: Math.max(0, limit - 1),
        resetInSeconds,
      };
    }

    if (existing.count >= limit) {
      return {
        allowed: false,
        count: existing.count,
        remaining: 0,
        resetInSeconds,
      };
    }

    const nextCount = existing.count + 1;
    await admin
      .from('rate_limits')
      .update({ count: nextCount })
      .eq('key', key)
      .eq('window_start', windowStart);

    return {
      allowed: true,
      count: nextCount,
      remaining: Math.max(0, limit - nextCount),
      resetInSeconds,
    };
  } catch (err) {
    console.warn('[rate-limit] Falling back to in-memory rate limiter:', err);
    return checkMemoryRateLimit(key, limit, windowSeconds);
  }
}
