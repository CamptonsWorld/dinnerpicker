import { DurableObject } from "cloudflare:workers";
import { FOODS } from "./foods.js";
import { WATCH } from "./watch.js";
import page from "./page.html";

const ITEMS = { ...FOODS, ...WATCH };
const POOLS = { mix: ["mix"], fast: ["fast"], home: ["home"], sweet: ["sweet"], any: ["film", "tv"], film: ["film"], tv: ["tv"], binge: ["binge"] };
const MODES = Object.keys(POOLS), isWatch = m => MODES.indexOf(m) > 3;
const MAX_PLAYERS = 8, MAX_CUSTOM = 6, REVEAL_MS = 2800, KEEP_MS = 30 * 864e5;
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);
const rnd = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    ctx.blockConcurrencyWhile(async () => {
      this.s = (await ctx.storage.get("s")) || { phase: "lobby", mode: "mix", size: 8, players: {}, n: 0, game: 0, rounds: [], r: 0, m: 0, votes: {}, result: null, custom: {}, wins: [], seen: [] };
    });
  }
  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({});
    server.send(this.view(null));
    return new Response(null, { status: 101, webSocket: client });
  }
  pidOf(ws) { return ws.deserializeAttachment()?.pid; }
  online(except) { return new Set(this.ctx.getWebSockets().filter(w => w !== except && w.readyState === 1).map(w => this.pidOf(w)).filter(Boolean)); }
  key() { const s = this.s; return `${s.game}-${s.r}-${s.m}`; }
  pair() { const s = this.s; return s.rounds[s.r].slice(s.m * 2, s.m * 2 + 2); }

  view(pid, on = this.online()) {
    const s = this.s, me = s.players[pid];
    return JSON.stringify({
      phase: s.phase, mode: s.mode, size: s.size, rounds: s.rounds, r: s.r, m: s.m, key: this.key(), custom: s.custom, wins: s.wins, last: s.last || {}, result: s.result,
      players: Object.entries(s.players).map(([p, x]) => ({ n: x.n, name: x.name, on: on.has(p), voted: !!s.votes[p], order: x.order ?? null })),
      me: me ? { n: me.n, doubles: me.doubles, veto: me.veto, vote: s.votes[pid] || null } : null,
    });
  }
  async sync(except) {
    await this.ctx.storage.put("s", this.s);
    const on = this.online(except);
    for (const w of this.ctx.getWebSockets()) if (w !== except) try { w.send(this.view(this.pidOf(w), on)); } catch {}
  }

  start(ids) {
    const s = this.s;
    Object.assign(s, { phase: "play", rounds: [ids], r: 0, m: 0, votes: {}, result: null });
    s.game++;
    for (const p of Object.values(s.players)) Object.assign(p, { doubles: 2, veto: 1, order: null });
  }
  writeIns() { const s = this.s; return Object.keys(s.custom).filter(c => !!s.custom[c].watch === isWatch(s.mode)); }
  draw() {
    const s = this.s, mine = shuffle(this.writeIns()).slice(0, s.size);
    const pool = shuffle(Object.keys(ITEMS).filter(f => POOLS[s.mode].includes(ITEMS[f].mode)));
    const fresh = pool.filter(f => !s.seen.includes(f)), rest = pool.filter(f => s.seen.includes(f));
    const house = [...fresh, ...rest].slice(0, s.size - mine.length);
    s.seen = house;
    this.start(shuffle([...mine, ...house]));
  }
  resolve(veto) {
    const s = this.s, tally = [0, 0];
    for (const v of Object.values(s.votes)) tally[v.side] += v.double ? 2 : 1;
    const coin = !veto && tally[0] === tally[1];
    const side = veto ? 1 - veto.side : coin ? rnd(2) : tally[1] > tally[0] ? 1 : 0;
    for (const [p, v] of Object.entries(s.votes)) if (v.double && !veto && s.players[p]) s.players[p].doubles--;
    s.result = { side, coin, tally, veto: veto ? veto.by : null, at: Date.now(), votes: Object.entries(s.votes).map(([p, v]) => ({ n: s.players[p]?.n, side: v.side, double: v.double })) };
  }
  advance() {
    const s = this.s, win = this.pair()[s.result.side];
    (s.rounds[s.r + 1] ||= []).push(win);
    s.votes = {}; s.result = null;
    if (s.rounds[s.r].length === 2) { const { name } = ITEMS[win] || s.custom[win]; s.phase = "done"; s.wins = [name, ...s.wins].slice(0, 8); s.last = { ...s.last, [isWatch(s.mode) ? "watch" : "dinner"]: name }; return; }
    if (++s.m * 2 >= s.rounds[s.r].length) { s.r++; s.m = 0; }
  }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 600) return;
    let d; try { d = JSON.parse(raw); } catch { return; }
    const s = this.s;
    if (d?.t === "join") {
      const pid = clean(d.pid, 40), name = clean(d.name, 16);
      if (pid.length < 12 || !name) return;
      if (!s.players[pid]) {
        if (Object.keys(s.players).length >= MAX_PLAYERS) {
          const on = this.online(), gone = Object.keys(s.players).find(p => !on.has(p));
          if (!gone) return ws.send(JSON.stringify({ error: "This room is full (8 players)." }));
          delete s.players[gone]; delete s.votes[gone];
        }
        s.players[pid] = { n: s.n++, doubles: 2, veto: 1, order: null };
      }
      s.players[pid].name = name;
      ws.serializeAttachment({ pid });
      await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
      return this.sync();
    }
    const pid = this.pidOf(ws), me = s.players[pid];
    if (!me) return;
    const voting = s.phase === "play" && !s.result && d.k === this.key();
    if (d.t === "setup" && s.phase === "lobby") {
      if (MODES.includes(d.mode)) s.mode = d.mode;
      if ([4, 8, 16].includes(d.size)) s.size = d.size;
    } else if (d.t === "add" && s.phase === "lobby") {
      const name = clean(d.name, 28);
      if (!name || this.writeIns().length >= MAX_CUSTOM) return;
      s.custom["c" + s.n++] = { name, watch: isWatch(s.mode) };
    } else if (d.t === "remove" && s.phase === "lobby") delete s.custom[d.id];
    else if (d.t === "start" && s.phase === "lobby") this.draw();
    else if (d.t === "vote" && voting && (d.side === 0 || d.side === 1)) {
      s.votes[pid] = { side: d.side, double: !!d.double && me.doubles > 0 };
      if ([...this.online()].every(p => s.votes[p] || !s.players[p])) this.resolve();
    } else if (d.t === "veto" && voting && me.veto > 0 && s.rounds[s.r].length > 2 && (d.side === 0 || d.side === 1)) {
      me.veto = 0; this.resolve({ side: d.side, by: me.n });
    } else if (d.t === "force" && voting && s.votes[pid]) this.resolve();
    else if (d.t === "next" && s.phase === "play" && s.result && d.k === this.key() && Date.now() - s.result.at >= REVEAL_MS) this.advance();
    else if (d.t === "order" && s.phase === "done" && [0, 1, 2].includes(d.i)) me.order = me.order === d.i ? null : d.i;
    else if (d.t === "rematch" && s.phase === "done") this.start(shuffle(s.rounds[0]));
    else if (d.t === "fresh" && s.phase === "done") this.draw();
    else if (d.t === "lobby" && s.phase !== "lobby") Object.assign(s, { phase: "lobby", mode: MODES.includes(d.mode) ? d.mode : s.mode, rounds: [], r: 0, m: 0, votes: {}, result: null });
    else return;
    return this.sync();
  }
  async webSocketClose(ws) { try { ws.close(); } catch {} await this.sync(ws); }
  async webSocketError(ws) { await this.sync(ws); }
  async alarm() {
    if (this.ctx.getWebSockets().length) return this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
    await this.ctx.storage.deleteAll();
  }
}

const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
const credits = () => `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Photo credits</title><body style="font:16px/1.6 system-ui;max-width:40rem;margin:2rem auto;padding:0 16px"><h1>Photo credits</h1><p>Every food photo comes from Wikimedia Commons. Each link shows the photographer and license.</p><ul>${Object.values(FOODS).map(f => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.file)}">${esc(f.name)}</a></li>`).join("")}</ul><h2>Posters</h2><p>Show posters and details come from <a href="https://www.tvmaze.com">TVmaze</a> (CC BY-SA). Movie posters come from Wikipedia. Posters belong to their studios and are used to identify each title.</p><p>Restaurant names belong to their owners. This site isn't affiliated with any of them.</p>`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url), ws = url.pathname.match(/^\/ws\/([A-Z]{5})$/);
    if (ws) {
      if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected a websocket", { status: 426 });
      const from = req.headers.get("Origin");
      if (from && new URL(from).host !== url.host) return new Response("Wrong origin", { status: 403 });
      return env.ROOMS.get(env.ROOMS.idFromName(ws[1])).fetch(req);
    }
    const headers = { "content-type": "text/html;charset=utf-8", "x-content-type-options": "nosniff", "x-frame-options": "DENY" };
    if (url.pathname === "/credits") return new Response(credits(), { headers });
    if (url.pathname === "/" || /^\/r\/[A-Za-z]{5}$/.test(url.pathname))
      return new Response(page.replace("/*FOODS*/{}", () => JSON.stringify(ITEMS)), { headers });
    return Response.redirect(url.origin + "/", 302);
  },
};
