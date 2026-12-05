// 生成 llms-full.txt：llms.txt 的目录信息 + index.html 的页面全文（转成 Markdown）。
// 页面文案改了重新运行即可；部署脚本会自动运行。
// 用法：node scripts/build-llms-full.mjs <公开目录> <网址>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir = 'public', url = ''] = process.argv.slice(2);
const html = readFileSync(join(dir, 'index.html'), 'utf8');
const decode = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
const text = (t) => decode(t.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// 只取 <body> 里给人看的内容：去掉脚本、样式、图标、导航和表单控件
const body = (html.split(/<body[^>]*>/i)[1] || '')
  .replace(/<(script|style|svg|nav|noscript|template|select|button|textarea)\b[\s\S]*?<\/\1>/gi, '')
  // 隐藏的提示和纯装饰元素不算正文
  .replace(/<(\w+)\b[^>]*\s(?:hidden|aria-hidden="true")[^>]*>[\s\S]*?<\/\1>/gi, '');
const lines = [];
for (const m of body.matchAll(/<(h[1-4]|p|li|dt|dd|figcaption|summary)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
  const t = text(m[2]);
  if (!t) continue;
  const tag = m[1].toLowerCase();
  if (tag[0] === 'h') lines.push('', '#'.repeat(Number(tag[1]) + 1) + ' ' + t, '');
  else if (tag === 'summary' || tag === 'dt') lines.push('', '### ' + t, '');
  else if (tag === 'li' || tag === 'dd') lines.push('- ' + t);
  else lines.push(t, '');
}
const intro = readFileSync(join(dir, 'llms.txt'), 'utf8').trim();
const full = `${intro}\n\n---\n\n# 页面全文${url ? `（${url}）` : ''}\n${lines.join('\n').replace(/\n{3,}/g, '\n\n')}\n`;
writeFileSync(join(dir, 'llms-full.txt'), full);
console.log(`llms-full.txt：${lines.filter(Boolean).length} 段，${Math.round(full.length / 1024)} KB`);
