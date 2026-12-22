// Sliding window per key, kept in memory.
// Limit on serverless: each warm instance has its own counters and they reset on cold start,
// so this stops simple floods only. It is not a global quota.
const hits = new Map();
export function allow(key, { limit = 30, windowMs = 60_000, now = Date.now() } = {}) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}
