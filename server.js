// Meta Manor's own server. It serves the game, keeps one live room for everyone who is playing,
// and stores saved data (player cards, handles, games, suggestion notes, profiles) in one JSON file.
// It speaks the protocol in js/host.js.
//
// Settings (environment variables):
//   PORT       port to listen on (default 8080)
//   DATA_DIR   folder for the saved-data file (default ./data); must be on a disk that survives restarts
//   OWNER_KEY  secret for the owner. Open the site once as https://your-site/?owner=THE_KEY on your own
//              device and that device is the owner from then on (can read the suggestion boxes).
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PORT = +process.env.PORT || 8080;
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'manor.json');
const OWNER_KEY = process.env.OWNER_KEY || '';
const MAX_DOC = 64 * 1024, MAX_PRES = 16 * 1024, MAX_MSG = 96 * 1024, MAX_SUBS = 64, MAX_PEERS = 200;

// ---------- saved data ----------
fs.mkdirSync(DATA_DIR, { recursive: true });
let docs = new Map();
try { docs = new Map(Object.entries(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')))); }
catch (e) { if (e.code !== 'ENOENT') { console.error('Could not read saved data:', e.message); process.exit(1); } }
let dirty = false, saving = false;
function save(sync) {
  if (!dirty || (saving && !sync)) return;
  dirty = false;
  const body = JSON.stringify(Object.fromEntries(docs)), tmp = DATA_FILE + '.tmp';
  if (sync) { fs.writeFileSync(tmp, body); fs.renameSync(tmp, DATA_FILE); return; }
  saving = true;
  fs.writeFile(tmp, body, e => {
    if (e) { saving = false; dirty = true; return console.error('Save failed:', e.message); }
    fs.rename(tmp, DATA_FILE, e2 => { saving = false; if (e2) { dirty = true; console.error('Save failed:', e2.message); } });
  });
}
setInterval(save, 2000).unref();
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { save(true); process.exit(0); });

// ---------- who may do what ----------
const SEG = /^[A-Za-z0-9_-]{1,80}$/;
const split = p => { if (typeof p !== 'string' || p.length > 200) return null; const s = p.split('/'); return s.every(x => SEG.test(x)) ? s : null; };
// op: 'read' | 'write' | 'list'. cur is the stored value (for writes), next the new one (undefined on delete).
function allowed(c, op, s, cur, next) {
  const [top, id] = s;
  if (op === 'list') return s.length === 1 && (top === 'cards' || top === 'games' || (top === 'ideas' && c.owner));
  if (top === 'cards' && s.length === 2) return op === 'read' || id === c.uid || c.owner;
  if (top === 'ideas' && s.length === 2) return id === c.uid || c.owner;
  if (top === 'games' && s.length === 2) return true;
  if (top === 'handles' && s.length === 2) {
    if (op === 'read') return true;
    if (cur && cur.by && cur.by !== c.uid && !c.owner) return false;
    return next === undefined || next.by === c.uid || c.owner;
  }
  if (top === 'data' && id === 'users' && s.length >= 4) return s[2] === c.uid;
  return false;
}

// ---------- the live room ----------
const clients = new Set();
const locks = new Map();           // path -> [uid, expires]
const fresh = new Map();           // peer -> latest presence, waiting for the next tick
const gone = new Set();
const send = (c, m) => { if (c.ws.readyState === 1 && c.ws.bufferedAmount < 1 << 20) c.ws.send(JSON.stringify(m)); };

setInterval(() => {
  if (!fresh.size && !gone.size) return;
  const up = [...fresh].map(([peer, [by, d]]) => [peer, by, d]), g = [...gone];
  fresh.clear(); gone.clear();
  for (const c of clients) {
    if (!c.uid) continue;
    const mine = up.filter(u => u[0] !== c.peer);
    if (mine.length || g.length) send(c, { t: 'peers', up: mine, gone: g });
  }
}, 60).unref();

function changed(p, s, v) {
  const col = s.length === 2 ? s[0] : null, id = s[s.length - 1];
  for (const c of clients) for (const [sid, q] of c.subs) {
    if (q.col) { if (q.p === col && allowed(c, 'list', [col])) send(c, v === undefined ? { t: 'snap', s: sid, rm: [id] } : { t: 'snap', s: sid, up: [[id, v]] }); }
    else if (q.p === p && allowed(c, 'read', s)) send(c, { t: 'snap', s: sid, exists: v !== undefined, data: v });
  }
}

function handle(c, m) {
  if (m.t === 'hello') {
    if (c.uid || typeof m.token !== 'string' || !/^[a-f0-9]{32,64}$/.test(m.token)) return c.ws.close();
    c.uid = 'u' + crypto.createHash('sha256').update('manor:' + m.token).digest('hex').slice(0, 20);
    c.owner = !!OWNER_KEY && typeof m.owner === 'string' && m.owner.length === OWNER_KEY.length &&
      crypto.timingSafeEqual(Buffer.from(m.owner), Buffer.from(OWNER_KEY));
    send(c, { t: 'hello', uid: c.uid, peer: c.peer, owner: c.owner });
    const up = []; for (const o of clients) if (o !== c && o.uid && o.pres !== undefined) up.push([o.peer, o.uid, o.pres]);
    if (up.length) send(c, { t: 'peers', up, gone: [] });
    return;
  }
  if (!c.uid) return;
  if (m.t === 'pres') {
    if (JSON.stringify(m.d ?? null).length > MAX_PRES) return;
    c.pres = m.d ?? null; fresh.set(c.peer, [c.uid, c.pres]); return;
  }
  if (m.t === 'unsub') { c.subs.delete(m.s); return; }
  const s = split(m.p);
  if (m.t === 'sub') {
    if (typeof m.s !== 'number' || c.subs.size >= MAX_SUBS) return;
    if (!s || !allowed(c, m.col ? 'list' : 'read', s)) return send(c, { t: 'snap', s: m.s, err: 'permission_denied' });
    c.subs.set(m.s, { p: m.p, col: !!m.col });
    if (m.col) { const up = [], pre = m.p + '/'; for (const [k, v] of docs) if (k.startsWith(pre) && !k.includes('/', pre.length)) up.push([k.slice(pre.length), v]); send(c, { t: 'snap', s: m.s, up, rm: [] }); }
    else { const v = docs.get(m.p); send(c, { t: 'snap', s: m.s, exists: v !== undefined, data: v }); }
    return;
  }
  if (typeof m.i !== 'number') return;
  const r = o => send(c, { t: 'r', i: m.i, ...o });
  if (!s) return r({ err: 'invalid_argument' });
  const cur = docs.get(m.p);
  if (m.t === 'get') { if (!allowed(c, 'read', s)) return r({ err: 'permission_denied' }); return r({ exists: cur !== undefined, data: cur }); }
  if (m.t === 'set') {
    if (m.d === null || typeof m.d !== 'object' || Array.isArray(m.d) || JSON.stringify(m.d).length > MAX_DOC) return r({ err: 'invalid_argument' });
    if (!allowed(c, 'write', s, cur, m.d)) return r({ err: 'permission_denied' });
    const l = locks.get(m.p); if (l && l[0] !== c.uid && l[1] > Date.now()) return r({ err: 'permission_denied' });
    docs.set(m.p, m.d); dirty = true; r({}); return changed(m.p, s, m.d);
  }
  if (m.t === 'del') {
    if (!allowed(c, 'write', s, cur, undefined)) return r({ err: 'permission_denied' });
    if (cur !== undefined) { docs.delete(m.p); dirty = true; changed(m.p, s, undefined); }
    return r({});
  }
  if (m.t === 'acq') {
    if (!allowed(c, 'write', s, cur, { by: c.uid })) return r({ acquired: false });
    const now = Date.now(), l = locks.get(m.p);
    if (l && l[0] !== c.uid && l[1] > now) return r({ acquired: false });
    if (locks.size > 5000) for (const [k, v] of locks) if (v[1] <= now) locks.delete(k);
    locks.set(m.p, [c.uid, now + 4000]); return r({ acquired: true });
  }
  r({ err: 'invalid_argument' });
}

// ---------- the game's files ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const page = () => fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<html\b/, '<html data-host="meta-manor-host"');
const server = http.createServer((req, res) => {
  let u; try { u = new URL(req.url, 'http://x').pathname; } catch { res.writeHead(400); return res.end(); }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  if (u === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  if (u === '/' || u === '/index.html') {
    let body; try { body = page(); } catch { res.writeHead(500); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES['.html'], 'cache-control': 'no-cache' }); return res.end(req.method === 'HEAD' ? undefined : body);
  }
  const m = /^\/js\/([A-Za-z0-9_-]+\.js)$/.exec(u);
  if (!m) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
  fs.readFile(path.join(ROOT, 'js', m[1]), (e, body) => {
    if (e) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not found'); }
    res.writeHead(200, { 'content-type': TYPES['.js'], 'cache-control': 'no-cache' }); res.end(req.method === 'HEAD' ? undefined : body);
  });
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: MAX_MSG });
let nextPeer = 0;
wss.on('connection', (ws, req) => {
  // only the game's own page may open the live connection
  const o = req.headers.origin; if (o) { try { if (new URL(o).host !== req.headers.host) return ws.close(); } catch { return ws.close(); } }
  if (clients.size >= MAX_PEERS) return ws.close(1013);
  const c = { ws, uid: null, owner: false, peer: 'p' + (++nextPeer).toString(36) + crypto.randomBytes(3).toString('hex'), subs: new Map(), pres: undefined, alive: true, n: 0 };
  clients.add(c);
  ws.on('pong', () => { c.alive = true; });
  ws.on('message', (raw, bin) => {
    if (bin || ++c.n > 400) return ws.close(1008);      // n is reset every few seconds below
    let m; try { m = JSON.parse(raw.toString()); } catch { return; }
    if (m && typeof m === 'object') try { handle(c, m); } catch (e) { console.error('Message failed:', e); }
  });
  ws.on('close', () => { clients.delete(c); fresh.delete(c.peer); if (c.uid) gone.add(c.peer); });
  ws.on('error', () => {});
});
setInterval(() => { for (const c of clients) c.n = 0; }, 5000).unref();
setInterval(() => { for (const c of clients) { if (!c.alive) { c.ws.terminate(); continue; } c.alive = false; try { c.ws.ping(); } catch {} } }, 30000).unref();

server.listen(PORT, () => console.log(`Meta Manor is running on port ${PORT}; saved data in ${DATA_FILE}`));
