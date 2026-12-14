do $$
begin
	if to_regclass('public.visitor_comments') is not null then
		execute 'drop policy if exists fbh_visitor_comments_read_approved on public.visitor_comments';
		execute 'drop policy if exists fbh_visitor_comments_admin_all on public.visitor_comments';
		execute 'revoke all privileges on table public.visitor_comments from public, anon, authenticated';
	end if;
end;
$$;
