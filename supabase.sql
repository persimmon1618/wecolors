create table public.recipes(user_id uuid primary key references auth.users on delete cascade,data jsonb not null default '{}',updated_at timestamptz default now());
alter table public.recipes enable row level security;
create policy "own recipes" on public.recipes for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
grant select,insert,update,delete on public.recipes to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('library','library',false,52428800,array['image/jpeg','image/png']);
create policy "own files" on storage.objects for all to authenticated
 using (bucket_id='library' and (storage.foldername(name))[1]=(select auth.uid())::text)
 with check (bucket_id='library' and (storage.foldername(name))[1]=(select auth.uid())::text);
