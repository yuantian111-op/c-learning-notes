import fs from 'node:fs';
const ROOT = 'C:/C学习/';
const OUT  = ROOT + '03-随身包/C语言考前随身包.html';

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');

function md2html(md){
  const L = md.split(/\r?\n/); const out = []; let i = 0;
  const cells = l => l.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(x=>x.trim());
  while (i < L.length){
    const line = L[i];
    if (/^\x60\x60\x60/.test(line)){ i++; const b=[];
      while (i < L.length && !/^\x60\x60\x60/.test(L[i])) { b.push(L[i]); i++; }
      i++; out.push('<pre>'+esc(b.join('\n'))+'</pre>'); continue; }
    if (!line.trim()) { i++; continue; }
    if (/^\|/.test(line) && i+1 < L.length && /^\|[\s:\-|]+\|$/.test(L[i+1].trim())){
      const hd = cells(line); i += 2; let body = '';
      while (i < L.length && /^\|/.test(L[i])) { body += '<tr>'+cells(L[i]).map(x=>'<td>'+inl(x)+'</td>').join('')+'</tr>'; i++; }
      out.push('<table><tr>'+hd.map(x=>'<th>'+inl(x)+'</th>').join('')+'</tr>'+body+'</table>'); continue; }
    let m;
    if ((m = /^(#{1,4})\s+(.*)$/.exec(line))){
      const lv = m[1].length; const tag = lv===1?'h2':lv===2?'h3':'h4';
      out.push('<'+tag+'>'+inl(m[2])+'</'+tag+'>'); i++; continue; }
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)){ const b=[];
      while (i < L.length && /^>\s?/.test(L[i])) { b.push(L[i].replace(/^>\s?/,'')); i++; }
      out.push('<blockquote>'+inl(b.join(' '))+'</blockquote>'); continue; }
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)){
      const ord = /^\s*\d+\./.test(line); const b=[];
      while (i < L.length && /^\s*([-*+]|\d+\.)\s+/.test(L[i])) { b.push(L[i].replace(/^\s*([-*+]|\d+\.)\s+/,'')); i++; }
      const t = ord?'ol':'ul';
      out.push('<'+t+'>'+b.map(x=>'<li>'+inl(x)+'</li>').join('')+'</'+t+'>'); continue; }
    if (/^<\/?details|^<summary/.test(line.trim())) { out.push(line.trim()); i++; continue; }
    out.push('<p>'+inl(line)+'</p>'); i++;
  }
  return out.join('\n');
}

const SEC = [
  ['我的进度·结构体', '03-随身包/00-进度与结构体.md'],
  ['考前日程',        '03-随身包/01-考前日程.md'],
  ['真题盲点清零计划', '03-随身包/06-真题盲点清零计划.md'],
  ['速查·模板',      '03-随身包/0-速查.md'],
  ['复习提纲',        '01-资料/复习提纲.md'],
  ['知识点+错题本',    '01-资料/C语言知识点总结.md'],
  ['计算机基础(完整版)', '03-随身包/07-计算机基础完整版.md'],
  ['计算机基础(9月旧版)', '01-资料/计算机基础专题.md'],
  ['数组清单',        '01-资料/数组知识清单.md'],
  ['数组例子',        '01-资料/数组例子.md'],
  ['真题复习卷(题)',   '05-复习卷/复习卷1.md'],
  ['真题复习卷(答案)', '05-复习卷/答案-复习卷1.md'],
  ['真题原文 21/22/24', '03-随身包/02-真题原文.md'],
  ['学习计划',        '01-资料/学习计划.md'],
  ['早期课程 8.19',   '01-资料/8.19课程.md'],
  ['早期课程 8.22',   '01-资料/8.22课程.md'],
  ['学习接力书',      '01-资料/C语言学习接力书.md'],
];

let head = fs.readFileSync(OUT,'utf8').split('</header>')[0] + '</header>';
const nav = '<nav>' + SEC.map(([t],k)=>'<a href="#s'+k+'">'+t+'</a>').join('') + '</nav>';
head = head.replace(/<nav>[\s\S]*?<\/nav>/, nav);

let body = '';
SEC.forEach(([title, rel], k) => {
  const p = ROOT + rel;
  if (!fs.existsSync(p)) { console.log('缺文件:', rel); return; }
  const inner = md2html(fs.readFileSync(p,'utf8'));
  const isAns = title.indexOf('答案') >= 0;
  const block = isAns ? '<details><summary>先自己做，再点这里展开答案</summary><div class="body">'+inner+'</div></details>' : inner;
  body += '\n<h2 id="s'+k+'">'+title+'</h2>\n' + block + '\n<hr>\n';
});

const foot = '<footer>祝考试顺利 · 离线随身包 · 生成为 ' + new Date().toLocaleString('zh-CN') + '</footer></body></html>';
fs.writeFileSync(OUT, head + body + foot, 'utf8');
console.log('生成完成:', fs.statSync(OUT).size, '字节');
