// 把 /sb/* 转发到 Supabase，让中国内地用户只需访问本站域名
const UPSTREAM = 'https://vznvjakgkodhuaieudhl.supabase.co';

export async function onRequest(context) {
  const req = context.request;
  const url = new URL(req.url);
  const target = UPSTREAM + url.pathname.replace(/^\/sb/, '') + url.search;

  const headers = new Headers(req.headers);
  ['host', 'origin', 'referer', 'cookie', 'cf-connecting-ip', 'x-forwarded-host'].forEach(k => headers.delete(k));

  const init = { method: req.method, headers, redirect: 'manual' };
  if (req.method !== 'GET' && req.method !== 'HEAD') init.body = await req.arrayBuffer();

  try {
    const res = await fetch(target, init);
    const out = new Headers(res.headers);
    out.delete('content-encoding');
    out.delete('content-length');
    out.set('cache-control', 'no-store');
    return new Response(res.body, { status: res.status, headers: out });
  } catch (e) {
    return new Response(JSON.stringify({ message: '数据服务暂时连接不上，请稍后重试' }), {
      status: 502, headers: { 'content-type': 'application/json; charset=utf-8' }
    });
  }
}
