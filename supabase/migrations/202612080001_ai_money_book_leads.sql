create table if not exists public.ai_money_book_leads (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  email text not null,
  whatsapp_phone text not null,
  language text not null check (language in ('en','ml')),
  book_delivery_consent boolean not null default false,
  marketing_consent boolean not null default false,
  consented_at timestamptz not null default now(),
  source text not null default 'ai-money-landing-page',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  created_at timestamptz not null default now()
);
create index if not exists ai_money_book_leads_email_idx on public.ai_money_book_leads(email);
create index if not exists ai_money_book_leads_created_idx on public.ai_money_book_leads(created_at desc);
alter table public.ai_money_book_leads enable row level security;
revoke all on public.ai_money_book_leads from anon, authenticated;
grant all on public.ai_money_book_leads to service_role;
