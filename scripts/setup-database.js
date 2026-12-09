const { neon } = require('@neondatabase/serverless');
const fs = require('node:fs');
const path = require('node:path');

async function setup() {
  if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL to your Neon connection string.');
  const sql = neon(process.env.DATABASE_URL);
  const statements = fs.readFileSync(path.join(__dirname, '..', 'batch-availability.sql'), 'utf8')
    .split(';').map(statement => statement.trim()).filter(Boolean);
  await sql.transaction(statements.map(statement => sql.query(statement)));
  console.log('Monthly batch availability table is ready.');
}
setup().catch(() => {
  console.error('Database setup failed. Check DATABASE_URL and database permissions.');
  process.exitCode = 1;
});
