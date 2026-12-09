-- Desk&Co blog: razdvajanje članaka po stranici (toc | desknco)
-- Pokrenuti u Supabase SQL editoru (projekt vlwjarfujykmkcvfvlep)

-- 1) site stupac (postojeći TOC članci ostaju 'toc')
alter table public.articles
  add column if not exists site text not null default 'toc';

do $$ begin
  alter table public.articles
    add constraint articles_site_check check (site in ('toc', 'desknco'));
exception when duplicate_object then null; end $$;

-- 2) slug unikatan PO STRANICI umjesto globalno
alter table public.articles drop constraint if exists articles_slug_key;
drop index if exists articles_slug_key;
create unique index if not exists articles_slug_site_key
  on public.articles (slug, site);

-- 3) indeks za listanje po stranici
create index if not exists articles_site_status_published_idx
  on public.articles (site, status, published_at desc);
