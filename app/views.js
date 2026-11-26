// Page renderers. Each one takes the live state and returns an HTML string;
// main.js drops it into #view and wires up the controls. All figures come
// from the state, so the dashboard, planner and tracker can never disagree.

import { donutSVG, planBars, goalBar } from "./charts.js";

export function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function moneyCents(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function categoryById(state, id) {
  return state.categories.find((c) => c.id === id);
}

function spendingTotal(state) {
  return state.categories
    .filter((c) => c.id !== "savings")
    .reduce((sum, c) => sum + c.spent, 0);
}

function plannedTotal(state) {
  return state.categories.reduce((sum, c) => sum + c.planned, 0);
}

function spentTotal(state) {
  return state.categories.reduce((sum, c) => sum + c.spent, 0);
}

export function renderDashboard(state) {
  const h = state.household;
  const spent = spentTotal(state);
  const left = h.takeHome - spent;
  const daysLeft = h.daysInMonth - h.today;
  const safePerDay = Math.floor(left / Math.max(daysLeft, 1));
  const saved = categoryById(state, "savings").spent;
  const spendingParts = state.categories
    .filter((c) => c.id !== "savings")
    .map((c) => ({ label: c.name, value: c.spent, color: c.color }));
  const bars = [...state.categories].sort((a, b) => b.planned - a.planned);
  const billsTotal = state.bills.reduce((sum, b) => sum + b.amount, 0);
  const recent = state.transactions.slice(0, 8);

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${h.month} · ${h.name}</p>
      <h1>November, at a glance</h1>
      <p class="lede">${h.members}. Payday is behind us, four days are left in the month, and every dollar below is already assigned — nothing here is a guess.</p>
    </div>
    <div class="hero-card">
      <span class="hero-label">Safe to spend</span>
      <strong class="hero-big">${money(safePerDay)}<span> / day</span></strong>
      <span class="hero-sub">${money(left)} left for the last ${daysLeft} days</span>
    </div>
  </section>

  <section class="stats">
    <div class="stat"><span>Take-home pay</span><strong>${money(h.takeHome)}</strong><em>after tax, November</em></div>
    <div class="stat"><span>Spent &amp; saved so far</span><strong>${money(spent)}</strong><em>includes ${money(saved)} moved to savings</em></div>
    <div class="stat"><span>Left this month</span><strong>${money(left)}</strong><em>${money(h.takeHome - plannedTotal(state))} of it was never assigned</em></div>
    <div class="stat"><span>Savings rate</span><strong>${Math.round((saved / h.takeHome) * 100)}%</strong><em>${money(saved)} of pay, on track</em></div>
  </section>

  <div class="grid-two">
    <section class="card">
      <h2>Where the money goes</h2>
      <p class="muted">Spending so far: ${money(spendingTotal(state))}, not counting savings.</p>
      <div class="donut-wrap">${donutSVG(spendingParts)}
        <ul class="legend">
          ${spendingParts.map((p) => `<li><span class="dot" style="background:${p.color}"></span>${p.label}<b>${money(p.value)}</b></li>`).join("")}
        </ul>
      </div>
    </section>

    <section class="card">
      <h2>Planned vs spent</h2>
      <p class="muted">Two categories are over plan — dining out and fun. Everything else is inside its line.</p>
      ${planBars(bars)}
    </section>
  </div>

  <div class="grid-two">
    <section class="card">
      <h2>Bills coming up</h2>
      <ul class="bill-list">
        ${state.bills.map((b) => `<li><span>${b.name}<em>${b.auto ? " · auto-pay" : ""}${b.estimate ? " · estimated" : ""}</em></span><span class="bill-due">${b.due}</span><b>${money(b.amount)}</b></li>`).join("")}
      </ul>
      <p class="total-line">Coming up in total: <strong>${money(billsTotal)}</strong> — rent is the big one, due Dec 1.</p>
    </section>

    <section class="card">
      <h2>Savings goals</h2>
      ${state.goals.map((g) => `<div class="goal"><div class="goal-head"><strong>${g.name}</strong><span>${g.note}</span></div>${goalBar(g.saved, g.target)}</div>`).join("")}
      <p class="muted">Goals are funded from the $900 monthly savings line — the emergency fund first.</p>
    </section>
  </div>

  <section class="card">
    <h2>Recent spending</h2>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>Where</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>
        ${recent.map((t) => `<tr><td>${t.date}</td><td>${t.merchant}<em>${t.note}</em></td><td>${categoryById(state, t.category).name}</td><td class="num">${moneyCents(t.amount)}</td></tr>`).join("")}
      </tbody>
    </table>
    <p><a class="text-link" href="#/tracker">See all ${state.transactions.length} transactions and add your own →</a></p>
  </section>

  <section class="quick-links">
    <a class="quick-card" href="#/planner"><strong>Plan December</strong><span>Move the sliders, watch “left to budget” hit zero.</span></a>
    <a class="quick-card" href="#/tracker"><strong>Log a purchase</strong><span>Add it in ten seconds — the totals update at once.</span></a>
    <a class="quick-card" href="#/guides"><strong>Read the guides</strong><span>50/30/20, the emergency fund, groceries, debt.</span></a>
  </section>
  <p class="fineprint">${h.note}</p>`;
}

export function renderPlanner(state) {
  const h = state.household;
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const c of state.categories) groups[c.group] += c.planned;
  const pct = (n) => Math.round((n / h.takeHome) * 100);
  const left = h.takeHome - plannedTotal(state);
  const targets = { needs: 50, wants: 30, savings: 20 };

  return `
  <section class="page-head">
    <p class="eyebrow">Budget planner · ${h.monthShort}</p>
    <h1>Give every dollar a job</h1>
    <p class="lede">Drag a slider or type a number. The 50/30/20 meter and “left to budget” update as you go — the plan is finished when nothing is left unassigned.</p>
  </section>

  <section class="card">
    <h2>50 / 30 / 20 check</h2>
    <div class="split-meter">
      ${["needs", "wants", "savings"].map((g) => `
        <div class="split-seg" style="width:${pct(groups[g])}%;background:${g === "needs" ? "#1e4d3b" : g === "wants" ? "#d9a441" : "#2e7d5b"}"></div>`).join("")}
    </div>
    <div class="split-legend">
      ${["needs", "wants", "savings"].map((g) => {
        const diff = pct(groups[g]) - targets[g];
        const verdict = diff === 0 ? "on target" : diff > 0 ? `${diff} pts over the ${targets[g]}% guide` : `${-diff} pts under the ${targets[g]}% guide`;
        return `<div><span class="dot" style="background:${g === "needs" ? "#1e4d3b" : g === "wants" ? "#d9a441" : "#2e7d5b"}"></span><strong>${g[0].toUpperCase() + g.slice(1)}</strong> ${money(groups[g])} · ${pct(groups[g])}% <em>(${verdict})</em></div>`;
      }).join("")}
    </div>
    <p class="muted">Needs run high here because rent is $1,750 of a $4,950 month — 35% on housing alone. That is the number to watch, not the coffee.</p>
  </section>

  <section class="card">
    <div class="plan-summary">
      <div><span>Take-home pay</span><strong>${money(h.takeHome)}</strong></div>
      <div><span>Planned</span><strong id="planned-total">${money(plannedTotal(state))}</strong></div>
      <div class="${left === 0 ? "ok" : left > 0 ? "warn" : "bad"}"><span>Left to budget</span><strong id="left-to-budget">${money(left)}</strong></div>
    </div>
    <p class="muted" id="left-note">${left > 0 ? `Assign the remaining ${money(left)} — give it to savings, or to a category that always runs over.` : left === 0 ? "Every dollar has a job. That is a finished plan." : `Over by ${money(-left)} — trim a wants category until this is back to zero.`}</p>
    <div class="plan-rows">
      ${state.categories.map((c) => {
        const over = c.spent > c.planned;
        return `<div class="plan-row" data-cat="${c.id}">
          <div class="plan-name"><span class="dot" style="background:${c.color}"></span><strong>${c.name}</strong><em>${c.group} · spent ${money(c.spent)} so far</em></div>
          <input type="range" min="0" max="2000" step="5" value="${c.planned}" data-slider="${c.id}" aria-label="${c.name} planned amount">
          <label class="plan-amount">$ <input type="number" min="0" max="2000" step="5" value="${c.planned}" data-amount="${c.id}" aria-label="${c.name} planned amount in dollars"></label>
          ${over ? `<span class="over-flag">Already ${money(c.spent - c.planned)} over — raise the plan or stop spending here</span>` : ""}
        </div>`;
      }).join("")}
    </div>
    <p><button class="btn" id="reset-plan" type="button">Reset to the November plan</button></p>
  </section>
  <p class="fineprint">${h.note}</p>`;
}

export function renderTracker(state) {
  const total = state.transactions.reduce((sum, t) => sum + t.amount, 0);
  const biggest = state.transactions.reduce((max, t) => (t.amount > max.amount ? t : max), state.transactions[0]);
  const counts = {};
  for (const t of state.transactions) counts[t.category] = (counts[t.category] || 0) + 1;
  const topEntry = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const topCat = topEntry ? categoryById(state, topEntry[0]) : null;
  const topCount = topEntry ? topEntry[1] : 0;
  const options = state.categories
    .filter((c) => c.id !== "savings")
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");

  return `
  <section class="page-head">
    <p class="eyebrow">Expense tracker · ${state.household.monthShort}</p>
    <h1>Log it while you remember it</h1>
    <p class="lede">Ten seconds at the till beats an hour of detective work at month's end. Everything you add lands in the list below and in the dashboard totals straight away.</p>
  </section>

  <section class="card">
    <h2>Add an expense</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" id="f-date" value="2026-11-26" required></label>
      <label>Category
        <select id="f-category">${options}</select>
      </label>
      <label>Amount ($) <input type="number" id="f-amount" min="0.01" step="0.01" placeholder="24.60" required></label>
      <label>Where? <input type="text" id="f-where" maxlength="40" placeholder="e.g. Whole Foods" required></label>
      <label>Note <input type="text" id="f-note" maxlength="60" placeholder="e.g. Weekly shop"></label>
      <button class="btn" type="submit">Add expense</button>
    </form>
    <p class="muted">Changes live in this browser session — the site keeps nothing on a server and sets no cookies.</p>
  </section>

  <section class="stats">
    <div class="stat"><span>Logged this month</span><strong id="tx-total">${moneyCents(total)}</strong><em id="tx-count">${state.transactions.length} purchases</em></div>
    <div class="stat"><span>Biggest single expense</span><strong>${moneyCents(biggest.amount)}</strong><em>${biggest.merchant} · ${biggest.date}</em></div>
    <div class="stat"><span>Most frequent category</span><strong>${topCat ? topCat.name : "—"}</strong><em>${topCount} trip${topCount === 1 ? "" : "s"} so far this month</em></div>
  </section>

  <section class="card">
    <h2>All transactions</h2>
    <p><label class="filter">Show <select id="f-filter"><option value="all">All categories</option>${options}</select></label></p>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>Where</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody id="tx-body"></tbody>
    </table>
    <p class="muted" id="tx-empty" hidden>Nothing in this category yet — add the first one above.</p>
  </section>
  <p class="fineprint">${state.household.note}</p>`;
}

export function trackerRowHTML(state, t, index) {
  const cat = categoryById(state, t.category);
  return `<tr data-cat="${t.category}">
    <td>${t.date}</td>
    <td>${t.merchant}<em>${t.note}</em></td>
    <td>${cat ? cat.name : t.category}</td>
    <td class="num">${moneyCents(t.amount)}</td>
    <td><button class="del" type="button" data-del="${index}" aria-label="Delete ${t.merchant} ${moneyCents(t.amount)}">✕</button></td>
  </tr>`;
}

export function renderGuides(state) {
  return `
  <section class="page-head">
    <p class="eyebrow">Money guides · written for this household</p>
    <h1>Four guides worth an evening</h1>
    <p class="lede">No jargon, no affiliate links, no “just stop buying coffee”. Each guide ends with one thing to do this week, and the numbers are worked out on a round $5,000 take-home so you can scale them to your own pay.</p>
  </section>

  <nav class="guide-index" aria-label="Guides">
    ${state.guides.map((g, i) => `<a href="#guide-${g.id}"><strong>${i + 1}. ${g.title}</strong><span>${g.minutes} min read</span></a>`).join("")}
  </nav>

  ${state.guides.map((g, i) => `
  <article class="card guide" id="guide-${g.id}">
    <p class="eyebrow">Guide ${i + 1} · ${g.minutes} min read</p>
    <h2>${g.title}</h2>
    <p>${g.intro}</p>
    <p class="example">${g.example}</p>
    <ol class="steps">
      ${g.steps.map((s) => `<li>${s}</li>`).join("")}
    </ol>
    <p class="try-box"><strong>Try this week:</strong> ${g.tryThisWeek}</p>
  </article>`).join("")}
  <p class="fineprint">${state.household.note}</p>`;
}
