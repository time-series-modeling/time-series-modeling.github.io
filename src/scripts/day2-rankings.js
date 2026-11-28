import D from "../data/day2-rankings.json";
// Head-to-head page: win rates, Bradley–Terry and Elo from notebook 10's saved outputs.
if (document.querySelector("#figRkBar")) {
const $ = s => document.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
function el(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function txt(p, x, y, s, a = {}) { const t = el("text", { x, y, ...a }, p); t.textContent = s; return t; }
function mk(id, w, h) { const host = $(id); host.innerHTML = ""; return el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img" }, host); }
const lin = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0) * (r1 - r0);
const M = D.models, Wm = D.win, R = D.ratings, n = M.length, idx = Object.fromEntries(M.map((m, i) => [m, i]));
const GC = { fm: "var(--a6)", nn: "var(--a1)", gbm: "var(--a3)", base: "var(--muted)" };
const grp = Object.fromEntries(M.map((m, i) => [m, D.group[i]]));
const pct = v => Math.round(100 * v) + " %";
const pBT = (a, b) => 1 / (1 + Math.pow(10, -(R[a].bradley_terry - R[b].bradley_terry) / 400));
// diverging colour (red below 0.5, blue above), clipped at 0.2 / 0.8 like the notebook
function col(v) {
  const t = Math.max(-1, Math.min(1, (v - 0.5) / 0.3)), a = Math.abs(t);
  const [r, g, b] = t >= 0 ? [33, 102, 172] : [178, 24, 43];
  const mix = (c) => Math.round(247 + (c - 247) * a);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}
const ink = v => Math.abs(v - 0.5) > 0.2 ? "#fff" : "#0f172a";

/* one model against every other */
let pick = "T0gamma_zs_cov";
function drawBar() {
  const i = idx[pick], opp = M.filter(m => m !== pick).sort((a, b) => Wm[i][idx[b]] - Wm[i][idx[a]]);
  const Wd = 820, rh = 22, T = 26, H = T + rh * opp.length + 10, L = 200, Rr = 60, s = mk("#figRkBar", Wd, H);
  const x = lin(0, 1, L, Wd - Rr);
  [0, .25, .5, .75, 1].forEach(v => { el("line", { x1: x(v), x2: x(v), y1: T - 6, y2: H - 6, class: "gl" }, s); txt(s, x(v), T - 10, pct(v), { "text-anchor": "middle" }); });
  opp.forEach((m, k) => {
    const v = Wm[i][idx[m]], y = T + k * rh;
    txt(s, L - 8, y + rh * .68, m, { "text-anchor": "end", style: `fill:${GC[grp[m]]}` });
    el("rect", { x: Math.min(x(v), x(.5)), y: y + 3, width: Math.abs(x(v) - x(.5)), height: rh - 6, fill: col(v) }, s);
    txt(s, v >= .5 ? x(v) + 5 : x(v) - 5, y + rh * .68, v.toFixed(2), { "text-anchor": v >= .5 ? "start" : "end" });
  });
  el("line", { x1: x(.5), x2: x(.5), y1: T - 6, y2: H - 6, stroke: "#0f172a", "stroke-width": 1.2 }, s);
  const wins = opp.filter(m => Wm[i][idx[m]] > .5).length;
  $("#rkBarOut").innerHTML = `<b>${pick}</b> beats ${wins} of ${opp.length} models on more than half the series · average win rate ${R[pick].avg_win_rate.toFixed(3)} · median RMSSE ${R[pick].median_rmsse.toFixed(3)}`;
}
$("#rkPick").value = pick;
$("#rkPick").addEventListener("change", e => { pick = e.target.value; drawBar(); });

/* heatmap */
let topN = 10;
function drawHeat() {
  const ms = M.slice(0, topN), k = ms.length, c = topN > 10 ? 30 : 52, L = 190, T = 150, Wd = L + c * k + 110, H = T + c * k + 10, s = mk("#figRkHeat", Wd, H);
  ms.forEach((a, r) => {
    const lab = txt(s, L - 6, T + r * c + c * .62, a, { "text-anchor": "end", style: `fill:${GC[grp[a]]};cursor:pointer` });
    lab.addEventListener("click", () => { pick = a; $("#rkPick").value = a; drawBar(); $("#h2h").scrollIntoView({ behavior: "smooth" }); });
    const xl = L + r * c + c / 2;
    txt(s, xl, T - 6, a, { transform: `rotate(-55 ${xl} ${T - 6})`, style: `fill:${GC[grp[a]]}` });
    ms.forEach((b, q) => {
      const x = L + q * c, y = T + r * c;
      if (a === b) { el("rect", { x, y, width: c, height: c, fill: "#fff", stroke: "#e2e8f0" }, s); return; }
      const v = Wm[idx[a]][idx[b]];
      const cell = el("rect", { x, y, width: c, height: c, fill: col(v), stroke: "#fff" }, s);
      if (c >= 40) txt(s, x + c / 2, y + c * .6, v.toFixed(2), { "text-anchor": "middle", style: `fill:${ink(v)};font-size:12px;pointer-events:none` });
      const show = () => { $("#rkHeatOut").innerHTML = `<b>${a}</b> beats <b>${b}</b> on ${(100 * v).toFixed(0)} % of series (and loses on ${(100 * (1 - v)).toFixed(0)} %). Bradley–Terry predicts ${(100 * pBT(a, b)).toFixed(0)} %.`; };
      cell.addEventListener("mouseenter", show); cell.addEventListener("click", show);
    });
  });
}
$("#rkN").querySelectorAll("button").forEach(b => b.addEventListener("click", () => { $("#rkN").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); topN = +b.dataset.v; drawHeat(); }));

/* duel calculator + scatter */
function drawDuel() {
  const a = $("#rkA").value, b = $("#rkB").value;
  if (a === b) { $("#rkDuel").innerHTML = "Pick two different models."; drawScatter(); return; }
  const obs = Wm[idx[a]][idx[b]], ra = R[a], rb = R[b], dBT = ra.bradley_terry - rb.bradley_terry, dE = ra.elo - rb.elo;
  const pE = 1 / (1 + Math.pow(10, -dE / 400));
  $("#rkDuel").innerHTML = `Observed: <b>${a}</b> beats ${b} on <b>${(100 * obs).toFixed(0)} %</b> of series<br>` +
    `Bradley–Terry: ${Math.round(ra.bradley_terry)} vs ${Math.round(rb.bradley_terry)} (gap ${dBT > 0 ? "+" : ""}${Math.round(dBT)}) → predicts <b>${(100 * pBT(a, b)).toFixed(0)} %</b><br>` +
    `Elo: ${Math.round(ra.elo)} vs ${Math.round(rb.elo)} (gap ${dE > 0 ? "+" : ""}${Math.round(dE)}) → predicts ${(100 * pE).toFixed(0)} %`;
  drawScatter(a, b);
}
function drawScatter(a, b) {
  const Wd = 520, H = 400, L = 56, Rr = 16, T = 14, B = 46, s = mk("#figRkScatter", Wd, H);
  const x = lin(0, 1, L, Wd - Rr), y = lin(0, 1, H - B, T);
  [0, .25, .5, .75, 1].forEach(v => { el("line", { x1: x(v), x2: x(v), y1: T, y2: H - B, class: "gl" }, s); el("line", { x1: L, x2: Wd - Rr, y1: y(v), y2: y(v), class: "gl" }, s); txt(s, x(v), H - B + 16, pct(v), { "text-anchor": "middle" }); txt(s, L - 6, y(v) + 4, pct(v), { "text-anchor": "end" }); });
  el("line", { x1: x(0), y1: y(0), x2: x(1), y2: y(1), stroke: "#94a3b8", "stroke-dasharray": "4 4" }, s);
  txt(s, (L + Wd) / 2, H - 6, "Bradley–Terry prediction (from the two ratings)", { "text-anchor": "middle" });
  txt(s, 14, (T + H - B) / 2, "observed win rate", { transform: `rotate(-90 14 ${(T + H - B) / 2})`, "text-anchor": "middle" });
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (i === j || Wm[i][j] < .5) continue; // each pair once, from the winner's side
    const on = (M[i] === a && M[j] === b) || (M[i] === b && M[j] === a);
    const d = el("circle", { cx: x(pBT(M[i], M[j])), cy: y(Wm[i][j]), r: on ? 7 : 3.5, fill: on ? "var(--a2)" : "var(--a1)", "fill-opacity": on ? 1 : .45 }, s);
    d.addEventListener("click", () => { $("#rkA").value = M[i]; $("#rkB").value = M[j]; drawDuel(); });
    el("title", {}, d).textContent = `${M[i]} vs ${M[j]}: observed ${Wm[i][j].toFixed(2)}, predicted ${pBT(M[i], M[j]).toFixed(2)}`;
  }
}
$("#rkA").value = "T0gamma_zs_cov"; $("#rkB").value = "LightGBM";
["#rkA", "#rkB"].forEach(id => $(id).addEventListener("change", drawDuel));

/* Elo step */
function drawElo() {
  const ra = +$("#elA").value, rb = +$("#elB").value, K = +$("#elK").value, E = 1 / (1 + Math.pow(10, (rb - ra) / 400));
  const sg = v => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(2);
  $("#elOut").innerHTML = `R<sub>A</sub> = ${ra}, R<sub>B</sub> = ${rb} → A's expected score E<sub>A</sub> = <b>${E.toFixed(2)}</b><br>` +
    `A wins: A ${sg(K * (1 - E))}, B ${sg(-K * (1 - E))}<br>` +
    `Tie: A ${sg(K * (.5 - E))}, B ${sg(-K * (.5 - E))}<br>` +
    `A loses: A ${sg(-K * E)}, B ${sg(K * E)}` + (Math.abs(ra - rb) > 50 ? `<br>The ${E > .5 ? "favourite" : "underdog"} losing moves the ratings ${(E > .5 ? E / (1 - E) : (1 - E) / E).toFixed(1)}× as much as the ${E > .5 ? "favourite" : "underdog"} winning.` : "");
}
["#elA", "#elB", "#elK"].forEach(id => $(id).addEventListener("input", drawElo));

/* table */
const COLS = [["median_rmsse", "Median RMSSE", 1, 3], ["mean_rmsse", "Mean RMSSE", 1, 3], ["avg_win_rate", "Win rate", -1, 3], ["bradley_terry", "Bradley–Terry", -1, 0], ["elo", "Elo", -1, 0]];
let sortK = "bradley_terry";
function drawTable() {
  const c = COLS.find(c => c[0] === sortK), ms = [...M].sort((a, b) => c[2] * (R[a][sortK] - R[b][sortK]));
  const best = Object.fromEntries(COLS.map(([k, , d]) => [k, ms.reduce((z, m) => d * R[m][k] < d * R[z][k] ? m : z)]));
  $("#rkTable").innerHTML = `<table class="mtable num-right"><thead><tr><th>Model</th>${COLS.map(([k, nm]) => `<th><button class="sorth" data-k="${k}">${nm}${k === sortK ? " ↓" : ""}</button></th>`).join("")}</tr></thead><tbody>` +
    ms.map(m => `<tr><td><i class="dot" style="background:${GC[grp[m]]}"></i>${m}</td>${COLS.map(([k, , , dg]) => `<td class="num${best[k] === m ? " best" : ""}">${R[m][k].toFixed(dg)}</td>`).join("")}</tr>`).join("") + "</tbody></table>";
  $("#rkTable").querySelectorAll(".sorth").forEach(b => b.addEventListener("click", () => { sortK = b.dataset.k; drawTable(); }));
}

drawBar(); drawHeat(); drawDuel(); drawElo(); drawTable();
}

/* Bradley–Terry worked example: three models, MM updates step by step */
if (document.querySelector("#btWork")) {
const $ = s => document.querySelector(s);
const N = 10, ML = ["A", "B", "C"], PAIRS = [["A", "B", "#btAB"], ["A", "C", "#btAC"], ["B", "C", "#btBC"]];
const f2 = v => v.toFixed(2), Rt = v => Math.round(1000 + 400 * Math.log10(v));
let w, s, step, last;
function readWins() {
  w = {};
  for (const [a, b, id] of PAIRS) {
    let k = Math.round(+$(id).value); if (!(k >= 0)) k = 0; if (k > N) k = N; $(id).value = k;
    w[a + b] = k; w[b + a] = N - k;
  }
}
const wins = m => ML.filter(o => o !== m).reduce((z, o) => z + w[m + o], 0);
const pred = (m, st) => ML.filter(o => o !== m).reduce((z, o) => z + N * st[m] / (st[m] + st[o]), 0);
function update(st) {
  const raw = {}; ML.forEach(m => raw[m] = st[m] * wins(m) / pred(m, st));
  const g = Math.cbrt(raw.A * raw.B * raw.C), out = {}; ML.forEach(m => out[m] = raw[m] / g);
  return { raw, g, out };
}
function reset() { readWins(); s = { A: 1, B: 1, C: 1 }; step = 0; last = null; draw(); }
function next() {
  if (ML.some(m => wins(m) === 0 || wins(m) === 2 * N)) return;
  last = { before: { ...s }, ...update(s) }; s = last.out; step++; draw();
}
function draw() {
  $("#btWins").innerHTML = ML.map(m => `${m}: <b>${wins(m)}</b> wins out of ${2 * N}`).join(" · ");
  const extreme = ML.find(m => wins(m) === 0 || wins(m) === 2 * N);
  const show = last ? last.before : s;
  $("#btTable").innerHTML = `<table class="mtable" style="font-size:.8rem"><thead><tr><th></th><th>s</th><th>Pred. wins</th><th>Won</th><th>Won ÷ pred.</th><th>New s</th><th>R</th></tr></thead><tbody>` +
    ML.map(m => last
      ? `<tr><td>${m}</td><td class="num">${f2(show[m])}</td><td class="num">${pred(m, show).toFixed(2)}</td><td class="num">${wins(m)}</td><td class="num">${(wins(m) / pred(m, show)).toFixed(3)}</td><td class="num">${f2(s[m])}</td><td class="num">${Rt(s[m])}</td></tr>`
      : `<tr><td>${m}</td><td class="num">${f2(s[m])}</td><td class="num">${pred(m, s).toFixed(2)}</td><td class="num">${wins(m)}</td><td class="num">–</td><td class="num">–</td><td class="num">${Rt(s[m])}</td></tr>`).join("") + "</tbody></table>";
  if (extreme) { $("#btOut").innerHTML = `${extreme} ${wins(extreme) === 0 ? "never wins" : "always wins"}, so its strength would run off to ${wins(extreme) === 0 ? "zero" : "infinity"}. Bradley–Terry needs every model to win and lose at least once.`; return; }
  if (!last) { $("#btOut").innerHTML = `Step 0: everyone starts at s = 1, so every duel is predicted 50/50 and each model is predicted ${pred("A", s).toFixed(0)} wins out of ${2 * N}. Press <b>Next step</b>.`; return; }
  const b = last.before, oB = ML.filter(o => o !== "A");
  const moved = Math.max(...ML.map(m => Math.abs(s[m] - b[m])));
  const p = (x, y) => (s[x] / (s[x] + s[y]));
  $("#btOut").innerHTML = `Step ${step}, model A in full: predicted wins = ` +
    oB.map(o => `10 × ${f2(b.A)}/(${f2(b.A)} + ${f2(b[o])})`).join(" + ") + ` = ${pred("A", b).toFixed(2)}. ` +
    `A actually won ${wins("A")}, so s<sub>A</sub> = ${f2(b.A)} × ${wins("A")}/${pred("A", b).toFixed(2)} = ${f2(last.raw.A)}. ` +
    `Same for B and C (${f2(last.raw.B)}, ${f2(last.raw.C)}), then all three are divided by their geometric mean ${last.g.toFixed(3)}.` +
    (moved < 0.0005 ? `<br><b>Converged:</b> predicted wins now equal actual wins. Ratings A ${Rt(s.A)}, B ${Rt(s.B)}, C ${Rt(s.C)}. Check: the model says A beats B ${(100 * p("A", "B")).toFixed(0)} % (observed ${10 * w.AB} %), A beats C ${(100 * p("A", "C")).toFixed(0)} % (${10 * w.AC} %), B beats C ${(100 * p("B", "C")).toFixed(0)} % (${10 * w.BC} %). Three duels, but only two free numbers, so the fit is close rather than exact.` : `<br>Largest change this step: ${moved.toFixed(3)}. Keep going.`);
}
$("#btStep").addEventListener("click", next);
$("#btRun").addEventListener("click", () => { for (let i = 0; i < 200; i++) { const b = { ...s }; next(); if (!last || Math.max(...ML.map(m => Math.abs(s[m] - b[m]))) < 1e-6) break; } });
$("#btReset").addEventListener("click", reset);
["#btAB", "#btAC", "#btBC"].forEach(id => $(id).addEventListener("change", reset));
reset();
}
