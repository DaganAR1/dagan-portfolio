// Keeps the TX65 store's Supabase project awake.
//
// Supabase pauses free-tier projects after 7 days without activity. Vercel Cron (see vercel.json)
// calls this endpoint once a day, and it runs one tiny read-only query against the database, so the
// project always counts as active. It never writes anything: no rows, no storage, nothing to clean up.
//
// The key below is the project's public "anon" key, the same one the store already sends to every
// visitor's browser. It can only read what row-level security allows. Never put a service_role key
// in this file. Both values can be overridden with SUPABASE_URL / SUPABASE_ANON_KEY in Vercel.

const SUPABASE_URL = (process.env.SUPABASE_URL || 'https://fdbdgsnyknpcqmwofpfp.supabase.co').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkYmRnc255a25wY3Ftd29mcGZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzOTkxOTYsImV4cCI6MjA4OTk3NTE5Nn0.7N9WSAVoeP-Lq5Aqo6of3HIQtmspXmdJH86WRxhcTEY';

// One row, one column, from a table the storefront already reads publicly.
const DB_QUERY = '/rest/v1/site_content?select=id&limit=1';

async function check(name, path, timeoutMs) {
  const started = Date.now();
  try {
    const r = await fetch(SUPABASE_URL + path, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { name, ok: r.ok, status: r.status, ms: Date.now() - started };
  } catch (err) {
    return { name, ok: false, status: 0, ms: Date.now() - started, error: String((err && err.message) || err) };
  }
}

export default async function handler(req, res) {
  // Optional: if a CRON_SECRET is set in Vercel, only Vercel's own cron call (which sends it) gets through.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    res.status(401).json({ ok: false, error: 'unauthorized' });
    return;
  }

  const checks = [await check('database', DB_QUERY, 5000)];
  // If that table is ever renamed or locked down, still register a request with the project.
  if (!checks[0].ok) checks.push(await check('auth', '/auth/v1/health', 3000));

  const ok = checks[0].ok;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.status(ok ? 200 : 502).json({ ok, pinged_at: new Date().toISOString(), checks });
}
