# household-budget-site-01

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/liuxingdylan/household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/liuxingdylan/household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth Ledger — a household budget site for the Alvarez family, a family of four on $4,950 take-home a month. A dashboard with a safe-to-spend figure, a budget planner with a live 50/30/20 check, an expense tracker that updates the totals as you log, and four money guides with worked numbers.

## Run it

```sh
python3 -m http.server 8000 --directory app
```

Then open http://localhost:8000 — or just open `app/index.html` in a browser. Static files only: no build step, no accounts, no tracking, no network requests. Works on desktop and on a phone.

## What is inside

- `app/index.html` — the shell: header, navigation, footer.
- `app/main.js` — the router, the live state, and the planner/tracker controls.
- `app/views.js` — the four pages: dashboard, planner, tracker, guides.
- `app/charts.js` — the SVG donut and planned-vs-spent bars, drawn from the same figures the tables show.
- `app/data.js` — the sample month: categories, bills, savings goals, transactions, guides.
- `app/style.css` — the whole design: warm cream, deep green, amber.
- `main.ts` — the make.fun entry program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — four real renders of the site running in a browser.

## The sample month

November 2026, $4,950 take-home. $4,850 assigned across eleven categories (including $900 to savings), $100 left to budget. $4,537 spent and saved so far, $413 left for the last four days — about $103 a day. Dining out and fun are the two categories over plan. All figures are a demo household, labelled as such on the site; they are there so every control has real numbers to work with.

---

<sub>Entered on [make.fun](https://make.fun/?ref=zzj73w81&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
