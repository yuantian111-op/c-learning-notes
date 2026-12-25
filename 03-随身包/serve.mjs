import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve('C:/C学习/03-随身包');
const PORT = 8088;
const TYPES = {'.html':'text/html; charset=utf-8','.md':'text/plain; charset=utf-8','.mjs':'text/plain; charset=utf-8'};
http.createServer((req, res) => {
  let u = decodeURIComponent((req.url || '/').split('?')[0]);
  if (u === '/') u = '/index.html';
  if (u === '/quiz-download' || u === '/dl') {
    const qf = path.join(ROOT, 'quiz.html');
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8',
      'Content-Disposition': 'attachment; filename="c-quiz.html"'});
    fs.createReadStream(qf).pipe(res); return;
  }
  if (u === '/download') {
    const fp = path.join(ROOT, 'C语言考前随身包.html');
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8',
      'Content-Disposition': 'attachment; filename="c-exam-pack.html"'});
    fs.createReadStream(fp).pipe(res); return;
  }
  const f = path.normalize(path.join(ROOT, u));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, {'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
}).listen(PORT, '0.0.0.0', () => console.log('serving ' + ROOT + ' on http://0.0.0.0:' + PORT));
