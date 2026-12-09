-- Desk&Co: Database Webhook za on-demand revalidaciju bloga
-- Pokreni u Supabase SQL editoru (isti projekt kao articles tablica).
-- Ekvivalent onome što Dashboard → Integrations → Database Webhooks kreira.

create extension if not exists pg_net;

drop trigger if exists "desknco-blog-revalidate" on public.articles;

create trigger "desknco-blog-revalidate"
after insert or update or delete on public.articles
for each row
execute function supabase_functions.http_request(
  'https://www.desknco.com/api/revalidate',
  'POST',
  -- <REVALIDATE_SECRET> zamijeni vrijednošću iz .env.local (REVALIDATE_SECRET)
  '{"Content-Type":"application/json","x-revalidate-secret":"<REVALIDATE_SECRET>"}',
  '{}',
  '5000'
);
