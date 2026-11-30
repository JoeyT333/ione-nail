// ============================================================
// Supabase 连接配置 / Supabase connection
// 自己部署：把 SUPABASE_URL 和 SUPABASE_ANON_KEY 换成你自己项目的（Supabase → Project Settings → API），
// 用 Vercel「一键部署」时填环境变量即可，构建时会自动生成本文件。
// Self-hosting: replace the two values below with your own project's, or set the env vars when using the Vercel deploy button.
// publishable key 可以公开，数据靠登录 + 行级权限保护。
// ============================================================
(function(){
  var SUPABASE_URL = 'https://vznvjakgkodhuaieudhl.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_mu5kGtF7sigkcF20ctgYZQ_jbCbthgT';
  // 是否在非 *.vercel.app 域名上通过同域名 /sb/ 中转（EdgeOne Pages 边缘函数，方便中国内地访问）
  var USE_PROXY = true;

  var h = location.hostname;
  // 上面是 IONE NAIL 门店自己的数据库，只在门店自己的域名上使用；别人部署出来的站点不会连到它
  var SHOP_DB = /vznvjakgkodhuaieudhl/.test(SUPABASE_URL);
  var SHOP_HOST = /(^|\.)ionenail\.xyz$|^ione-nail\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(h);
  if (SHOP_DB && !SHOP_HOST) return;  // 未配置 → 本机模式 / not configured → local-only mode

  var direct = !USE_PROXY || /\.vercel\.app$/.test(h) || h === 'localhost' || h === '127.0.0.1';
  window.APP_CONFIG = {
    SUPABASE_URL: direct ? SUPABASE_URL : location.origin + '/sb/',
    SUPABASE_ANON_KEY: SUPABASE_ANON_KEY
  };
})();
