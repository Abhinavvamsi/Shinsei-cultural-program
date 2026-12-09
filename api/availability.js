const { neon } = require('@neondatabase/serverless');
const admins = new Set(['shinsei.enterprises@gmail.com', 'abhinavvamsi2004@gmail.com']);

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { DATABASE_URL, GOOGLE_CLIENT_ID } = process.env;
  if (req.method === 'GET' && req.query.config === '1') {
    return res.status(200).json({ clientId: GOOGLE_CLIENT_ID || '' });
  }
  if (!DATABASE_URL) {
    return res.status(503).json({ error: 'Availability service is not configured.' });
  }
  const month = req.method === 'GET' ? req.query.month : req.body?.month;
  if (!/^20\d{2}-(0[1-9]|1[0-2])$/.test(month || '')) {
    return res.status(400).json({ error: 'Choose a valid month.' });
  }
  if (!['GET', 'PUT'].includes(req.method)) return res.status(405).end();
  try {
    const sql = neon(DATABASE_URL);
    let rows;
    if (req.method === 'PUT') {
      if (!GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Admin sign-in is not configured.' });
      const token = (req.headers.authorization || '').replace(/^Bearer /, '');
      const verification = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token), { signal: AbortSignal.timeout(10000) });
      const identity = await verification.json();
      if (!verification.ok || identity.aud !== GOOGLE_CLIENT_ID || identity.email_verified !== 'true' ||
          !['accounts.google.com', 'https://accounts.google.com'].includes(identity.iss) ||
          Number(identity.exp) * 1000 <= Date.now() || !admins.has(identity.email?.toLowerCase())) {
        return res.status(403).json({ error: 'Sign in with an authorized admin account.' });
      }
      const remaining = req.body.remaining;
      if (!Number.isInteger(remaining) || remaining < 0 || remaining > 100) {
        return res.status(400).json({ error: 'Enter a whole number from 0 to 100.' });
      }
      rows = await sql`
        INSERT INTO public.batch_availability (month, remaining, updated_at)
        VALUES (${month}, ${remaining}, now())
        ON CONFLICT (month) DO UPDATE
        SET remaining = EXCLUDED.remaining, updated_at = now()
        RETURNING month, remaining, updated_at
      `;
    } else {
      rows = await sql`SELECT month, remaining, updated_at FROM public.batch_availability WHERE month = ${month}`;
    }
    return res.status(200).json(rows[0] || { month, remaining: null });
  } catch {
    return res.status(503).json({ error: 'Availability is temporarily unavailable. Please try again.' });
  }
};
