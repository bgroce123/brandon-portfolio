-- Run this in the Supabase dashboard: SQL Editor -> New query -> paste -> Run

create table if not exists contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null,
  message text,
  created_at timestamptz not null default now()
);

-- Row Level Security: locked down by default. The API route uses the
-- service_role key (server-only), which bypasses RLS, so no public
-- policies are needed for inserts from the site.
alter table contact_submissions enable row level security;
