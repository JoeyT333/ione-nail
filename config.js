// Supabase 项目信息（publishable key 可以公开，数据靠登录 + 行级权限保护）
// 在 vercel.app 上直连 Supabase；在其他域名（如 EdgeOne Pages）上通过同域名 /sb/ 中转，方便中国内地访问
(function(){
  var DIRECT = 'https://vznvjakgkodhuaieudhl.supabase.co';
  var h = location.hostname;
  var direct = /\.vercel\.app$/.test(h) || h === 'localhost' || h === '127.0.0.1';
  window.APP_CONFIG = {
    SUPABASE_URL: direct ? DIRECT : location.origin + '/sb/',
    SUPABASE_ANON_KEY: 'sb_publishable_mu5kGtF7sigkcF20ctgYZQ_jbCbthgT'
  };
})();
