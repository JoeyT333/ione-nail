-- ============================================================
-- IONE NAIL 一键建库 / All-in-one Supabase setup
-- 用法：Supabase → SQL Editor → New query → 整段粘贴 → Run
-- ⚠️ 运行前先把下面所有 owner@example.com 换成店主的登录邮箱（小写），
--    然后在 Authentication → Users → Add user 用同一个邮箱建账号（勾选 Auto Confirm）。
-- Usage: paste into Supabase SQL Editor and Run.
-- ⚠️ First replace every owner@example.com below with the owner's login email (lowercase).
-- 可选：再运行 sql/04_demo_data.sql 导入虚构演示数据 / optional demo data: sql/04_demo_data.sql
-- ============================================================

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

-- IONE NAIL ② 权限规则 / Row-level security
-- ⚠️ 先把下面的 owner@example.com 换成店主登录邮箱（小写）！Replace owner@example.com with the owner's login email (lowercase) first!
-- 员工权限：服务器端规则
-- 1) 先把店主设为管理员（必须先于新规则生效，避免把自己锁在外面）
insert into public.docs (col, id, data) values
  ('users', 'owner@example.com', '{"id":"owner@example.com","name":"店主","role":"admin","perms":["consume","recharge","member","delete","phone","works","report","settings"],"active":true}'::jsonb)
on conflict (col, id) do update set data = jsonb_set(public.docs.data, '{role}', '"admin"') || '{"active":true}'::jsonb;

-- 2) 当前登录者的角色 / 权限
create or replace function public.app_role() returns text
language sql stable security definer set search_path = public as $$
  select d.data->>'role' from public.docs d
  where d.col = 'users' and d.id = lower(coalesce(auth.jwt()->>'email',''))
    and coalesce((d.data->>'active')::boolean, true)
  limit 1
$$;
create or replace function public.app_can(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((
    select (d.data->>'role') = 'admin' or coalesce(d.data->'perms', '[]'::jsonb) ? p
    from public.docs d
    where d.col = 'users' and d.id = lower(coalesce(auth.jwt()->>'email',''))
      and coalesce((d.data->>'active')::boolean, true)
    limit 1), false)
$$;
revoke all on function public.app_role() from public, anon;
revoke all on function public.app_can(text) from public, anon;
grant execute on function public.app_role() to authenticated;
grant execute on function public.app_can(text) to authenticated;

-- 3) docs 表规则
drop policy if exists "store staff full access" on public.docs;
drop policy if exists "docs read" on public.docs;
drop policy if exists "docs insert" on public.docs;
drop policy if exists "docs update" on public.docs;
drop policy if exists "docs delete" on public.docs;

create policy "docs read" on public.docs for select to authenticated using (
  public.app_role() is not null
  and (col <> 'users' or public.app_role() = 'admin' or id = lower(coalesce(auth.jwt()->>'email','')))
);
create policy "docs insert" on public.docs for insert to authenticated with check (
  public.app_role() is not null and (
       (col = 'users'   and public.app_role() = 'admin')
    or (col = 'config'  and public.app_can('settings'))
    or (col = 'members' and (public.app_can('member') or public.app_can('recharge') or public.app_can('consume')))
    or (col = 'txns'    and ((data->>'type' = 'recharge' and public.app_can('recharge')) or (coalesce(data->>'type','') <> 'recharge' and public.app_can('consume'))))
    or (col = 'works'   and public.app_can('works'))
  )
);
create policy "docs update" on public.docs for update to authenticated using (
  public.app_role() is not null and (
       (col = 'users'   and public.app_role() = 'admin')
    or (col = 'config'  and public.app_can('settings'))
    or (col = 'members' and (public.app_can('member') or public.app_can('recharge') or public.app_can('consume')))
    or (col = 'txns'    and (public.app_can('recharge') or public.app_can('consume')))
    or (col = 'works'   and public.app_can('works'))
  )
) with check (
  public.app_role() is not null and (
       (col = 'users'   and public.app_role() = 'admin')
    or (col = 'config'  and public.app_can('settings'))
    or (col = 'members' and (public.app_can('member') or public.app_can('recharge') or public.app_can('consume')))
    or (col = 'txns'    and ((data->>'type' = 'recharge' and public.app_can('recharge')) or (coalesce(data->>'type','') <> 'recharge' and public.app_can('consume'))))
    or (col = 'works'   and public.app_can('works'))
  )
);
create policy "docs delete" on public.docs for delete to authenticated using (
  public.app_role() is not null and (
       (col in ('members','txns') and public.app_can('delete'))
    or (col = 'works'  and public.app_can('works'))
    or (col = 'users'  and public.app_role() = 'admin' and id <> lower(coalesce(auth.jwt()->>'email','')))
    or (col = 'config' and public.app_can('settings'))
  )
);

-- 4) 作品照片存储规则
drop policy if exists "works staff select" on storage.objects;
drop policy if exists "works staff insert" on storage.objects;
drop policy if exists "works staff update" on storage.objects;
drop policy if exists "works staff delete" on storage.objects;
create policy "works staff select" on storage.objects for select to authenticated using (bucket_id = 'works' and public.app_role() is not null);
create policy "works staff insert" on storage.objects for insert to authenticated with check (bucket_id = 'works' and public.app_can('works'));
create policy "works staff update" on storage.objects for update to authenticated using (bucket_id = 'works' and public.app_can('works')) with check (bucket_id = 'works' and public.app_can('works'));
create policy "works staff delete" on storage.objects for delete to authenticated using (bucket_id = 'works' and public.app_can('works'));

select id, data->>'role' as role from public.docs where col = 'users';

-- IONE NAIL ③ 员工账号管理（管理员在网页里创建/重置/删除员工登录）/ Staff account RPCs for admins
-- 管理员在网站后台直接创建员工账号 / 重置密码 / 删除账号
create extension if not exists pgcrypto with schema extensions;

create or replace function public.admin_set_password(p_email text, p_password text)
returns text language plpgsql security definer
set search_path = public, auth, extensions as $$
declare uid uuid; em text := lower(trim(p_email));
begin
  if public.app_role() is distinct from 'admin' then raise exception '只有管理员可以设置员工账号'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception '邮箱格式不正确'; end if;
  if coalesce(length(p_password),0) < 6 then raise exception '密码至少 6 位'; end if;
  select id into uid from auth.users where lower(email) = em limit 1;
  if uid is not null then
    update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')),
      email_confirmed_at = coalesce(email_confirmed_at, now()), updated_at = now()
    where id = uid;
    return 'updated';
  end if;
  uid := gen_random_uuid();
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change,
    email_change_token_current, reauthentication_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em,
    extensions.crypt(p_password, extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
    '', '', '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text,
    jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  return 'created';
end $$;

create or replace function public.admin_delete_user(p_email text)
returns void language plpgsql security definer
set search_path = public, auth as $$
declare em text := lower(trim(p_email));
begin
  if public.app_role() is distinct from 'admin' then raise exception '只有管理员可以删除员工账号'; end if;
  if em = lower(coalesce(auth.jwt()->>'email','')) then raise exception '不能删除自己的账号'; end if;
  delete from auth.users where lower(email) = em;
end $$;

revoke all on function public.admin_set_password(text,text) from public, anon;
revoke all on function public.admin_delete_user(text) from public, anon;
grant execute on function public.admin_set_password(text,text) to authenticated;
grant execute on function public.admin_delete_user(text) to authenticated;
select 'ok' as result;
