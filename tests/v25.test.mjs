// Undava 2.5.0 — import din Markdown + temă cu contrast ridicat pentru proiector. Rulare: node tests/v25.test.mjs
// (PW_ROOT = playwright/package.json, CHROMIUM_PATH opțional, FFF_AXE = axe.min.js)
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path"; import fs from "fs";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const here = path.dirname(fileURLToPath(import.meta.url)); const URL_ = "file://" + path.resolve(here, "../index.html");
const AXE = process.env.FFF_AXE || process.env.AXE_PATH;
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log("  ok   " + n); } else { bad++; console.log("  FAIL " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : "")); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const ctx = await b.newContext({viewport: {width: 1280, height: 800}, acceptDownloads: true}); const reqs = [];
await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on("pageerror", e => errs.push(String(e)));
await p.goto(URL_); await p.waitForTimeout(900);

// ── șablonul Markdown, descărcat din aplicație, se reimportă fără pierderi
await p.evaluate(() => { state.screen = "import"; if (typeof render === "function") render(); }); await p.waitForTimeout(200);
await p.evaluate(() => document.querySelectorAll("details.json-doc").forEach(d => d.open = true));
const tplBtn = await p.locator('[data-action="dlmd"]').count();
check("buton „șablon Markdown” în ecranul de import", tplBtn === 1, tplBtn);
const [dl] = await Promise.all([p.waitForEvent("download"), p.click('[data-action="dlmd"]')]);
const tpl = fs.readFileSync(await dl.path(), "utf8");
check("șablonul se numește quiz-template.md", dl.suggestedFilename() === "quiz-template.md");
const n0 = await p.evaluate(() => state.quizzes.length);
await p.evaluate(t => tryImport(t, "quiz-template.md"), tpl); await p.waitForTimeout(150);
const r = await p.evaluate(n0 => { const q = state.quizzes[state.quizzes.length - 1]; return {added: state.quizzes.length - n0, title: q.title, desc: q.desc, qs: q.questions.map(x => ({type: x.type, text: x.text, time: x.time, ans: x.answers.map(a => a.text + (a.correct ? "*" : "")), explain: x.explain, tol: x.tol}))}; }, n0);
check("un quiz adăugat, titlul din #", r.added === 1 && r.title === "Titlul quiz-ului", r);
check("4 întrebări: quiz, tf, type, num", r.qs.map(x => x.type).join() === "quiz,tf,type,num", r.qs.map(x => x.type));
check("quiz: 1 corectă + 3 greșite, timp 20, explicație", r.qs[0].ans.join() === "Paris*,Lyon,Marsilia,Nisa" && r.qs[0].time === 20 && r.qs[0].explain === "Paris este capitala Franței.", r.qs[0]);
check("tf: Adevărat corect", r.qs[1].ans.join() === "Adevărat*,Fals", r.qs[1].ans);
check("type: 2 variante acceptate", r.qs[2].ans.join() === "Luna*,Luna Pământului*", r.qs[2].ans);
check("num: 365", r.qs[3].ans.join() === "365*" && r.qs[3].tol === 0, r.qs[3]);
check("descrierea din textul de sub titlu", /descriere scurtă/.test(r.desc), r.desc);

// ── cazuri: inferență de tip, intrări invalide sărite, ostil
const t2 = ["# Mix", "", "## Fără răspunsuri", "", "## Doar corecte (type)", "- [x] a", "## Doar greșite", "- [ ] x", "- [ ] y", "## 2+2?", "- [x] 4", "- [ ] 5", "## Rotund?", "- [x] da", "- [ ] nu", "## Timp invalid", "timp: 17", "puncte: 2000", "- [x] ok", "- [ ] no"].join("\n");
const m = await p.evaluate(t => { const x = mdToRaw(t, "mix.md"); return {skipped: x.skipped, qs: x.raw.questions.map(q => [q.type, q.time || 0, q.points || 0])}; }, t2);
check("Markdown: 2 sărite (fără răspunsuri, doar greșite)", m.skipped === 2, m);
check("tipuri deduse: type, quiz, tf, quiz", m.qs.map(x => x[0]).join() === "type,quiz,tf,quiz", m.qs);
check("timp invalid (17) ignorat, puncte 2000 păstrate", m.qs[3][1] === 0 && m.qs[3][2] === 2000, m.qs[3]);
const bad1 = await p.evaluate(() => { const before = state.quizzes.length; tryImport("# Gol\n\nfără întrebări\n- doar o listă", "x.md"); return state.quizzes.length - before; });
check("Markdown fără întrebări valide: nu adaugă nimic", bad1 === 0);
const huge = "# Mare\n" + Array.from({length: 400}, (_, i) => "## Î" + i + "\n- [x] a\n- [ ] b\n").join("");
const hn = await p.evaluate(t => { const before = state.quizzes.length; const t0 = performance.now(); tryImport(t, "mare.md"); return {n: state.quizzes[state.quizzes.length - 1].questions.length, ms: performance.now() - t0, added: state.quizzes.length - before}; }, huge);
check("400 de întrebări → limitate la 100, rapid", hn.n === 100 && hn.added === 1 && hn.ms < 2000, hn);
const csvStill = await p.evaluate(() => { const before = state.quizzes.length; tryImport("tip;întrebare;corect;greșit1;greșit2;greșit3;explicație\nunic;Q?;A;B;C;D;e", "x.csv"); return state.quizzes.length - before; });
check("CSV-ul încă se importă", csvStill === 1);
const jsonStill = await p.evaluate(() => { const before = state.quizzes.length; tryImport(JSON.stringify({title: "J", questions: [{type: "tf", text: "t", answers: [{text: "A", correct: true}, {text: "F", correct: false}]}]}), "j.json"); return state.quizzes.length - before; });
check("JSON-ul încă se importă", jsonStill === 1);
check("input-ul de fișier acceptă .md", await p.evaluate(() => /\.md/.test(document.getElementById("filein") ? document.getElementById("filein").accept : "") || /\.md/.test(document.documentElement.innerHTML.match(/id="filein"[^>]*/)?.[0] || "")) || (await p.content()).includes(".md,.markdown"));

// ── contrast ridicat: setare, persistență, raport de contrast, tastatură
await p.evaluate(() => { state.screen = "home"; state.modal = "settings"; render(); }); await p.waitForTimeout(150);
const sw = p.locator('[data-action="hc"]');
check("comutator „contrast ridicat” în Setări, cu rol switch", await sw.count() === 1 && await sw.getAttribute("role") === "switch");
await sw.focus(); await p.keyboard.press("Enter"); await p.waitForTimeout(150);
check("Enter pe comutator activează clasa html.hc", await p.evaluate(() => document.documentElement.classList.contains("hc") && state.hc === true));
check("aria-checked=true după activare", await p.locator('[data-action="hc"]').getAttribute("aria-checked") === "true");
check("persistă în localStorage", await p.evaluate(() => /"hc":true/.test(localStorage.getItem(STORE_KEY) || "")));
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
const ratio = (a, b2) => { const x = lum(a), y = lum(b2); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const cols = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); const rgb = h => { const e = document.createElement("i"); e.style.color = h.trim(); document.body.appendChild(e); const c = getComputedStyle(e).color.match(/\d+/g).map(Number); e.remove(); return c; }; return {c: ["--c1", "--c2", "--c3", "--c4"].map(k => rgb(cs.getPropertyValue(k))), text: rgb(cs.getPropertyValue("--text")), ink: rgb(cs.getPropertyValue("--ink")), accent: rgb(cs.getPropertyValue("--accent"))}; });
const rs = cols.c.map(c => ratio(c, [255, 255, 255]));
check("culorile de răspuns vs alb ≥ 7:1 (" + rs.map(x => x.toFixed(1)).join(", ") + ")", rs.every(x => x >= 7), rs);
check("text alb pe negru ≥ 21:1", ratio(cols.text, cols.ink) >= 20.9);
check("accent pe negru ≥ 7:1", ratio(cols.accent, cols.ink) >= 7);
if (AXE) {
  for (const scr of ["home", "library"]) {
    await p.evaluate(s => { state.modal = null; state.screen = s; render(); }, scr); await p.waitForTimeout(200);
    await p.evaluate(fs.readFileSync(AXE, "utf8") + "\n;0");
    const ax = await p.evaluate(async () => (await window.axe.run(document, {resultTypes: ["violations"]})).violations.map(v => v.id + ":" + v.nodes.length));
    check("axe 0 violări cu hc, ecran " + scr, ax.length === 0, ax);
  }
} else console.log("  (omis) axe: setează FFF_AXE");
await p.evaluate(() => { state.screen = "home"; state.modal = "settings"; render(); }); await p.waitForTimeout(100);
await p.click('[data-action="hc"]');
check("a doua apăsare dezactivează", await p.evaluate(() => !document.documentElement.classList.contains("hc") && state.hc === false));
check("nicio cerere de rețea", reqs.length === 0, reqs);
check("niciun pageerror", errs.length === 0, errs);
await b.close(); console.log(`\nUndava 2.5.0: ${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
