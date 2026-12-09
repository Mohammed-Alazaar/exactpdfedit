-- ExactPDFEdit: database setup for accounts, saved signatures and saved PDFs.
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- Safe to run more than once.

-- 1. Profiles: one row per user, created automatically at sign-up.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Saved signatures (the PNG itself lives in the "signatures" storage bucket).
create table if not exists public.signatures (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  label text not null default 'Signature' check (char_length(label) <= 80),
  kind text not null default 'draw' check (kind in ('draw', 'type', 'upload')),
  path text not null,
  created_at timestamptz not null default now()
);
create index if not exists signatures_user_idx on public.signatures (user_id, created_at desc);
alter table public.signatures enable row level security;

-- 3. Saved PDFs (the file itself lives in the "documents" storage bucket).
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  path text not null,
  size_bytes bigint not null default 0 check (size_bytes >= 0),
  pages int,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists documents_user_idx on public.documents (user_id, updated_at desc);
alter table public.documents enable row level security;

-- Each user can only see and change their own rows.
do $$
declare t text;
begin
  foreach t in array array['signatures', 'documents'] loop
    execute format('drop policy if exists "%1$s: read own" on public.%1$I', t);
    execute format('create policy "%1$s: read own" on public.%1$I for select to authenticated using (user_id = (select auth.uid()))', t);
    execute format('drop policy if exists "%1$s: add own" on public.%1$I', t);
    execute format('create policy "%1$s: add own" on public.%1$I for insert to authenticated with check (user_id = (select auth.uid()))', t);
    execute format('drop policy if exists "%1$s: change own" on public.%1$I', t);
    execute format('create policy "%1$s: change own" on public.%1$I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('drop policy if exists "%1$s: delete own" on public.%1$I', t);
    execute format('create policy "%1$s: delete own" on public.%1$I for delete to authenticated using (user_id = (select auth.uid()))', t);
  end loop;
end $$;

-- Free-plan guard rails: at most 20 signatures and 100 saved PDFs per user.
create or replace function public.enforce_user_limits()
returns trigger language plpgsql security definer set search_path = '' as $$
declare n int; lim int;
begin
  if tg_table_name = 'signatures' then
    select count(*) into n from public.signatures where user_id = new.user_id; lim := 20;
  else
    select count(*) into n from public.documents where user_id = new.user_id; lim := 100;
  end if;
  if n >= lim then
    raise exception 'limit_reached: you can keep up to % items here', lim using errcode = 'P0001';
  end if;
  return new;
end $$;
drop trigger if exists signatures_limit on public.signatures;
create trigger signatures_limit before insert on public.signatures
  for each row execute function public.enforce_user_limits();
drop trigger if exists documents_limit on public.documents;
create trigger documents_limit before insert on public.documents
  for each row execute function public.enforce_user_limits();

-- Table permissions for the website's signed-in users (newer Supabase projects don't grant these automatically).
-- Row-level security above still limits every user to their own rows.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.signatures, public.documents to authenticated;
grant select on public.profiles to authenticated;
revoke update on public.profiles from authenticated;
grant update (display_name) on public.profiles to authenticated;

-- 4. Storage buckets (private). Files are stored as <user id>/<file id>.<ext>
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('signatures', 'signatures', false, 1048576, array['image/png']),
  ('documents', 'documents', false, 52428800, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "epe: read own files" on storage.objects;
create policy "epe: read own files" on storage.objects for select to authenticated
  using (bucket_id in ('signatures', 'documents') and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "epe: add own files" on storage.objects;
create policy "epe: add own files" on storage.objects for insert to authenticated
  with check (bucket_id in ('signatures', 'documents') and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "epe: change own files" on storage.objects;
create policy "epe: change own files" on storage.objects for update to authenticated
  using (bucket_id in ('signatures', 'documents') and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id in ('signatures', 'documents') and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "epe: delete own files" on storage.objects;
create policy "epe: delete own files" on storage.objects for delete to authenticated
  using (bucket_id in ('signatures', 'documents') and (storage.foldername(name))[1] = (select auth.uid())::text);

-- 5. Let a signed-in user delete their own account.
-- The website removes the user's stored files first, then calls this.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ============================================================
-- 6. Admin role. Make yourself admin once, after signing up on the site:
--    update public.profiles set role = 'admin'
--    where id = (select id from auth.users where email = 'you@example.com');
alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('user', 'admin'));

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- 7. Blog posts. Translations of one post share the same slug in each language.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  lang text not null default 'en' check (lang in ('en', 'ar', 'tr', 'de', 'es', 'fr')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title text not null check (char_length(title) between 1 and 200),
  description text not null default '' check (char_length(description) <= 300),
  cover_url text,
  body_md text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  author_id uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lang, slug)
);
-- Allowed languages (re-applied so older databases pick up new languages).
alter table public.posts drop constraint if exists posts_lang_check;
alter table public.posts add constraint posts_lang_check check (lang in ('en', 'ar', 'tr', 'de', 'es', 'fr'));
create index if not exists posts_list_idx on public.posts (lang, status, published_at desc);
alter table public.posts enable row level security;

drop policy if exists "posts: read published" on public.posts;
create policy "posts: read published" on public.posts for select to anon, authenticated
  using (status = 'published' and published_at <= now());
drop policy if exists "posts: admins read all" on public.posts;
create policy "posts: admins read all" on public.posts for select to authenticated using ((select public.is_admin()));
drop policy if exists "posts: admins add" on public.posts;
create policy "posts: admins add" on public.posts for insert to authenticated with check ((select public.is_admin()));
drop policy if exists "posts: admins change" on public.posts;
create policy "posts: admins change" on public.posts for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "posts: admins delete" on public.posts;
create policy "posts: admins delete" on public.posts for delete to authenticated using ((select public.is_admin()));

grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

-- Public bucket for blog images; only admins can upload or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blog', 'blog', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "epe: admins add blog images" on storage.objects;
create policy "epe: admins add blog images" on storage.objects for insert to authenticated
  with check (bucket_id = 'blog' and (select public.is_admin()));
drop policy if exists "epe: admins change blog images" on storage.objects;
create policy "epe: admins change blog images" on storage.objects for update to authenticated
  using (bucket_id = 'blog' and (select public.is_admin()));
drop policy if exists "epe: admins delete blog images" on storage.objects;
create policy "epe: admins delete blog images" on storage.objects for delete to authenticated
  using (bucket_id = 'blog' and (select public.is_admin()));

-- 8. Admin dashboard data (only answers for admins).
create or replace function public.admin_list_users()
returns table (id uuid, email text, display_name text, role text, created_at timestamptz, last_sign_in_at timestamptz, documents bigint, signatures bigint)
language plpgsql stable security definer set search_path = '' as $$
#variable_conflict use_column
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
    select u.id, u.email::text, p.display_name, coalesce(p.role, 'user'), u.created_at, u.last_sign_in_at,
      (select count(*) from public.documents d where d.user_id = u.id),
      (select count(*) from public.signatures s where s.user_id = u.id)
    from auth.users u left join public.profiles p on p.id = u.id
    order by u.created_at desc;
end $$;
revoke all on function public.admin_list_users() from public, anon;
grant execute on function public.admin_list_users() to authenticated;

create or replace function public.admin_stats()
returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return json_build_object(
    'users', (select count(*) from auth.users),
    'users_7d', (select count(*) from auth.users where created_at > now() - interval '7 days'),
    'documents', (select count(*) from public.documents),
    'signatures', (select count(*) from public.signatures),
    'storage_bytes', (select coalesce(sum(size_bytes), 0) from public.documents),
    'posts_published', (select count(*) from public.posts where status = 'published'),
    'posts_draft', (select count(*) from public.posts where status = 'draft')
  );
end $$;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
