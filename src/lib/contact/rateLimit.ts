import "server-only";
import { createHash } from "node:crypto";

/**
 * Per-visitor limit: 5 submissions per 10 minutes.
 *
 * Uses a shared Upstash Redis store when configured (Vercel Marketplace →
 * Upstash for Redis sets KV_REST_API_URL / KV_REST_API_TOKEN), so every
 * server instance counts together. Without it, or if the store can't be
 * reached, each instance counts on its own in memory.
 *
 * Only a hash of the IP address is used as the key, never the address itself.
 */
const WINDOW_S = 10 * 60;
const MAX = 5;

export async function isRateLimited(ip: string, now = Date.now()): Promise<boolean> {
  const key = `contact:${createHash("sha256").update(ip).digest("hex").slice(0, 32)}`;
  const shared = await sharedCount(key);
  return (shared ?? memoryCount(key, now)) > MAX;
}

// ---------- shared (Upstash Redis REST) ----------

async function sharedCount(key: string): Promise<number | null> {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    // Fixed window: count up, and start the 10-minute clock on the first hit.
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, String(WINDOW_S), "NX"],
      ]),
      signal: AbortSignal.timeout(2000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`store responded ${res.status}`);
    const [incr] = (await res.json()) as [{ result?: number; error?: string }];
    if (typeof incr?.result !== "number") throw new Error(incr?.error || "unexpected reply");
    return incr.result;
  } catch (err) {
    console.warn("[contact] rate-limit store unavailable, using memory", err instanceof Error ? err.message : err);
    return null;
  }
}

// ---------- fallback (per instance) ----------

const hits = new Map<string, number[]>();

function memoryCount(key: string, now: number): number {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_S * 1000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length;
}
