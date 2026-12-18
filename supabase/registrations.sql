-- The Safya Academy: registrations table.
-- Run once in Supabase → SQL Editor → New query → Run.
--
-- Only the website's server (using the service_role key, kept in Vercel's
-- environment variables) can write here. Row Level Security is ON with no
-- policies, so the public anon key can neither read nor write this table:
-- parents' data stays private, and you read it in Supabase → Table Editor.

create table if not exists public.registrations (
  id            uuid primary key default gen_random_uuid(),
  reference     text not null unique,
  created_at    timestamptz not null default now(),
  status        text not null default 'pending'
                check (status in ('pending', 'confirmed', 'rejected')),

  course_id     text not null,
  course_name   text not null,
  batch_id      text not null,
  batch_label   text not null,
  plan_id       text not null check (plan_id in ('monthly', 'onetime')),
  fee_pkr       integer not null check (fee_pkr > 0),
  pricing_tier  text not null,

  student_name  text not null check (char_length(student_name) between 2 and 60),
  student_age   smallint not null check (student_age between 3 and 99),
  parent_name   text check (parent_name is null or char_length(parent_name) between 2 and 60),
  whatsapp      text not null check (char_length(whatsapp) between 10 and 20),
  email         text not null check (char_length(email) <= 254),
  receipt_url   text not null check (receipt_url like 'https://res.cloudinary.com/%'),

  notes         text
);

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);
create index if not exists registrations_status_idx on public.registrations (status);

alter table public.registrations enable row level security;
-- No policies on purpose: anon / authenticated roles get no access.
revoke all on public.registrations from anon, authenticated;
-- New projects do not grant table access automatically: the website's
-- server key (service_role) needs it explicitly.
grant select, insert, update, delete on public.registrations to service_role;
