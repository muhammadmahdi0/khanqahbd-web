"use client";
import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { CheckCircle2, Mail, Send, X } from "lucide-react";

export function SubscribeForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("err"); setMsg("Please enter a valid email address."); return;
    }
    setState("busy"); setMsg("");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j?.error || "Subscription failed. Please try again.");
      setState("ok"); setMsg("Subscribed successfully. Jazakumullah khairan."); setEmail("");
    } catch (err) {
      setState("err"); setMsg(err instanceof Error ? err.message : "Subscription failed.");
    }
  };
  return <form onSubmit={submit} aria-label="Subscribe for updates">
    <div className="flex gap-2">
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address" aria-label="Email address" required
        className="min-w-0 flex-1 rounded-full border px-4 py-2.5 text-sm outline-none"
        style={compact
          ? { borderColor: "rgba(255,255,255,.3)", background: "rgba(255,255,255,.1)", color: "#fff" }
          : { borderColor: "var(--border)", background: "var(--surface)" }} />
      <button disabled={state === "busy"} className="btn btn-gold flex-none !px-3.5 disabled:opacity-50 sm:!px-4">
        <Mail size={16} /> {state === "busy" ? "…" : "Subscribe"}
      </button>
    </div>
    {msg && <p role={state === "err" ? "alert" : "status"} className="mt-2 flex items-center gap-1.5 text-sm font-semibold"
      style={{ color: state === "err" ? "#dc2626" : compact ? "#e6c67c" : "var(--teal)" }}>
      {state === "ok" && <CheckCircle2 size={15} />}{msg}</p>}
  </form>;
}

const subscribeNoop = () => () => {};
export function PopupModal({ image, link }: { image: string; link?: string }) {
  const [dismissed, setDismissed] = useState(false);
  const unseen = useSyncExternalStore(subscribeNoop,
    () => { try { return localStorage.getItem("popupSeen") !== image; } catch { return true; } },
    () => false);
  const close = () => {
    setDismissed(true);
    try { localStorage.setItem("popupSeen", image); } catch { /* private mode */ }
  };
  if (!unseen || dismissed) return null;
  const img = <Image src={image} alt="KhanqahBD announcement" width={900} height={900}
    sizes="(max-width:640px)92vw,560px" className="max-h-[80vh] w-full rounded-2xl object-contain" />;
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
    role="dialog" aria-modal="true" aria-label="Announcement" onClick={close}>
    <div className="w-full max-w-xl rounded-3xl p-3" style={{ background: "var(--surface)" }}
      onClick={(e) => e.stopPropagation()}>
      <div className="flex justify-end pb-2">
        <button className="icon-btn" onClick={close} aria-label="Close announcement"><X size={17} /></button>
      </div>
      {link ? <a href={link} target="_blank" rel="noreferrer">{img}</a> : img}
    </div>
  </div>;
}

const COUNTRIES = ["Bangladesh", "India", "Pakistan", "Saudi Arabia", "United Arab Emirates",
  "Qatar", "Kuwait", "United Kingdom", "United States", "Canada", "Australia", "Malaysia",
  "Indonesia", "South Africa", "Other"];
const FIELDS: { name: string; label: string; type?: string; required?: boolean;
  options?: string[]; textarea?: boolean; placeholder?: string }[] = [
  { name: "name", label: "Your Name", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "city", label: "City", required: true },
  { name: "country", label: "Country", options: COUNTRIES, required: true },
  { name: "gender", label: "Gender", options: ["Male", "Female"], required: true },
  { name: "age", label: "Age", type: "number" },
  { name: "maritalStatus", label: "Marital Status", options: ["Single", "Married", "Widowed", "Divorced"] },
  { name: "currentIslahiTaaluqWith", label: "Current Islahi Taaluq With",
    placeholder: "Name of your Shaykh / Murshid (if any)" },
  { name: "islahiKhatNo", label: "Islahi Khat No." },
  { name: "subject", label: "Subject", required: true },
  { name: "question", label: "Your Question", textarea: true, required: true,
    placeholder: "Write your question for Hazrat…" },
];

export function AskHazratForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const inputCls = "w-full rounded-2xl border px-4 py-2.5 text-sm outline-none";
  const inputStyle = { borderColor: "var(--border)", background: "var(--surface)" };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    for (const f of FIELDS) payload[f.name] = String(fd.get(f.name) ?? "").trim();
    const missing = FIELDS.filter((f) => f.required && !payload[f.name]);
    if (missing.length) {
      setState("err"); setMsg(`Please fill: ${missing.map((f) => f.label).join(", ")}.`); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setState("err"); setMsg("Please enter a valid email address."); return;
    }
    setState("busy"); setMsg("");
    try {
      const r = await fetch("/api/ask-hazrat", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j?.error || "Could not send. Please try again.");
      setState("ok"); setMsg("Message sent successfully.");
      e.currentTarget.reset();
    } catch (err) {
      setState("err"); setMsg(err instanceof Error ? err.message : "Could not send.");
    }
  };
  return <form onSubmit={submit} className="card grid gap-4 p-5 md:grid-cols-2 md:p-8" aria-label="Ask Hazrat">
    {FIELDS.map((f) => <label key={f.name} className={f.textarea || f.name === "subject" ? "md:col-span-2" : ""}>
      <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest" style={{ color: "var(--muted)" }}>
        {f.label}{f.required && <span style={{ color: "#dc2626" }}> *</span>}
      </span>
      {f.options ? <select name={f.name} required={f.required} className={inputCls} style={inputStyle}
          defaultValue={f.name === "country" ? "Bangladesh" : ""}>
          <option value="" disabled>Select {f.label}</option>
          {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      : f.textarea ? <textarea name={f.name} required={f.required} rows={6} placeholder={f.placeholder}
          className={inputCls} style={inputStyle} />
      : <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder}
          min={f.type === "number" ? 1 : undefined} max={f.type === "number" ? 120 : undefined}
          className={inputCls} style={inputStyle} />}
    </label>)}
    <div className="md:col-span-2">
      <button disabled={state === "busy"} className="btn btn-gold w-full justify-center disabled:opacity-50">
        <Send size={16} /> {state === "busy" ? "Sending…" : "Send Question"}
      </button>
      {msg && <p role={state === "err" ? "alert" : "status"}
        className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold"
        style={{ color: state === "err" ? "#dc2626" : "var(--teal)" }}>
        {state === "ok" && <CheckCircle2 size={16} />}{msg}</p>}
    </div>
  </form>;
}
