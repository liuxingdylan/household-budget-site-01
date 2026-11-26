// Sample month for the Alvarez household — a fictional family of four used
// to demonstrate the site. Every figure on the site comes from this file,
// so the dashboard, planner and tracker always agree with each other.

export const HOUSEHOLD = {
  name: "The Alvarez family",
  members: "Maya & Jordan, plus Sofia (9) and Leo (6)",
  month: "November 2026",
  monthShort: "Nov 2026",
  // Take-home pay after tax, for the month.
  takeHome: 4950,
  // Day of the month this snapshot was taken, and days in the month.
  today: 26,
  daysInMonth: 30,
  note: "Sample household — figures are a demo month, not financial advice.",
};

// One row per budget category. `group` drives the 50/30/20 split on the
// planner page: needs / wants / savings. `spent` is what the household has
// actually spent (or moved, for savings) so far this month.
export const CATEGORIES = [
  { id: "housing", name: "Housing · rent", group: "needs", planned: 1750, spent: 1750, color: "#1e4d3b" },
  { id: "groceries", name: "Groceries", group: "needs", planned: 640, spent: 512, color: "#b7791f" },
  { id: "transport", name: "Transport · gas & bus", group: "needs", planned: 420, spent: 388, color: "#4a7fa5" },
  { id: "utilities", name: "Utilities", group: "needs", planned: 265, spent: 241, color: "#7a9e7e" },
  { id: "health", name: "Health & pharmacy", group: "needs", planned: 150, spent: 86, color: "#8e6fb8" },
  { id: "kids", name: "Kids & school", group: "needs", planned: 210, spent: 173, color: "#c25e7a" },
  { id: "dining", name: "Dining out", group: "wants", planned: 180, spent: 196, color: "#c96f4a" },
  { id: "fun", name: "Fun & treats", group: "wants", planned: 120, spent: 131, color: "#d9a441" },
  { id: "subs", name: "Subscriptions", group: "wants", planned: 68, spent: 68, color: "#6a8caf" },
  { id: "misc", name: "Household & misc", group: "needs", planned: 147, spent: 92, color: "#8a8f98" },
  { id: "savings", name: "Savings", group: "savings", planned: 900, spent: 900, color: "#2e7d5b" },
];

// Bills still to come before the month ends, and the first ones of December.
export const BILLS = [
  { name: "Rent — Maple St apartment", due: "Dec 1", amount: 1750, auto: true },
  { name: "Electric — City Power", due: "Dec 12", amount: 118, auto: false, estimate: true },
  { name: "Internet — NorthLink 300", due: "Dec 15", amount: 65, auto: true },
  { name: "Water — City Water", due: "Dec 20", amount: 54, auto: false, estimate: true },
  { name: "Phones — two lines", due: "Dec 25", amount: 92, auto: true },
  { name: "Car insurance — half-yearly", due: "Dec 28", amount: 141, auto: false },
];

// Things the household is saving towards.
export const GOALS = [
  { name: "Emergency fund", saved: 4200, target: 6000, note: "$150 a month until it hits $6,000" },
  { name: "Summer road trip", saved: 1150, target: 2400, note: "$180 a month · leaves in July" },
  { name: "New sofa", saved: 380, target: 900, note: "$65 a month · buy when the fund is full" },
];

// Recent spending, newest first. The tracker page lets the household add to
// this list; the dashboard shows the first eight.
export const TRANSACTIONS = [
  { date: "Nov 26", merchant: "Whole Foods Market", category: "groceries", amount: 86.40, note: "Weekly shop" },
  { date: "Nov 25", merchant: "Shell", category: "transport", amount: 42.10, note: "Gas — Maya's car" },
  { date: "Nov 24", merchant: "Netflix", category: "subs", amount: 15.49, note: "Monthly plan" },
  { date: "Nov 23", merchant: "CVS Pharmacy", category: "health", amount: 28.75, note: "Leo's cough syrup" },
  { date: "Nov 22", merchant: "Chipotle", category: "dining", amount: 24.60, note: "Lunch, both of us" },
  { date: "Nov 21", merchant: "Amazon", category: "misc", amount: 47.99, note: "Batteries + light bulbs" },
  { date: "Nov 20", merchant: "Trader Joe's", category: "groceries", amount: 112.30, note: "Weekly shop" },
  { date: "Nov 19", merchant: "Exxon", category: "transport", amount: 38.50, note: "Gas — Jordan's car" },
  { date: "Nov 18", merchant: "Lincoln Elementary", category: "kids", amount: 45.00, note: "Sofia's lunch balance" },
  { date: "Nov 17", merchant: "Regal Cinemas", category: "fun", amount: 32.00, note: "Family movie night" },
  { date: "Nov 16", merchant: "City Power", category: "utilities", amount: 121.40, note: "October bill" },
  { date: "Nov 15", merchant: "Downtown Farmers Market", category: "groceries", amount: 58.20, note: "Vegetables + eggs" },
  { date: "Nov 14", merchant: "Spotify", category: "subs", amount: 11.99, note: "Family plan" },
  { date: "Nov 13", merchant: "Tony's Pizza", category: "dining", amount: 31.75, note: "Friday pizza" },
];

// The four guides. Each one is written to be acted on this week, with
// worked numbers on a round $5,000 take-home example so readers can scale
// the maths to their own pay.
export const GUIDES = [
  {
    id: "fifty-thirty-twenty",
    title: "The 50/30/20 rule, in one page",
    minutes: 4,
    intro: "Split take-home pay three ways: 50% needs, 30% wants, 20% savings and extra debt payments. It is a starting point, not a law — the point is that every dollar has a job before the month starts.",
    example: "On $5,000 take-home: needs $2,500, wants $1,500, savings $1,000.",
    steps: [
      "List last month's spending and sort each line into needs, wants or savings. Rent, groceries, bus fare and medicine are needs; eating out, streaming and new shoes are wants.",
      "Add up the three piles. If needs are over 60%, the fix is usually housing or transport, not coffee — a $200 cheaper flat beats a year of skipped lattes.",
      "If wants are over 40%, pick one subscription and one habit to trim this month. Cancelling two $15 subscriptions frees $360 a year.",
      "Move the savings share on payday, before spending starts. Money that sits in checking gets spent; money that moves on the 1st gets saved.",
    ],
    tryThisWeek: "Sort last month's bank statement into the three piles tonight — it takes about 20 minutes and tells you exactly where the rule breaks for your household.",
  },
  {
    id: "emergency-fund",
    title: "Build a $1,000 starter emergency fund",
    minutes: 3,
    intro: "A starter fund turns a broken washing machine from a crisis into an errand. $1,000 covers most single surprises: a car repair, a vet visit, a burst pipe.",
    example: "$100 a month reaches $1,000 in 10 months; $50 a fortnight gets there in 10 paydays.",
    steps: [
      "Open a separate savings account — ideally at a different bank, so transfers take a day and impulse raids are hard.",
      "Set an automatic transfer for payday. Start with whatever survives the month, even $25; raise it when a bill ends.",
      "Write down what counts as an emergency before you need it: car, home, health, job loss. A sale is not an emergency.",
      "When you use it, rebuild it before any other goal. A half-empty fund is still better than a credit card at 24% interest.",
    ],
    tryThisWeek: "Open the separate account and set the first automatic transfer — even $25. The account existing matters more than the amount.",
  },
  {
    id: "grocery-budget",
    title: "Cut the grocery bill without eating badly",
    minutes: 5,
    intro: "For a family of four, groceries are usually the second-biggest bill after housing — and the easiest to move without feeling poorer. A $640 monthly shop is $160 a week, or about $5.70 per person per day.",
    example: "Planning five dinners a week and shopping once cuts the average family's grocery spend by 10–15% — $65–$95 a month on a $640 shop.",
    steps: [
      "Plan five dinners, not seven. Two nights are leftovers, takeaway or whatever is in the freezer — planned flexibility beats a plan nobody follows.",
      "Shop from a list, once a week. Every extra trip adds about $15 of unplanned items; three trips a week is roughly $180 a month of drift.",
      "Compare unit prices, not pack prices. The bigger bag is cheaper per 100 g about two times in three — check the shelf label, not the packet.",
      "Buy the store brand for staples (flour, rice, tinned tomatoes, oats). Blind tests put most store brands level with name brands, at 20–30% less.",
      "Cook one big batch a week — soup, stew or chilli — and freeze half. It is the cheapest lunch in the house all week.",
    ],
    tryThisWeek: "This week, write the five dinners before you shop, and buy nothing not on the list. Compare the receipt with last week's.",
  },
  {
    id: "debt-snowball",
    title: "The debt snowball, step by step",
    minutes: 4,
    intro: "List every debt smallest to largest, pay the minimum on all of them, and throw every spare dollar at the smallest. Each debt you clear frees its minimum payment for the next one — the payment snowballs.",
    example: "Card A $420 (min $25), card B $1,150 (min $35), loan $3,800 (min $120). With $200 spare a month, card A is gone in two months, then $225 a month hits card B.",
    steps: [
      "Write every debt down with its balance, minimum payment and interest rate. No guessing — log in and check.",
      "Pay the minimum on everything, on time, every month. A missed payment costs a fee and a credit-score mark.",
      "Put all spare cash at the smallest balance, not the highest rate. Quick wins keep the household going; the maths difference on small balances is a few dollars.",
      "When a debt clears, roll its whole minimum into the next smallest the same month. Do not let the freed money melt into spending.",
    ],
    tryThisWeek: "List the debts and their minimums in one place. If the smallest is under $500, work out the month it could be gone — often sooner than you think.",
  },
];
