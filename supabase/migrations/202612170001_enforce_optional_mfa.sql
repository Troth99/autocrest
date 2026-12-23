-- Apply once through the migration runner or pgAdmin connected as postgres.
-- Adds MFA enforcement to the existing ownership policies without replacing them.
begin;

create schema if not exists private;

-- Read only the caller's enrollment state, without granting clients access to
-- auth.mfa_factors or exposing a function accepting arbitrary user IDs.
create function private.has_required_mfa()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    (select auth.uid()) is not null
    and (
      coalesce((select auth.jwt() ->> 'aal'), '') = 'aal2'
      or not exists (
        select 1
        from auth.mfa_factors as factor
        where factor.user_id = (select auth.uid())
          and factor.status = 'verified'
      )
    );
$$;

revoke all on function private.has_required_mfa() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.has_required_mfa() to authenticated;

-- RESTRICTIVE means MFA AND the existing ownership policies must pass.
-- Explicit WITH CHECK covers inserts and updated rows as well as reads/deletes.
create policy "Require enrolled MFA verification"
  on public.profiles
  as restrictive
  for all
  to authenticated
  using ((select private.has_required_mfa()))
  with check ((select private.has_required_mfa()));

create policy "Require enrolled MFA verification"
  on public.vehicles
  as restrictive
  for all
  to authenticated
  using ((select private.has_required_mfa()))
  with check ((select private.has_required_mfa()));

create policy "Require enrolled MFA verification"
  on public.vehicle_expenses
  as restrictive
  for all
  to authenticated
  using ((select private.has_required_mfa()))
  with check ((select private.has_required_mfa()));

create policy "Require enrolled MFA verification"
  on public.vehicle_services
  as restrictive
  for all
  to authenticated
  using ((select private.has_required_mfa()))
  with check ((select private.has_required_mfa()));

create policy "Require enrolled MFA verification"
  on public.vehicle_photos
  as restrictive
  for all
  to authenticated
  using ((select private.has_required_mfa()))
  with check ((select private.has_required_mfa()));

-- Scope file enforcement to AutoCrest's current private-data buckets.
-- Other buckets retain their existing policy behavior.
create policy "Require enrolled MFA for vehicle and avatar files"
  on storage.objects
  as restrictive
  for all
  to authenticated
  using (
    bucket_id not in ('vehicle-photos', 'avatars')
    or (select private.has_required_mfa())
  )
  with check (
    bucket_id not in ('vehicle-photos', 'avatars')
    or (select private.has_required_mfa())
  );

commit;
