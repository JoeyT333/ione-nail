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
