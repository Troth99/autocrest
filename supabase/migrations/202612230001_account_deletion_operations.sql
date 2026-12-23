begin;

create schema if not exists private;
grant usage on schema private to authenticated;

-- No auth.users foreign key: pending work must survive Auth deletion.
create table public.account_deletion_operations (
  user_id uuid primary key,
  avatars_removed boolean not null default false,
  vehicle_photos_removed boolean not null default false,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

alter table public.account_deletion_operations enable row level security;
revoke all on public.account_deletion_operations from public, anon, authenticated;
grant select, insert, update on public.account_deletion_operations to service_role;

create function private.account_deletion_pending()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.account_deletion_operations
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.account_deletion_pending() from public, anon;
grant execute on function private.account_deletion_pending() to authenticated;

-- Preserve ownership policies while preventing new files during cleanup.
create policy "Prevent uploads during account deletion"
  on storage.objects as restrictive for insert to authenticated
  with check (
    bucket_id not in ('avatars', 'vehicle-photos')
    or not (select private.account_deletion_pending())
  );

create policy "Prevent file updates during account deletion"
  on storage.objects as restrictive for update to authenticated
  using (
    bucket_id not in ('avatars', 'vehicle-photos')
    or not (select private.account_deletion_pending())
  )
  with check (
    bucket_id not in ('avatars', 'vehicle-photos')
    or not (select private.account_deletion_pending())
  );

commit;
