create table if not exists public.batch_availability (
  month text primary key check (month ~ '^20[0-9]{2}-(0[1-9]|1[0-2])$'),
  remaining integer not null check (remaining between 0 and 100),
  updated_at timestamptz not null default now()
);
revoke all on public.batch_availability from public;
