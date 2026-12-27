create table public.recipes(user_id uuid primary key references auth.users on delete cascade,data jsonb not null default '{}',updated_at timestamptz default now());
alter table public.recipes enable row level security;
create policy "own recipes" on public.recipes for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
grant select,insert,update,delete on public.recipes to authenticated;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('library','library',false,52428800,array['image/jpeg','image/png']);
create policy "own files" on storage.objects for all to authenticated
 using (bucket_id='library' and (storage.foldername(name))[1]=(select auth.uid())::text)
 with check (bucket_id='library' and (storage.foldername(name))[1]=(select auth.uid())::text);

-- Bản 11: mỗi công thức một dòng (data null = đã xoá), bộ lọc tải từng cái
create table public.recipe_items(user_id uuid not null references auth.users on delete cascade,name text not null,data jsonb,gone boolean generated always as (data is null) stored,updated_at timestamptz not null default now(),primary key(user_id,name));
alter table public.recipe_items enable row level security;
create policy "own recipe items" on public.recipe_items for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
revoke all on public.recipe_items from anon;
grant select,insert,update,delete on public.recipe_items to authenticated;
create function public.touch_recipe_item() returns trigger language plpgsql set search_path='' as $$begin new.updated_at=now();return new;end$$;
create trigger touch before update on public.recipe_items for each row execute function public.touch_recipe_item();
-- list_filters, get_filter cần bảng filters, codes (chưa có trong file này)
-- Bộ lọc Điện ảnh miễn phí (cần bảng filters)
alter table public.filters add column free boolean not null default false;
update public.filters set free=true where name in('Cam Ánh đèn','Chân dung tối tương phản','Châu Âu bình minh cổ','Đỏ đen sương tối','Film cũ','Hongkong Xanh lá grain','Whiplash 2014');
create function public.get_free_filter(p_name text) returns jsonb language sql stable security definer set search_path=public as $$select data from filters where name=p_name and free$$;
