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
