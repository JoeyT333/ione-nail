-- IONE NAIL ① 建表 / Create table — 在 Supabase → SQL Editor 中运行 (run in Supabase SQL Editor)

create table if not exists public.docs (
  col text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (col, id)
);

-- 只有登录的店铺账号才能读写（防止别人看到顾客电话）
alter table public.docs enable row level security;
drop policy if exists "store staff full access" on public.docs;
create policy "store staff full access" on public.docs
  for all to authenticated using (true) with check (true);

-- 多台设备实时同步
alter publication supabase_realtime add table public.docs;

-- 作品照片存储桶（私有，登录后用临时链接访问）/ Private bucket for gallery photos
insert into storage.buckets (id, name, public) values ('works', 'works', false)
on conflict (id) do nothing;
