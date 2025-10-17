const windows = new Map<string, { count: number; expires: number }>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const record = windows.get(key);
  if (!record || record.expires < now) {
    windows.set(key, { count: 1, expires: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }
  if (record.count >= limit) {
    return { success: false, retryAfter: record.expires - now };
  }
  record.count += 1;
  return { success: true, remaining: limit - record.count };
}
