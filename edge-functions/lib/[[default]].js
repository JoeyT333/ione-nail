// 从境外 CDN 取前端依赖，再由本站域名返回（中国内地访问 jsdelivr 不稳定）
const FILES = {
  'supabase.js': 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js',
  'html2pdf.js': 'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js'
};

export async function onRequest(context) {
  const name = new URL(context.request.url).pathname.replace(/^\/lib\//, '');
  const src = FILES[name];
  if (!src) return new Response('Not found', { status: 404 });
  const res = await fetch(src);
  if (!res.ok) return new Response('Upstream error', { status: 502 });
  return new Response(res.body, {
    status: 200,
    headers: {
      'content-type': 'application/javascript; charset=utf-8',
      'cache-control': 'public, max-age=86400'
    }
  });
}
