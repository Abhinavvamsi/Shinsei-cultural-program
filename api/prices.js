const { neon } = require('@neondatabase/serverless');
const admins = new Set(['shinsei.enterprises@gmail.com', 'abhinavvamsi2004@gmail.com']);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'PUT'].includes(req.method)) return res.status(405).end();
  if (!process.env.DATABASE_URL) return res.status(503).json({error:'Database is not configured.'});
  try {
    const sql = neon(process.env.DATABASE_URL);
    if (req.method === 'PUT') {
      const token = (req.headers.authorization || '').replace(/^Bearer /, '');
      const response = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token), {signal:AbortSignal.timeout(10000)});
      const user = await response.json();
      if (!response.ok || !process.env.GOOGLE_CLIENT_ID || user.aud !== process.env.GOOGLE_CLIENT_ID || user.email_verified !== 'true' || !['accounts.google.com','https://accounts.google.com'].includes(user.iss) || !(Number(user.exp)*1000 > Date.now()) || !admins.has(user.email?.toLowerCase())) return res.status(403).json({error:'Sign in with an authorized admin account.'});
      const {days, fee, transport, lodging} = req.body || {};
      if (![8,12].includes(days) || ![fee,transport,lodging].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=10000000)) return res.status(400).json({error:'Enter whole yen amounts between 0 and 10,000,000.'});
      await sql`CREATE TABLE IF NOT EXISTS public.program_prices (days integer PRIMARY KEY CHECK (days IN (8,12)), fee integer NOT NULL CHECK (fee >= 0), transport integer NOT NULL CHECK (transport >= 0), lodging integer NOT NULL CHECK (lodging >= 0), updated_at timestamptz NOT NULL DEFAULT now())`;
      const rows = await sql`INSERT INTO public.program_prices (days,fee,transport,lodging) VALUES (${days},${fee},${transport},${lodging}) ON CONFLICT (days) DO UPDATE SET fee=EXCLUDED.fee,transport=EXCLUDED.transport,lodging=EXCLUDED.lodging,updated_at=now() RETURNING *`;
      return res.status(200).json(rows[0]);
    }
    const exists = await sql`SELECT to_regclass('public.program_prices') AS name`;
    const rows = exists[0].name ? await sql`SELECT days,fee,transport,lodging,updated_at FROM public.program_prices ORDER BY days` : [];
    return res.status(200).json(rows);
  } catch { return res.status(503).json({error:'Prices could not be loaded or saved. Please try again.'}); }
};
