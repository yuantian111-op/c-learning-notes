import fs from 'node:fs';
const Q = 'C:/C学习/08-题库/';
const PACK = 'C:/C学习/03-随身包/';
const b = [];
for (const n of [1, 2, 3, 4]) {
  const m = await import('./q' + n + '.mjs');
  b.push(...m.default);
}
const tpl = fs.readFileSync(Q + 'template.html', 'utf8');
const html = tpl.replace('/*__QUESTIONS__*/[]', JSON.stringify(b));
if (html.indexOf('/*__QUESTIONS__*/') >= 0) { console.error('占位符未替换！'); process.exit(1); }
fs.writeFileSync(PACK + 'C语言招新刷题.html', html, 'utf8');
fs.writeFileSync(PACK + 'quiz.html', html, 'utf8');
const cats = {};
b.forEach(q => { cats[q.cat] = (cats[q.cat] || 0) + 1; });
console.log('题目', b.length, '| 分类', JSON.stringify(cats), '| 输出', html.length, '字节');
