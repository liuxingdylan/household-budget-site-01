// Router, state and event wiring. The state is a deep copy of the seed data
// in data.js, so the planner and tracker can change figures without ever
// touching the seed — and the dashboard always reads the same state.

import { HOUSEHOLD, CATEGORIES, BILLS, GOALS, TRANSACTIONS, GUIDES } from "./data.js";
import { renderDashboard, renderPlanner, renderTracker, renderGuides, trackerRowHTML, money, moneyCents } from "./views.js";

const state = {
  household: { ...HOUSEHOLD },
  categories: CATEGORIES.map((c) => ({ ...c })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  guides: GUIDES.map((g) => ({ ...g, steps: [...g.steps] })),
};

const view = document.getElementById("view");
const navLinks = [...document.querySelectorAll("[data-route]")];
let trackerFilter = "all";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function shortDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

function route() {
  const hash = location.hash || "#/";
  if (hash === "#/" || hash === "" || hash === "#") return "dashboard";
  if (hash.startsWith("#/planner")) return "planner";
  if (hash.startsWith("#/tracker")) return "tracker";
  if (hash.startsWith("#/guides") || hash.startsWith("#guide-")) return "guides";
  return "dashboard";
}

function render() {
  const page = route();
  if (page === "planner") view.innerHTML = renderPlanner(state);
  else if (page === "tracker") { view.innerHTML = renderTracker(state); updateTxTable(); }
  else if (page === "guides") view.innerHTML = renderGuides(state);
  else view.innerHTML = renderDashboard(state);

  navLinks.forEach((a) => {
    const on = (page === "dashboard" && a.dataset.route === "dashboard") ||
      (page === "planner" && a.dataset.route === "planner") ||
      (page === "tracker" && a.dataset.route === "tracker") ||
      (page === "guides" && a.dataset.route === "guides");
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = `Hearth Ledger — ${page[0].toUpperCase() + page.slice(1)} · Household budget`;

  if (page === "planner") bindPlanner();
  if (page === "tracker") bindTracker();

  // Guide anchor links (e.g. #guide-fifty-thirty-twenty) land on the article.
  if (location.hash.startsWith("#guide-")) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  requestAnimationFrame(() => { window.__shotReady = true; });
}

function plannedTotal() {
  return state.categories.reduce((sum, c) => sum + c.planned, 0);
}

function bindPlanner() {
  const totalEl = document.getElementById("planned-total");
  const leftEl = document.getElementById("left-to-budget");
  const noteEl = document.getElementById("left-note");

  function refreshSummary() {
    const planned = plannedTotal();
    const left = state.household.takeHome - planned;
    totalEl.textContent = money(planned);
    leftEl.textContent = money(left);
    leftEl.parentElement.className = left === 0 ? "ok" : left > 0 ? "warn" : "bad";
    noteEl.textContent = left > 0
      ? `Assign the remaining ${money(left)} — give it to savings, or to a category that always runs over.`
      : left === 0
        ? "Every dollar has a job. That is a finished plan."
        : `Over by ${money(-left)} — trim a wants category until this is back to zero.`;
  }

  function setPlanned(id, value) {
    const cat = state.categories.find((c) => c.id === id);
    if (!cat) return;
    cat.planned = Math.max(0, Math.min(2000, Math.round(value)));
  }

  view.querySelectorAll("[data-slider]").forEach((slider) => {
    slider.addEventListener("input", () => {
      setPlanned(slider.dataset.slider, Number(slider.value));
      const amount = view.querySelector(`[data-amount="${slider.dataset.slider}"]`);
      if (amount) amount.value = state.categories.find((c) => c.id === slider.dataset.slider).planned;
      refreshSummary();
    });
    // Re-render on release so the 50/30/20 meter and over-budget flags refresh.
    slider.addEventListener("change", render);
  });
  view.querySelectorAll("[data-amount]").forEach((input) => {
    input.addEventListener("input", () => {
      setPlanned(input.dataset.amount, Number(input.value) || 0);
      const slider = view.querySelector(`[data-slider="${input.dataset.amount}"]`);
      if (slider) slider.value = state.categories.find((c) => c.id === input.dataset.amount).planned;
      refreshSummary();
    });
    input.addEventListener("change", render);
  });
  document.getElementById("reset-plan").addEventListener("click", () => {
    for (const cat of state.categories) {
      cat.planned = CATEGORIES.find((seed) => seed.id === cat.id).planned;
    }
    render();
  });
}

function filteredTransactions() {
  return trackerFilter === "all"
    ? state.transactions
    : state.transactions.filter((t) => t.category === trackerFilter);
}

function updateTxTable() {
  const body = document.getElementById("tx-body");
  const empty = document.getElementById("tx-empty");
  if (!body) return;
  const rows = filteredTransactions();
  // Rows carry their index in the full list so delete removes the right one.
  body.innerHTML = rows
    .map((t) => trackerRowHTML(state, t, state.transactions.indexOf(t)))
    .join("");
  empty.hidden = rows.length > 0;
  const total = state.transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalEl = document.getElementById("tx-total");
  const countEl = document.getElementById("tx-count");
  if (totalEl) totalEl.textContent = moneyCents(total);
  if (countEl) countEl.textContent = `${state.transactions.length} purchases`;
}

function bindTracker() {
  document.getElementById("add-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const date = document.getElementById("f-date").value;
    const category = document.getElementById("f-category").value;
    const amount = Number(document.getElementById("f-amount").value);
    const merchant = document.getElementById("f-where").value.trim();
    const note = document.getElementById("f-note").value.trim();
    if (!date || !category || !(amount > 0) || !merchant) return;
    state.transactions.unshift({
      date: shortDate(date),
      merchant,
      category,
      amount,
      note: note || "Logged expense",
    });
    const cat = state.categories.find((c) => c.id === category);
    if (cat) cat.spent = Math.round((cat.spent + amount) * 100) / 100;
    event.target.reset();
    document.getElementById("f-date").value = "2026-11-26";
    updateTxTable();
  });
  document.getElementById("f-filter").addEventListener("change", (event) => {
    trackerFilter = event.target.value;
    updateTxTable();
  });
  document.getElementById("tx-body").addEventListener("click", (event) => {
    const button = event.target.closest("[data-del]");
    if (!button) return;
    const index = Number(button.dataset.del);
    const removed = state.transactions[index];
    if (!removed) return;
    const cat = state.categories.find((c) => c.id === removed.category);
    if (cat) cat.spent = Math.max(0, Math.round((cat.spent - removed.amount) * 100) / 100);
    state.transactions.splice(index, 1);
    updateTxTable();
  });
}

window.addEventListener("hashchange", render);
render();
