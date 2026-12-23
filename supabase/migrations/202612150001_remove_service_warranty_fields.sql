-- Permanently removes saved warranty limits from service records.
begin;

alter table public.vehicle_services
  drop column if exists "warrantyDate",
  drop column if exists "warrantyMileageKm";

commit;
