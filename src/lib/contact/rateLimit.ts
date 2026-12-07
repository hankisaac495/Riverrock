/**
 * Simple per-IP limit: 5 submissions per 10 minutes.
 *
 * In-memory, so each server instance counts on its own. Good enough to stop
 * casual abuse. TODO(phase 5): move to a shared store (e.g. Vercel KV /
 * Upstash) if spam gets through.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX;
}
