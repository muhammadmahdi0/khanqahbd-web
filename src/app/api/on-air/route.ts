import { NextResponse } from "next/server";
import { apiBase, LIVE_STREAM_URL } from "@/lib/config";

export const dynamic = "force-dynamic";

/** Proxy for GET {api}/on-air so the browser can poll live status without CORS. */
export async function GET() {
  try {
    const r = await fetch(`${apiBase()}/on-air`, {
      signal: AbortSignal.timeout(6000), cache: "no-store",
      headers: { accept: "application/json" },
    });
    if (!r.ok) throw new Error(`upstream ${r.status}`);
    const j = await r.json().catch(() => null);
    return NextResponse.json(
      { live: j?.data?.status === true, url: LIVE_STREAM_URL, serverTime: j?.data?.serverTime ?? null },
      { headers: { "cache-control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { live: false, url: LIVE_STREAM_URL, serverTime: null },
      { headers: { "cache-control": "no-store" } },
    );
  }
}
