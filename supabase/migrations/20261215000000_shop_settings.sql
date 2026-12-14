create table if not exists public.shop_settings (
	id integer primary key default 1 check (id = 1),
	status text not null default 'offline' check (status in ('online', 'building', 'offline')),
	status_note text not null default 'Currently Offline' check (char_length(btrim(status_note)) between 1 and 120),
	updated_at timestamptz not null default now()
);

insert into public.shop_settings (id, status, status_note)
values (1, 'offline', 'Currently Offline')
on conflict (id) do nothing;

drop trigger if exists shop_settings_set_updated_at on public.shop_settings;
create trigger shop_settings_set_updated_at
	before update on public.shop_settings
	for each row execute function public.set_updated_at();

alter table public.shop_settings enable row level security;

revoke all on table public.shop_settings from public, anon, authenticated;
grant select on public.shop_settings to anon, authenticated;
grant insert, update on public.shop_settings to authenticated;
grant all on public.shop_settings to service_role;

drop policy if exists fbh_shop_settings_public_read on public.shop_settings;
create policy fbh_shop_settings_public_read on public.shop_settings
	for select to anon, authenticated
	using (true);

drop policy if exists fbh_shop_settings_admin_insert on public.shop_settings;
create policy fbh_shop_settings_admin_insert on public.shop_settings
	for insert to authenticated
	with check (id = 1 and (select public.is_fbh_admin()));

drop policy if exists fbh_shop_settings_admin_update on public.shop_settings;
create policy fbh_shop_settings_admin_update on public.shop_settings
	for update to authenticated
	using (id = 1 and (select public.is_fbh_admin()))
	with check (id = 1 and (select public.is_fbh_admin()));
