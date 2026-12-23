begin;

-- Apply after 202612230001. Deploy during a pause in account writes/deletions;
-- requests running the old application code do not register their uploads.
-- Registrations and runner claims deliberately have no automatic expiry.
-- After a process crash, confirm the old process and its external requests have
-- stopped before manually removing its private.account_file_writes row or
-- clearing runner_id/runner_started_at on account_deletion_operations.

alter table public.account_deletion_operations
  add column runner_id uuid,
  add column runner_started_at timestamptz;

create table private.account_file_writes (
  id uuid primary key,
  user_id uuid not null,
  started_at timestamptz not null default now()
);
create index on private.account_file_writes (user_id);
revoke all on private.account_file_writes from public, anon, authenticated;

-- Every admission decision uses the same transaction-scoped account lock.
-- VOLATILE ensures the lookup after waiting sees newly committed deletion state.
create or replace function private.account_deletion_pending()
returns boolean
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('autocrest-account-files:' || auth.uid()::text, 0)
  );
  return exists (
    select 1 from public.account_deletion_operations
    where user_id = (select auth.uid())
  );
end;
$$;

create function public.begin_account_file_write(account_id uuid, write_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('autocrest-account-files:' || account_id::text, 0)
  );
  if exists (
    select 1 from public.account_deletion_operations where user_id = account_id
  ) then
    return false;
  end if;
  insert into private.account_file_writes (id, user_id) values (write_id, account_id);
  return true;
end;
$$;

create function public.finish_account_file_write(account_id uuid, write_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('autocrest-account-files:' || account_id::text, 0)
  );
  delete from private.account_file_writes where id = write_id and user_id = account_id;
end;
$$;

create function public.begin_account_deletion(account_id uuid)
returns public.account_deletion_operations
language plpgsql
security definer
set search_path = ''
as $$
declare operation public.account_deletion_operations;
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('autocrest-account-files:' || account_id::text, 0)
  );
  insert into public.account_deletion_operations (user_id)
  values (account_id) on conflict (user_id) do nothing;
  select * into strict operation from public.account_deletion_operations
    where user_id = account_id;
  return operation;
end;
$$;

create function public.claim_account_deletion(account_id uuid, claim_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('autocrest-account-files:' || account_id::text, 0)
  );
  if exists (
    select 1 from private.account_file_writes where user_id = account_id
  ) then
    return false;
  end if;
  update public.account_deletion_operations
    set runner_id = claim_id, runner_started_at = now()
    where user_id = account_id and runner_id is null and completed_at is null;
  return found;
end;
$$;

-- These RPCs accept account IDs only from verified server-side callers.
revoke all on function public.begin_account_file_write(uuid, uuid) from public, anon, authenticated;
revoke all on function public.finish_account_file_write(uuid, uuid) from public, anon, authenticated;
revoke all on function public.begin_account_deletion(uuid) from public, anon, authenticated;
revoke all on function public.claim_account_deletion(uuid, uuid) from public, anon, authenticated;
grant execute on function public.begin_account_file_write(uuid, uuid) to service_role;
grant execute on function public.finish_account_file_write(uuid, uuid) to service_role;
grant execute on function public.begin_account_deletion(uuid) to service_role;
grant execute on function public.claim_account_deletion(uuid, uuid) to service_role;

-- Gate related row writes as well as storage writes. Ownership/MFA policies remain.
do $$
declare target text;
begin
  foreach target in array array['profiles', 'vehicles', 'vehicle_photos', 'vehicle_services', 'vehicle_expenses']
  loop
    execute pg_catalog.format(
      'create policy "Prevent inserts during account deletion" on public.%I as restrictive for insert to authenticated with check (not (select private.account_deletion_pending()))', target
    );
    execute pg_catalog.format(
      'create policy "Prevent updates during account deletion" on public.%I as restrictive for update to authenticated using (not (select private.account_deletion_pending())) with check (not (select private.account_deletion_pending()))', target
    );
  end loop;
end;
$$;

commit;
