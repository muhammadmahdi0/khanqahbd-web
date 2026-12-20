/** Real KhanqahBD API (verified live 2026-12-20). Override with KHANQAH_API_BASE. */
export const apiBase = () =>
  (process.env.KHANQAH_API_BASE || "https://api.khanqahbd.com/v1").replace(/\/$/, "");
export const LIVE_STREAM_URL = "https://api.khanqahbd.com/live";
