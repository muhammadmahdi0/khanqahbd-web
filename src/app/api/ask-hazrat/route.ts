import { NextResponse } from "next/server";
import { apiBase } from "@/lib/config";

export const dynamic = "force-dynamic";

const FIELDS = ["name", "email", "city", "country", "gender", "age", "maritalStatus",
  "currentIslahiTaaluqWith", "islahiKhatNo", "subject", "question"] as const;
const REQUIRED = ["name", "email", "city", "country", "gender", "subject", "question"] as const;

/** Proxy for POST {api}/ask-hazrat. Validates before touching upstream. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object")
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const payload: Record<string, string> = {};
  for (const f of FIELDS)
    payload[f] = typeof body[f] === "string" ? body[f].trim() : body[f] != null ? String(body[f]) : "";
  const missing = REQUIRED.filter((f) => !payload[f]);
  if (missing.length)
    return NextResponse.json({ error: `Missing required fields: ${missing.join(", ")}.` }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  try {
    const r = await fetch(`${apiBase()}/ask-hazrat`, {
      method: "POST", signal: AbortSignal.timeout(15000),
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok)
      return NextResponse.json(
        { error: j?.message || j?.error || "Could not send. Please try again." },
        { status: r.status >= 400 && r.status < 500 ? r.status : 502 },
      );
    return NextResponse.json({ ok: true, message: "Message sent successfully." });
  } catch {
    return NextResponse.json({ error: "Could not reach the server. Please try again." }, { status: 502 });
  }
}
