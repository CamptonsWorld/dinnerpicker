// Plays full brackets with two real browsers. Run `npm run dev` first.
const { chromium } = require("playwright");
const B = process.env.URL || "http://localhost:8799", OUT = process.env.SHOTS;
(async () => {
  const b = await chromium.launch(), errs = [];
  const mk = async o => { const p = await (await b.newContext(o)).newPage(); p.on("pageerror", e => errs.push(e.message)); return p; };
  const a = await mk({ viewport: { width: 1280, height: 800 } }), c = await mk({ viewport: { width: 390, height: 844 } });
  const shot = (p, n) => OUT && p.screenshot({ path: `${OUT}/${n}.png` });
  await a.goto(B); await shot(a, "home"); await a.click("#go button");
  await a.fill("#nm", "Campton"); await a.click("#nf button"); await a.waitForSelector(".lob");
  await c.goto(a.url()); await c.fill("#nm", "Friend"); await c.click("#nf button"); await c.waitForSelector(".lob");
  await a.fill("#add", "half typed"); await c.click("[data-mode=fast]");
  await a.waitForSelector("[data-mode=fast][aria-pressed=true]");
  if (await a.inputValue("#add") !== "half typed") throw "typing lost";
  await a.fill("#add", "<b>Nonna's</b>"); await a.click("#af button"); await a.waitForSelector("[data-rm]");
  await shot(a, "lobby"); await shot(c, "lobby-m");
  const go = async (label, n) => {
    for (let i = 0; i < n; i++) {
      await a.waitForSelector(".side:not([disabled])", { timeout: 9000 }); await c.waitForSelector(".side:not([disabled])");
      if (i === 0 && label) { await shot(a, label); await shot(c, label + "-m"); await a.click("[data-do=dbl]"); }
      if (i === 1) { await a.click("[data-do=veto]"); await a.click("[data-side='0']"); }
      else { await a.click("[data-side='0']"); await c.waitForSelector(".who .in"); await c.click(`[data-side='${i === 0 ? 1 : i % 2}']`); }
      await a.waitForSelector(".side.win"); await c.waitForSelector(".side.win");
      const t = await a.textContent(".mid"), t2 = await c.textContent(".mid"); if (t !== t2) throw "views differ";
      console.log(i, t, "|", await a.textContent(".foot"));
      if (i === 0 && label) { await a.waitForTimeout(600); await shot(a, label + "-res"); await shot(c, label + "-res-m"); }
    }
    await a.waitForSelector(".done", { timeout: 9000 }); await c.waitForSelector(".done");
  };
  await a.click("[data-t=start]"); await go("play", 7);
  const w = await a.textContent("h1"); if (w !== await c.textContent("h1")) throw "winners differ";
  if (await a.$(".pick")) { await c.click(".pick"); await a.waitForSelector(".pick .dot"); }
  await shot(a, "done"); await shot(c, "done-m"); console.log("winner", w);
  await c.click("[data-t=rematch]"); await go("", 7);
  await a.click("[data-t=fresh]"); await a.waitForSelector(".arena");
  await a.click("[data-side='1']"); await a.click("[data-t=force]"); await a.waitForSelector(".win");
  await c.reload(); await c.waitForSelector(".arena");
  await a.click("[data-do=bracket]"); await shot(a, "bracket"); await a.click("dialog [data-t=lobby]"); await c.waitForSelector(".lob");
  for (const p of [a, c]) if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw "sideways scroll";
  console.log("errors", errs); await b.close(); if (errs.length) process.exit(1); console.log("PASS");
})().catch(e => { console.error("FAIL", e); process.exit(1); });
