create table if not exists public.admin_users (
	user_id uuid primary key references auth.users (id) on delete cascade,
	created_at timestamptz not null default now()
);

create table if not exists public.houses (
	id uuid primary key default gen_random_uuid(),
	name text not null check (char_length(name) between 2 and 100),
	description text not null check (char_length(description) between 10 and 5000),
	price numeric(12, 2) not null default 0 check (price >= 0),
	price_currency text not null default 'Bucks' check (char_length(price_currency) between 1 and 20),
	category text not null check (char_length(category) between 1 and 60),
	available boolean not null default true,
	status text not null default 'draft' check (status in ('draft', 'published')),
	created_at timestamptz not null default now(),
	updated_at timestamptz not null default now()
);

create table if not exists public.house_images (
	id uuid primary key default gen_random_uuid(),
	house_id uuid not null references public.houses (id) on delete cascade,
	storage_path text not null unique,
	alt_text text not null default '',
	display_order integer not null default 0 check (display_order >= 0),
	created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
	id uuid primary key default gen_random_uuid(),
	roblox_username text not null check (char_length(roblox_username) between 3 and 20),
	display_name text not null check (char_length(display_name) between 1 and 60),
	email text check (email is null or char_length(email) <= 254),
	subject text not null check (char_length(subject) between 3 and 120),
	message text not null check (char_length(message) between 10 and 3000),
	created_at timestamptz not null default now(),
	read_at timestamptz
);

create table if not exists public.submission_rate_limits (
	id uuid primary key default gen_random_uuid(),
	ip_hash text not null,
	action text not null check (action = 'message'),
	created_at timestamptz not null default now()
);

create index if not exists houses_public_listing_idx
	on public.houses (status, available, created_at desc);
create index if not exists house_images_house_order_idx
	on public.house_images (house_id, display_order);
create index if not exists submission_rate_limits_lookup_idx
	on public.submission_rate_limits (ip_hash, action, created_at desc);
create index if not exists submission_rate_limits_created_idx
	on public.submission_rate_limits (created_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
	new.updated_at = now();
	return new;
end;
$$;

drop trigger if exists houses_set_updated_at on public.houses;
create trigger houses_set_updated_at
	before update on public.houses
	for each row execute function public.set_updated_at();

create or replace function public.is_fbh_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
	select exists (
		select 1
		from public.admin_users
		where user_id = (select auth.uid())
	);
$$;

revoke all on function public.is_fbh_admin() from public;
grant execute on function public.is_fbh_admin() to anon, authenticated;

create or replace function public.consume_public_rate_limit(
	p_ip_hash text,
	p_action text,
	p_limit integer,
	p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
	request_count integer;
begin
	if p_ip_hash is null or char_length(p_ip_hash) <> 64
		or p_action <> 'message'
		or p_limit < 1 or p_window_seconds < 1 then
		raise exception 'Invalid rate limit parameters';
	end if;

	perform pg_advisory_xact_lock(hashtextextended(p_ip_hash || ':' || p_action, 0));
	delete from public.submission_rate_limits
	where created_at < now() - make_interval(secs => p_window_seconds);

	select count(*) into request_count
	from public.submission_rate_limits
	where ip_hash = p_ip_hash
		and action = p_action
		and created_at >= now() - make_interval(secs => p_window_seconds);

	if request_count >= p_limit then
		return false;
	end if;

	insert into public.submission_rate_limits (ip_hash, action)
	values (p_ip_hash, p_action);
	return true;
end;
$$;

revoke all on function public.consume_public_rate_limit(text, text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_public_rate_limit(text, text, integer, integer) to service_role;

alter table public.admin_users enable row level security;
alter table public.houses enable row level security;
alter table public.house_images enable row level security;
alter table public.contact_messages enable row level security;
alter table public.submission_rate_limits enable row level security;

grant select on public.admin_users to authenticated;
grant select on public.houses, public.house_images to anon, authenticated;
grant insert, update, delete on public.houses, public.house_images to authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant all on public.admin_users, public.houses, public.house_images, public.contact_messages,
	public.submission_rate_limits to service_role;

drop policy if exists fbh_admin_users_read_self on public.admin_users;
create policy fbh_admin_users_read_self on public.admin_users
	for select to authenticated
	using (user_id = (select auth.uid()));

drop policy if exists fbh_houses_read_published on public.houses;
create policy fbh_houses_read_published on public.houses
	for select to anon, authenticated
	using (status = 'published');

drop policy if exists fbh_houses_admin_all on public.houses;
create policy fbh_houses_admin_all on public.houses
	for all to authenticated
	using ((select public.is_fbh_admin()))
	with check ((select public.is_fbh_admin()));

drop policy if exists fbh_house_images_read_published on public.house_images;
create policy fbh_house_images_read_published on public.house_images
	for select to anon, authenticated
	using (
		exists (
			select 1
			from public.houses
			where houses.id = house_images.house_id
				and houses.status = 'published'
		)
	);

drop policy if exists fbh_house_images_admin_all on public.house_images;
create policy fbh_house_images_admin_all on public.house_images
	for all to authenticated
	using ((select public.is_fbh_admin()))
	with check ((select public.is_fbh_admin()));

drop policy if exists fbh_contact_messages_admin_all on public.contact_messages;
create policy fbh_contact_messages_admin_all on public.contact_messages
	for all to authenticated
	using ((select public.is_fbh_admin()))
	with check ((select public.is_fbh_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
	'flaur-house-images',
	'flaur-house-images',
	false,
	10485760,
	array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = false,
	file_size_limit = excluded.file_size_limit,
	allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists fbh_house_images_storage_public_read on storage.objects;
create policy fbh_house_images_storage_public_read on storage.objects
	for select to anon, authenticated
	using (
		bucket_id = 'flaur-house-images'
		and (
			(select public.is_fbh_admin())
			or exists (
				select 1
				from public.house_images
				join public.houses on houses.id = house_images.house_id
				where house_images.storage_path = storage.objects.name
					and houses.status = 'published'
			)
		)
	);

drop policy if exists fbh_house_images_storage_admin_insert on storage.objects;
create policy fbh_house_images_storage_admin_insert on storage.objects
	for insert to authenticated
	with check (bucket_id = 'flaur-house-images' and (select public.is_fbh_admin()));

drop policy if exists fbh_house_images_storage_admin_update on storage.objects;
create policy fbh_house_images_storage_admin_update on storage.objects
	for update to authenticated
	using (bucket_id = 'flaur-house-images' and (select public.is_fbh_admin()))
	with check (bucket_id = 'flaur-house-images' and (select public.is_fbh_admin()));

drop policy if exists fbh_house_images_storage_admin_delete on storage.objects;
create policy fbh_house_images_storage_admin_delete on storage.objects
	for delete to authenticated
	using (bucket_id = 'flaur-house-images' and (select public.is_fbh_admin()));

-- After creating the owner's Auth user in Supabase Dashboard, authorize it:
-- insert into public.admin_users (user_id) values ('<AUTH_USER_UUID>');
