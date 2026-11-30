// Vercel 构建时运行：设置了环境变量 SUPABASE_URL / SUPABASE_ANON_KEY 就据此生成 config.js（直连 Supabase）；
// 没设置就保留仓库里的 config.js。
// Runs at Vercel build time: if SUPABASE_URL / SUPABASE_ANON_KEY are set, (re)write config.js from them.
import { writeFileSync } from 'node:fs';
const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const key = (process.env.SUPABASE_ANON_KEY || '').trim();
if (!url || !key) {
  console.log('[ione] SUPABASE_URL / SUPABASE_ANON_KEY not set — keeping config.js as is.');
  process.exit(0);
}
writeFileSync('config.js',
  '// generated at build time from SUPABASE_URL / SUPABASE_ANON_KEY\n' +
  'window.APP_CONFIG=' + JSON.stringify({ SUPABASE_URL: url, SUPABASE_ANON_KEY: key }) + ';\n');
console.log('[ione] config.js written for', url);
