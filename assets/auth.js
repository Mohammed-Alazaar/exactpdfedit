// ExactPDFEdit accounts: Supabase client, header account menu, and the sign-in form.
// Needs vendor/supabase-2.119.2.js loaded first (it defines window.supabase).
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

export const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export { esc };
// Interface text in the page language (assets/i18n.js); the English text is the key.
export const T = (s, v) => (window.EPE_T ? window.EPE_T(s, v) : s.replace(/\{(\w+)\}/g, (m, k) => (v && k in v ? v[k] : m)));

let current = null;
const listeners = new Set();
// Listeners first hear from us once Supabase has restored the saved session, so a signed-in
// person never sees a "signed out" screen (like the sign-in form) for a moment on page load.
let ready = false;
export function onUser(fn) { listeners.add(fn); if (ready) fn(current); return () => listeners.delete(fn); }
export const user = () => current;

if (sb) {
  sb.auth.onAuthStateChange((event, session) => {
    current = session?.user || null;
    ready = true;
    // run outside the auth callback: Supabase calls made inside it can deadlock
    setTimeout(() => { for (const fn of listeners) fn(current, event); }, 0);
  });
}

// Friendlier wording for the errors people actually hit.
export function niceError(e) {
  const m = (e && (e.message || e.error_description || e.msg)) || String(e);
  if (/Invalid login credentials/i.test(m)) return T("That email and password don't match. Check them or reset your password.");
  if (/Email not confirmed/i.test(m)) return T("Please confirm your email first. We sent you a link when you signed up.");
  if (/User already registered/i.test(m)) return T("There is already an account with this email. Sign in instead.");
  if (/Password should be at least/i.test(m)) return T("Use a password of at least 8 characters.");
  if (/rate limit|too many/i.test(m)) return T("Too many attempts. Please wait a minute and try again.");
  if (/limit_reached/i.test(m)) return T("You've reached the limit for your account. Delete some items to add more.");
  if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return T("Can't reach the server. Check your connection and try again.");
  return m;
}

// ---------- header account button ----------
// Put <div data-account></div> in a header; this fills it.
export function mountAccount(root, { next } = {}) {
  if (!root) return;
  const here = next || location.pathname.split("/").pop() + location.search;
  const render = (u) => {
    if (!sb) { root.innerHTML = ""; return; }
    if (!u) {
      root.innerHTML = `<a class="acct-in" href="/account?next=${encodeURIComponent(here)}">${T("Sign in")}</a>`;
      return;
    }
    const name = u.user_metadata?.display_name || u.email || T("Account");
    root.innerHTML = `<div class="acct" data-clarity-mask="True">
      <button class="acct-btn" aria-haspopup="menu" aria-expanded="false" title="${esc(u.email)}"><span class="av">${esc(name.trim()[0] || "?").toUpperCase()}</span><span class="acct-name">${esc(name)}</span></button>
      <div class="acct-menu" role="menu" hidden>
        <div class="acct-who">${esc(u.email)}</div>
        <a role="menuitem" href="/files">${T("My files")}</a>
        <a role="menuitem" href="/files#signatures">${T("My signatures")}</a>
        <a role="menuitem" href="/account">${T("Account settings")}</a>
        <button role="menuitem" data-signout>${T("Sign out")}</button>
      </div></div>`;
    const btn = root.querySelector(".acct-btn"), menu = root.querySelector(".acct-menu");
    const close = () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    btn.onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden)); };
    document.addEventListener("click", (e) => { if (!root.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    root.querySelector("[data-signout]").onclick = async () => { await sb.auth.signOut(); close(); };
  };
  onUser(render);
}

// ---------- sign-in / sign-up / reset form ----------
// Renders into el. onDone(user) runs after a successful sign-in.
export function authForm(el, { onDone, startWith = "signin", signinOnly = false, confirmNext = "/" } = {}) {
  const confirmUrl = () => { const u = new URL("/account", location.origin); u.searchParams.set("next", confirmNext); return u.href; };
  let tab = startWith;
  const draw = (msg = "", kind = "") => {
    const t = {
      signin: { h: T("Sign in"), btn: T("Sign in") },
      signup: { h: T("Create a free account"), btn: T("Create account") },
      reset: { h: T("Reset your password"), btn: T("Send reset link") },
    }[tab];
    el.innerHTML = `
      ${signinOnly ? "" : `<div class="af-tabs" role="tablist">
        <button role="tab" aria-selected="${tab === "signin"}" data-tab="signin">${T("Sign in")}</button>
        <button role="tab" aria-selected="${tab === "signup"}" data-tab="signup">${T("Create account")}</button>
      </div>`}
      <form class="af" novalidate>
        ${tab === "reset" ? `<h2 class="af-h">${t.h}</h2>` : ""}
        ${tab === "signup" ? `<label>${T("Name")} <input name="name" autocomplete="name" maxlength="60" placeholder="${esc(T("What should we call you?"))}"></label>` : ""}
        <label>${T("Email")} <input name="email" type="email" autocomplete="email" required></label>
        ${tab !== "reset" ? `<label>${T("Password")} <input name="password" type="password" autocomplete="${tab === "signup" ? "new-password" : "current-password"}" minlength="8" required></label>` : ""}
        ${tab === "signup" ? `<p class="af-note">${T("At least 8 characters. By creating an account you agree to the <a href=\"/terms\">terms</a> and <a href=\"/privacy\">privacy policy</a>.")}</p>` : ""}
        <div class="af-msg ${kind}" role="status" aria-live="polite">${esc(msg)}</div>
        <button class="btn primary af-go" type="submit">${t.btn}</button>
        ${tab === "signin" ? `<button type="button" class="af-link" data-tab="reset">${T("Forgot your password?")}</button>` : ""}
        ${tab === "reset" ? `<button type="button" class="af-link" data-tab="signin">${T("Back to sign in")}</button>` : ""}
      </form>`;
    el.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { tab = b.dataset.tab; if (signinOnly && tab === "signup") tab = "signin"; draw(); }));
    const f = el.querySelector("form");
    f.onsubmit = async (e) => {
      e.preventDefault();
      const email = f.email.value.trim(), pw = f.password?.value || "";
      const say = (m, k = "err") => { const d = el.querySelector(".af-msg"); d.textContent = m; d.className = "af-msg " + k; };
      if (!/^\S+@\S+\.\S+$/.test(email)) return say(T("Please enter a valid email address."));
      if (tab !== "reset" && pw.length < 8) return say(T("Use a password of at least 8 characters."));
      const go = f.querySelector(".af-go"); go.disabled = true; say(T("One moment…"), "");
      try {
        if (tab === "signin") {
          const { data, error } = await sb.auth.signInWithPassword({ email, password: pw });
          if (error) throw error;
          onDone && onDone(data.user);
          say(T("Signed in."), "ok");
        } else if (tab === "signup") {
          const { data, error } = await sb.auth.signUp({
            email, password: pw,
            options: { data: { display_name: f.name.value.trim() || undefined }, emailRedirectTo: confirmUrl() },
          });
          if (error) throw error;
          if (data.session) { onDone && onDone(data.user); say(T("Account created. You're signed in."), "ok"); }
          else { tab = "signin"; draw(T("Check your inbox: we sent a link to confirm your email. Then sign in here."), "ok"); }
        } else {
          const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: new URL("/account", location.origin).href });
          if (error) throw error;
          say(T("If that email has an account, a reset link is on its way."), "ok");
        }
      } catch (err) { say(niceError(err)); }
      finally { go.disabled = false; }
    };
  };
  if (!sb) { el.innerHTML = `<p class="af-msg err">${T("Accounts can't load here. Please try again on exactpdfedit.com.")}</p>`; return; }
  draw();
}

// ---------- small helpers used by files and editor ----------
export const fmtSize = (n) => (n < 1024 ? n + " B" : n < 1048576 ? (n / 1024).toFixed(0) + " KB" : (n / 1048576).toFixed(1) + " MB");
export const fmtDate = (s) => new Date(s).toLocaleDateString(document.documentElement.lang || undefined, { day: "numeric", month: "short", year: "numeric" });

export async function listSignatures() {
  const { data, error } = await sb.from("signatures").select("id,label,kind,path,created_at").order("created_at", { ascending: false });
  if (error) throw error;
  if (!data.length) return [];
  const { data: urls } = await sb.storage.from("signatures").createSignedUrls(data.map((d) => d.path), 3600);
  return data.map((d, i) => ({ ...d, url: urls?.[i]?.signedUrl || "" }));
}
export async function saveSignature(blob, { label = "Signature", kind = "draw" } = {}) {
  const u = current; if (!u) throw new Error(T("Please sign in first."));
  const id = crypto.randomUUID(), path = `${u.id}/${id}.png`;
  const up = await sb.storage.from("signatures").upload(path, blob, { contentType: "image/png", upsert: false });
  if (up.error) throw up.error;
  const { error } = await sb.from("signatures").insert({ id, label, kind, path });
  if (error) { await sb.storage.from("signatures").remove([path]); throw error; }
  return id;
}
export async function deleteSignature(s) {
  const { error } = await sb.from("signatures").delete().eq("id", s.id);
  if (error) throw error;
  await sb.storage.from("signatures").remove([s.path]);
}
export async function deleteDocument(d) {
  const { error } = await sb.from("documents").delete().eq("id", d.id);
  if (error) throw error;
  await sb.storage.from("documents").remove([d.path]);
}
// Save (or overwrite) a PDF. Returns the row.
export async function saveDocument(bytes, { id, name, pages } = {}) {
  const u = current; if (!u) throw new Error(T("Please sign in first."));
  const blob = new Blob([bytes], { type: "application/pdf" });
  if (id) {
    const { data: row, error: e1 } = await sb.from("documents").select("id,path").eq("id", id).maybeSingle();
    if (e1) throw e1;
    if (row) {
      const up = await sb.storage.from("documents").upload(row.path, blob, { contentType: "application/pdf", upsert: true });
      if (up.error) throw up.error;
      const { data, error } = await sb.from("documents").update({ name, size_bytes: bytes.length, pages, updated_at: new Date().toISOString() }).eq("id", id).select().single();
      if (error) throw error;
      return data;
    }
  }
  const nid = crypto.randomUUID(), path = `${u.id}/${nid}.pdf`;
  const up = await sb.storage.from("documents").upload(path, blob, { contentType: "application/pdf", upsert: false });
  if (up.error) throw up.error;
  const { data, error } = await sb.from("documents").insert({ id: nid, name, path, size_bytes: bytes.length, pages }).select().single();
  if (error) { await sb.storage.from("documents").remove([path]); throw error; }
  return data;
}
export async function loadDocument(id) {
  const { data: row, error } = await sb.from("documents").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!row) throw new Error(T("This file isn't in your account any more."));
  const dl = await sb.storage.from("documents").download(row.path);
  if (dl.error) throw dl.error;
  return { row, bytes: new Uint8Array(await dl.data.arrayBuffer()) };
}
