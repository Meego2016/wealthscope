const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function sendJSON(res, code, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders });
  res.end(body);
}
const revOf = d => crypto.createHash('sha1').update(JSON.stringify(d)).digest('hex').slice(0, 16);

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function isRecord(x) {
  return x && typeof x === 'object' && !Array.isArray(x);
}
function validData(d) {
  return d && Array.isArray(d.accounts) && Array.isArray(d.goals) &&
    d.accounts.every(a => isRecord(a) && (a.side === 'asset' || a.side === 'liability')) &&
    d.goals.every(isRecord) &&
    (d.cashflow === undefined || (Array.isArray(d.cashflow) && d.cashflow.every(isRecord))) &&
    (d.transactions === undefined || (Array.isArray(d.transactions) && d.transactions.every(isRecord)));
}

/**
 * 创建 WealthScope 本地服务。
 * @param {object} options
 * @param {string} options.root      静态文件目录（默认本文件所在目录）
 * @param {string} options.dataDir   数据文件目录（默认与 root 相同）
 */
function createAppServer(options = {}) {
  const ROOT = path.resolve(options.root || __dirname);
  const DATA_DIR = path.resolve(options.dataDir || ROOT);
  const DATA_FILE = path.join(DATA_DIR, 'wealthscope-data.json');
  const DRAFT_FILE = path.join(DATA_DIR, 'wealthscope-draft.json');

  return http.createServer(async (req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch (e) {
      sendJSON(res, 400, { ok: false, error: 'bad request' });
      return;
    }
    if (pathname.includes('\0')) {
      sendJSON(res, 400, { ok: false, error: 'bad request' });
      return;
    }

    if (pathname === '/api/data' || pathname === '/api/draft') {
      const isDraft = pathname === '/api/draft';
      const file = isDraft ? DRAFT_FILE : DATA_FILE;
      const check = isDraft ? (d => d && typeof d === 'object' && !Array.isArray(d)) : validData;
      if (req.method === 'GET') {
        fs.readFile(file, 'utf8', (err, txt) => {
          if (err) { sendJSON(res, 404, { ok: false, error: 'no data file' }); return; }
          try {
            const parsed = JSON.parse(txt);
            if (!check(parsed)) throw new Error('bad data');
            sendJSON(res, 200, parsed, { 'X-Data-Rev': revOf(parsed) });
          } catch (e) {
            sendJSON(res, 500, { ok: false, error: 'corrupt data file' });
          }
        });
        return;
      }
      if (req.method === 'POST') {
        let body;
        try { body = await readBody(req); } catch (e) { sendJSON(res, 400, { ok: false, error: 'read failed' }); return; }
        let parsed;
        try { parsed = JSON.parse(body); } catch (e) { sendJSON(res, 400, { ok: false, error: 'invalid json' }); return; }
        if (!check(parsed)) { sendJSON(res, 400, { ok: false, error: 'invalid data' }); return; }
        // 先写临时文件再重命名，避免写到一半崩溃导致数据文件损坏
        const writeData = () => {
          const tmp = file + '.' + process.pid + '.' + Date.now() + '.' + Math.random().toString(36).slice(2) + '.tmp';
          fs.writeFile(tmp, JSON.stringify(parsed, null, 2), 'utf8', err => {
            if (err) { sendJSON(res, 500, { ok: false, error: 'write failed' }); return; }
            fs.rename(tmp, file, err2 => {
              if (err2) { sendJSON(res, 500, { ok: false, error: 'write failed' }); return; }
              sendJSON(res, 200, { ok: true }, { 'X-Data-Rev': revOf(parsed) });
            });
          });
        };
        const expected = req.headers['if-match'];
        if (!isDraft && expected) {
          fs.readFile(file, 'utf8', (err, txt) => {
            let current = '';
            try { current = revOf(JSON.parse(txt)); } catch (e) { /* no usable file yet */ }
            if (current && current !== expected) { sendJSON(res, 409, { ok: false, error: 'conflict' }); return; }
            writeData();
          });
        } else writeData();
        return;
      }
      sendJSON(res, 405, { ok: false, error: 'method not allowed' });
      return;
    }

    // static files
    const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT + path.sep)) {
      res.writeHead(403); res.end('forbidden'); return;
    }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(buf);
    });
  });
}

module.exports = { createAppServer };

if (require.main === module) {
  const PORT = Number(process.env.PORT) || 4173;
  const server = createAppServer();
  server.listen(PORT, '127.0.0.1', () => console.log('WealthScope server running at http://localhost:' + PORT));
}
