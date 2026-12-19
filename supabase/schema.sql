-- The Living Word: accounts, private study data, roles. For a Supabase project.
-- Private study data and editorial content live in separate tables with separate rules.
-- No rule anywhere lets an editor, administrator or owner read a reader's study.

create type public.app_role as enum ('reader','editor','admin','owner');

-- One row per saved item, so two devices can change different items without overwriting each other.
create table public.study_items (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('marks','notes','hl','cols','paths','hist','prayer','lib','chains','folders','qs','gath','sav','disc','prog','at','chap','set')),
  item_id text not null check (length(item_id) between 1 and 300),
  data jsonb check (pg_column_size(data) <= 262144),
  deleted boolean not null default false,
  edited_at bigint not null,
  synced_at timestamptz not null default now(),
  primary key (user_id, kind, item_id),
  -- Entries marked "this device only" are refused even if a faulty page tries to send one.
  constraint no_device_only check (coalesce(data->>'local','') <> 'true')
);
create index study_items_sync on public.study_items (user_id, synced_at);
alter table public.study_items enable row level security;
alter table public.study_items force row level security;
create policy own_read on public.study_items for select to authenticated using (user_id = (select auth.uid()));
create policy own_add on public.study_items for insert to authenticated with check (user_id = (select auth.uid()));
create policy own_edit on public.study_items for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy own_delete on public.study_items for delete to authenticated using (user_id = (select auth.uid()));

-- An older copy from another device never replaces a newer one.
create function public.keep_newest() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.edited_at < old.edited_at then return null; end if;
  new.synced_at := clock_timestamp();
  return new;
end $$;
create trigger keep_newest before insert or update on public.study_items for each row execute function public.keep_newest();

-- Roles. Readers have no row. Nobody can write here from the app except an owner with a second sign-in step.
create table public.staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null,
  given_by uuid references auth.users(id) on delete set null,
  given_at timestamptz not null default now()
);
alter table public.staff enable row level security;

-- The caller's working role. Staff powers count only when the session passed multifactor sign-in (aal2).
create function public.my_role() returns public.app_role language sql stable security definer set search_path = '' as $$
  select case when coalesce(auth.jwt()->>'aal','') = 'aal2' then (select s.role from public.staff s where s.user_id = auth.uid()) end
$$;
create function public.at_least(r public.app_role) returns boolean language sql stable set search_path = '' as $$
  select coalesce(public.my_role() >= r, false)
$$;
create policy staff_see_self on public.staff for select to authenticated using (user_id = (select auth.uid()) or public.at_least('owner'));
create policy owner_adds on public.staff for insert to authenticated with check (public.at_least('owner') and user_id <> (select auth.uid()));
create policy owner_edits on public.staff for update to authenticated using (public.at_least('owner') and user_id <> (select auth.uid())) with check (public.at_least('owner') and user_id <> (select auth.uid()));
create policy owner_removes on public.staff for delete to authenticated using (public.at_least('owner') and user_id <> (select auth.uid()));

-- Official content, kept as small documents in named groups. The group decides who may read and write.
--   library, published        anyone may read what is out; administrators write
--   libdrafts, librev, drafts, revisions (and groups under them)   staff only
--   libcount                  download totals: staff read, counted only through count_download()
create table public.docs (
  coll text not null check (coll ~ '^(library|published|libdrafts|drafts|librev|revisions|libcount)(/[A-Za-z0-9_.-]{1,80}){0,4}$'),
  id text not null check (id ~ '^[A-Za-z0-9_.:-]{1,200}$'),
  data jsonb not null check (pg_column_size(data) <= 524288),
  updated_by uuid default auth.uid() references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (coll, id)
);
alter table public.docs enable row level security;
-- Out, not archived, and not waiting for a later publishing date.
create function public.is_out(d jsonb) returns boolean language plpgsql stable set search_path = '' as $$
begin
  if coalesce(d->>'status','') in ('archived','draft') then return false; end if;
  if d->>'kind' = 'resource' then
    return coalesce(((d->>'body')::jsonb->>'publishAt')::numeric, 0) <= extract(epoch from now()) * 1000;
  end if;
  return true;
exception when others then return false;
end $$;
create policy read_out on public.docs for select to anon, authenticated using (coll in ('library','published') and public.is_out(data));
create policy staff_read on public.docs for select to authenticated using ((select public.at_least('editor')));
create policy staff_add on public.docs for insert to authenticated with check (coll <> 'libcount' and ((select public.at_least('admin')) or ((select public.at_least('editor')) and coll not in ('library','published'))));
create policy staff_edit on public.docs for update to authenticated
  using (coll <> 'libcount' and ((select public.at_least('admin')) or ((select public.at_least('editor')) and coll not in ('library','published'))))
  with check (coll <> 'libcount' and ((select public.at_least('admin')) or ((select public.at_least('editor')) and coll not in ('library','published'))));
create policy staff_remove on public.docs for delete to authenticated using (coll <> 'libcount' and ((select public.at_least('admin')) or ((select public.at_least('editor')) and coll not in ('library','published'))));

-- Adds one to a resource's download total. No reader, device or address is recorded.
create function public.count_download(resource text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.docs where coll = 'library' and id = resource and public.is_out(data)) then return; end if;
  insert into public.docs (coll, id, data, updated_by) values ('libcount', resource, '{"n":1}', null)
  on conflict (coll, id) do update set data = jsonb_build_object('n', coalesce((public.docs.data->>'n')::bigint, 0) + 1), updated_at = now();
end $$;

-- "Delete my account": removes the caller only. Their study items go with it.
create function public.delete_my_account() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on public.study_items, public.staff, public.docs from anon, authenticated;
grant select, insert, update, delete on public.study_items, public.staff to authenticated;
grant select (coll, id, data, updated_at) on public.docs to anon, authenticated;
grant insert, update, delete on public.docs to authenticated;
revoke execute on function public.delete_my_account(), public.keep_newest() from public, anon, authenticated;
revoke execute on function public.count_download(text), public.is_out(jsonb) from public;
grant execute on function public.count_download(text), public.is_out(jsonb) to anon, authenticated;
revoke execute on function public.my_role() from public, anon;
revoke execute on function public.at_least(public.app_role) from public, anon;
grant execute on function public.delete_my_account(), public.my_role(), public.at_least(public.app_role) to authenticated;

-- Files for the library. Anyone with a file's address may open it; only staff may add or remove, and nobody else can list them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('files','files',true,52428800,
  array['application/pdf','image/png','image/jpeg','image/webp','text/plain','text/markdown','text/csv','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/epub+zip','application/zip']);
create policy files_staff_list on storage.objects for select to authenticated using (bucket_id = 'files' and (select public.at_least('editor')));
create policy files_staff_add on storage.objects for insert to authenticated with check (bucket_id = 'files' and (select public.at_least('editor')));
create policy files_staff_remove on storage.objects for delete to authenticated using (bucket_id = 'files' and (select public.at_least('admin')));

-- First owner: run once in the Supabase SQL editor, after that person has signed in and set up multifactor sign-in:
--   insert into public.staff (user_id, role) select id, 'owner' from auth.users where email = 'the owner''s address';
