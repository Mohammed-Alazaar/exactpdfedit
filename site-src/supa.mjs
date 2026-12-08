// Minimal read-only Supabase REST helper for the server functions (publishable key only).
import { SUPABASE_URL, SUPABASE_KEY } from "../assets/config.js";
export async function rest(pathAndQuery) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${pathAndQuery}`, { headers: { apikey: SUPABASE_KEY, Accept: "application/json" }, signal: ctl.signal });
    if (!r.ok) throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return r.json();
  } finally { clearTimeout(t); }
}
