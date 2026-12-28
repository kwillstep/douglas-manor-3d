// Meta Manor's own server. It serves the game, keeps one live room for everyone who is playing,
// and stores saved data (player cards, handles, games, suggestion notes, profiles) in one JSON file.
// It speaks the protocol in js/host.js.
//
// Settings (environment variables):
//   PORT       port to listen on (default 8080)
//   DATA_DIR   folder for the saved-data file (default ./data); must be on a disk that survives restarts
//   OWNER_KEY  secret for the owner. Open the site once as https://your-site/?owner=THE_KEY on your own
//              device and that device is the owner from then on (can read the suggestion boxes and open the admin panel).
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

// ---------- usage counts, bans and resets (kept under admin/, which no player can read) ----------
const START = Date.now(), VER = (process.env.RENDER_GIT_COMMIT || '').slice(0, 7) || 'local';
const keep = (k, d) => { let v = docs.get(k); if (!v || typeof v !== 'object') { v = d; docs.set(k, v); } return v; };
const stats = keep('admin/stats', { days: {}, seen: {} }), bans = keep('admin/bans', {}), wipes = keep('admin/wipes', {});
const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' });
function today() {
  const k = dayFmt.format(new Date()); let d = stats.days[k];
  if (!d) { d = stats.days[k] = { u: {}, n: 0, pk: 0, g: {} }; const ks = Object.keys(stats.days).sort(); while (ks.length > 60) delete stats.days[ks.shift()]; }
  return d;
}

// ---------- passwords: optional, so one player can be used on several devices ----------
// Only a salted scrypt hash is kept. A device that has logged in holds a random link key; the server keeps that key's hash.
const authDb = keep('admin/auth', {}), links = keep('admin/links', {}), fails = new Map();
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const hashPw = (pw, salt) => new Promise((ok, no) => crypto.scrypt(pw, salt, 32, (e, k) => e ? no(e) : ok(k.toString('hex'))));
const okPw = p => typeof p === 'string' && p.length >= 6 && p.length <= 64;
async function setPw(uid, pw) { const salt = crypto.randomBytes(16).toString('hex'); authDb[uid] = { salt, hash: await hashPw(pw, salt) }; dirty = true; }
const unlink = uid => { for (const k in links) if (links[k] === uid) delete links[k]; dirty = true; for (const o of clients) if (o.linked && o.uid === uid) o.ws.close(); };
function auth(c, m) {
  if (typeof m.i !== 'number') return;
  const r = o => send(c, { t: 'r', i: m.i, ...o });
  if (m.op === 'state') return r({ data: { has: !!authDb[c.uid], linked: !!c.linked } });
  if (m.op === 'set') { if (!okPw(m.pw)) return r({ err: 'invalid_argument' }); return setPw(c.uid, m.pw).then(() => r({ data: true }), () => r({ err: 'internal' })); }
  if (m.op === 'logout') { if (typeof m.link === 'string') { delete links[sha(m.link)]; dirty = true; } return r({ data: true }); }
  if (m.op === 'login') {
    const low = String(m.h || '').trim().toLowerCase().replace(/\s+/g, '_'), now = Date.now(), f = fails.get(low) || [0, 0];
    if (now - (c.la || 0) < 1500 || f[1] > now) return r({ err: 'resource_exhausted' });
    c.la = now;
    // the handle's own record first, then any player card that carries the same handle (older players can have a card the handle record does not point at)
    const hd = split('handles/' + low) ? docs.get('handles/' + low) : null, cand = new Set();
    if (hd && hd.by) cand.add(hd.by);
    for (const id of cardIds()) { const v = docs.get('cards/' + id); if (v && String(v.h || '').trim().toLowerCase().replace(/\s+/g, '_') === low) cand.add(id); }
    const list = [...cand].filter(u => authDb[u]);
    const bad = () => { f[0]++; if (f[0] >= 8) { f[0] = 0; f[1] = now + 15 * 60000; } fails.set(low, f); if (fails.size > 5000) fails.clear(); r({ err: 'permission_denied' }); };
    if (!list.length || !okPw(m.pw)) return bad();
    return (async () => {
      for (const uid of list) { const a = authDb[uid], h = await hashPw(m.pw, a.salt);
        if (h.length !== a.hash.length || !crypto.timingSafeEqual(Buffer.from(h), Buffer.from(a.hash))) continue;
        if (bans[uid]) return r({ err: 'permission_denied' });
        fails.delete(low); const L = crypto.randomBytes(24).toString('hex'); links[sha(L)] = uid; dirty = true; return r({ data: { link: L } }); }
      bad();
    })().catch(() => r({ err: 'internal' }));
  }
  r({ err: 'invalid_argument' });
}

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
const online = () => { let n = 0; for (const c of clients) if (c.uid) n++; return n; };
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
    let badLink = false; if (typeof m.link === 'string') { const u = /^[a-f0-9]{48}$/.test(m.link) && links[sha(m.link)]; if (u) { c.uid = u; c.linked = true; } else badLink = true; }
    if (bans[c.uid] && !c.owner) { c.uid = null; send(c, { t: 'banned' }); return c.ws.close(); }
    send(c, { t: 'hello', uid: c.uid, peer: c.peer, owner: c.owner, ver: VER, wipe: wipes[c.uid] || 0, link: badLink ? false : undefined });
    { const d = today(); d.u[c.uid] = 1; d.pk = Math.max(d.pk, online()); stats.seen[c.uid] = Date.now(); dirty = true; }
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
  if (m.t === 'ev') { const now = Date.now(); if (typeof m.k === 'string' && /^[a-z]{1,12}$/.test(m.k) && now - (c.ev || 0) > 3000) { c.ev = now; const d = today(); d.g[m.k] = (d.g[m.k] || 0) + 1; ((d.gu ??= {})[m.k] ??= {})[c.uid] = 1; (stats.tot ??= {})[m.k] = (stats.tot[m.k] || 0) + 1; dirty = true; } return; }
  if (m.t === 'adm') return admin(c, m);
  if (m.t === 'auth') return auth(c, m);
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
    if (cur === undefined && s[0] === 'cards') today().n++;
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

// ---------- the owner's admin panel ----------
const BOARDS = {
  darts: [['dr', 'dg', 'dw', 'db'], ['dr', 'dg', 'dw', 'db']], chess: [['cr', 'cg', 'cw', 'cb'], ['cr', 'cg', 'cw', 'cb']],
  words: [['wr', 'wg', 'ww', 'wb', 'wh'], ['wr', 'wg', 'ww', 'wb', 'wh']], tennis: [['tnr', 'tng', 'tw', 'tp', 'tl'], ['tnr', 'tng', 'tw', 'tp', 'tl']],
  sailing: [['sail', 'rg', 'rp', 'rw'], ['sail', 'rg', 'rp', 'rw']], eggs: [['sp', 'ca'], ['splats', 'caught']], dibble: [['dds', 'ddg', 'ddb', 'ddw'], ['dds', 'ddg', 'ddb', 'ddw']],
};
const put = (p, v) => { if (v === undefined) docs.delete(p); else docs.set(p, v); dirty = true; changed(p, p.split('/'), v); };
// after the owner changes a player's saved data, that player's device drops its own copy and loads the server's
const wipe = uid => { const t = Date.now(); wipes[uid] = t; dirty = true; for (const o of clients) if (o.uid === uid) send(o, { t: 'reload', wipe: t }); };
const both = (uid, f) => { for (const p of ['cards/' + uid, 'data/users/' + uid + '/profile']) { const v = docs.get(p); if (v && typeof v === 'object') { f(v, p.startsWith('cards/')); put(p, v); } } wipe(uid); };
const cardIds = () => [...docs.keys()].filter(k => k.startsWith('cards/') && !k.includes('/', 6)).map(k => k.slice(6));
function admin(c, m) {
  if (typeof m.i !== 'number') return;
  const r = o => send(c, { t: 'r', i: m.i, ...o });
  if (!c.owner) return r({ err: 'permission_denied' });
  const uid = typeof m.uid === 'string' && SEG.test(m.uid) ? m.uid : null, on = new Set(); for (const o of clients) if (o.uid) on.add(o.uid);
  if (m.op === 'stats') {
    today(); const days = Object.keys(stats.days).sort().slice(-14).reverse().map(k => { const d = stats.days[k]; return { d: k, u: Object.keys(d.u).length, n: d.n, pk: d.pk, g: d.g }; });
    const who = {}; for (const k of Object.keys(stats.days).sort().slice(-14)) for (const [g, us] of Object.entries(stats.days[k].gu || {})) for (const u in us) (who[g] ??= new Set()).add(u);
    return r({ data: { online: on.size, signups: cardIds().length, days, tot: stats.tot || {}, who: Object.fromEntries(Object.entries(who).map(([g, s]) => [g, s.size])), ver: VER, start: START, mb: Math.round(process.memoryUsage().rss / 1048576), bans: Object.keys(bans).length } });
  }
  if (m.op === 'players') return r({ data: cardIds().map(id => { const v = docs.get('cards/' + id) || {}; return { uid: id, pw: !!authDb[id], h: String(v.h || '').slice(0, 16), seen: stats.seen[id] || 0, on: on.has(id), ban: !!bans[id], tm: v.sb && v.sb.tm || 0, ps: v.sb && v.sb.ps || 0 }; }).concat(Object.keys(bans).filter(id => !docs.has('cards/' + id)).map(id => ({ uid: id, h: '(removed player)', seen: stats.seen[id] || 0, on: false, ban: true, tm: 0, ps: 0 }))) });
  if (m.op === 'note') { for (const o of clients) if (o.uid && o !== c) send(o, { t: 'note' }); return r({ data: on.size - 1 }); }
  if (m.op === 'handle') { const p = 'handles/' + String(m.name || '').toLowerCase().replace(/ /g, '_'); if (!split(p)) return r({ err: 'invalid_argument' }); const had = docs.has(p); if (had) put(p, undefined); return r({ data: had }); }
  if (m.op === 'reset') {
    const b = m.board, ids = uid ? [uid] : cardIds(); if (b !== 'softball' && b !== 'league' && !BOARDS[b]) return r({ err: 'invalid_argument' });
    for (const id of ids) both(id, (v, card) => {
      if (b === 'softball' || b === 'league') { const s = v.sb; if (s && typeof s === 'object') { if (b === 'softball') { s.ab = 0; s.h = 0; s.hr = 0; s.bb = 0; s.fb = 0; } else { s.gr = []; s.ss = 0; } s.t = Date.now(); } }
      else for (const k of BOARDS[b][card ? 0 : 1]) delete v[k];
    });
    return r({ data: ids.length });
  }
  if (m.op === 'season') { const t = Date.now(); let n = 0; for (const id of cardIds()) { const v = docs.get('cards/' + id); if (v && v.sb && v.sb.tm) { both(id, x => { if (x.sb && typeof x.sb === 'object') { x.sb.ss = t; x.sb.t = t; } }); n++; } } return r({ data: n }); }
  if (!uid) return r({ err: 'invalid_argument' });
  if (m.op === 'pwset') { if (!okPw(m.pw)) return r({ err: 'invalid_argument' }); unlink(uid); return setPw(uid, m.pw).then(() => r({ data: true }), () => r({ err: 'internal' })); }
  if (m.op === 'ban') { if (m.on) { bans[uid] = Date.now(); for (const o of clients) if (o.uid === uid && !o.owner) { send(o, { t: 'banned' }); o.ws.close(); } } else delete bans[uid]; dirty = true; return r({ data: !!m.on }); }
  if (m.op === 'remove') {
    for (const k of [...docs.keys()]) { if (k === 'cards/' + uid || k === 'ideas/' + uid || k.startsWith('data/users/' + uid + '/')) put(k, undefined); else if (k.startsWith('handles/')) { const v = docs.get(k); if (v && v.by === uid) put(k, undefined); } }
    delete authDb[uid]; unlink(uid); wipe(uid); return r({ data: true });
  }
  if (m.op === 'sbset') {
    const tm = m.tm | 0, ps = m.ps | 0; if (tm < 0 || tm > 6 || ps < 0 || ps > 7) return r({ err: 'invalid_argument' });
    if (tm) for (const id of cardIds()) { const v = docs.get('cards/' + id); if (id !== uid && v && v.sb && v.sb.tm === tm && v.sb.ps === ps) return r({ err: 'already_exists' }); }
    both(uid, v => { if (!v.sb || typeof v.sb !== 'object') v.sb = {}; v.sb.tm = tm; v.sb.ps = ps; v.sb.jt = 1; v.sb.t = Date.now(); }); return r({ data: true });
  }
  r({ err: 'invalid_argument' });
}

// ---------- the game's files ----------
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
// link previews (iMessage, WhatsApp and the like) need the picture's full address, so it is filled in from the address the page was asked for
const page = host => fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<html\b/, '<html data-host="meta-manor-host"').replace(/content="og\.jpg"/g, /^[A-Za-z0-9.:-]{1,100}$/.test(host || '') ? `content="https://${host}/og.jpg"` : 'content="/og.jpg"');
const server = http.createServer((req, res) => {
  let u; try { u = new URL(req.url, 'http://x').pathname; } catch { res.writeHead(400); return res.end(); }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  if (u === '/healthz') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  if (u === '/' || u === '/index.html') {
    let body; try { body = page(req.headers.host); } catch { res.writeHead(500); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES['.html'], 'cache-control': 'no-cache' }); return res.end(req.method === 'HEAD' ? undefined : body);
  }
  if (u === '/og.jpg') return fs.readFile(path.join(ROOT, 'og.jpg'), (e, body) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=3600' }); res.end(req.method === 'HEAD' ? undefined : body); });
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
