import fs from 'node:fs';
const PACK = 'C:/C学习/03-随身包/';
const BIG  = PACK + 'C语言考前随身包.html';
const SRC  = PACK + process.argv[2];
const OUT  = PACK + process.argv[3];

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');

const nav = [];
let n = 0;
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
      const lv = m[1].length;
      if (lv === 1){ out.push('<h2>'+inl(m[2])+'</h2>'); }
      else if (lv === 2){ const id = 'sec' + (n++); nav.push([id, m[2].replace(/\*\*/g, '').replace(/\x60/g, '')]); out.push('<h2 id="'+id+'">'+inl(m[2])+'</h2>'); }
      else out.push('<h3>'+inl(m[2])+'</h3>');
      i++; continue; }
    if (/^(-{3,}|\*{3,})$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)){ const b=[];
      while (i < L.length && /^>\s?/.test(L[i])) { b.push(L[i].replace(/^>\s?/,'')); i++; }
      out.push('<blockquote>'+inl(b.join(' '))+'</blockquote>'); continue; }
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)){
      const ord = /^\s*\d+\./.test(line); const b=[];
      while (i < L.length && /^\s*([-*+]|\d+\.)\s+/.test(L[i])) { b.push(L[i].replace(/^\s*([-*+]|\d+\.)\s+/,'')); i++; }
      const tg = ord?'ol':'ul';
      out.push('<'+tg+'>'+b.map(x=>'<li>'+inl(x)+'</li>').join('')+'</'+tg+'>'); continue; }
    if (/^<\/?details|^<summary/.test(line.trim())) { out.push(line.trim()); i++; continue; }
    out.push('<p>'+inl(line)+'</p>'); i++;
  }
  return out.join('\n');
}

const body = md2html(fs.readFileSync(SRC,'utf8'));
let head = fs.readFileSync(BIG,'utf8').split('</header>')[0] + '</header>';
head = head.replace(/<title>[\s\S]*?<\/title>/, ('<title>' + (process.argv[4] || '随身包') + '</title>'));
head = head.replace(/<h1>[\s\S]*?<\/h1>/, ('<h1>' + (process.argv[4] || '') + '</h1>'));
head = head.replace(/<p class="sub">[\s\S]*?<\/p>/, ('<p class="sub">' + (process.argv[5] || '') + '</p>'));
head = head.replace(/<nav>[\s\S]*?<\/nav>/, '<nav>' + nav.map(([id,t]) => '<a href="#'+id+'">'+t+'</a>').join('') + '</nav>');
const foot = '<footer>指针复习 · 生成于 ' + new Date().toLocaleString('zh-CN') + '</footer></body></html>';
fs.writeFileSync(OUT, head + '\n' + body + '\n' + foot, 'utf8');
if (process.argv[6]) fs.copyFileSync(OUT, PACK + process.argv[6]);
console.log('生成完成:', fs.statSync(OUT).size, '字节 | 目录项:', nav.length, '|', nav.map(x=>x[1]).join(' / '));
