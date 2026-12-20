import { NextResponse } from "next/server";
import { apiBase } from "@/lib/config";

export const dynamic = "force-dynamic";

/** Proxy for POST {api}/subscribe {email}. Validates before touching upstream. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  try {
    const r = await fetch(`${apiBase()}/subscribe`, {
      method: "POST", signal: AbortSignal.timeout(10000),
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({ email }),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok)
      return NextResponse.json(
        { error: j?.message || j?.error || "Subscription failed. Please try again." },
        { status: r.status >= 400 && r.status < 500 ? r.status : 502 },
      );
    return NextResponse.json({ ok: true, message: j?.message ?? "Subscribed successfully." });
  } catch {
    return NextResponse.json({ error: "Could not reach the server. Please try again." }, { status: 502 });
  }
}
