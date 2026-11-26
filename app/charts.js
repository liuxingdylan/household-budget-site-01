// Small SVG chart builders. Pure functions: given numbers, they return an
// SVG string. No libraries, no network — the charts are drawn from the same
// figures the tables show.

// A donut of `parts`: [{label, value, color}]. Parts under 1.5% of the total
// are folded into the legend only, so the ring stays readable.
export function donutSVG(parts, size = 200) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const inner = radius - 30;
  let angle = -Math.PI / 2;
  const slices = [];
  for (const part of parts) {
    if (total <= 0 || part.value <= 0) continue;
    const sweep = (part.value / total) * Math.PI * 2;
    if (sweep < 0.02) continue; // too small to see; still listed in the legend
    const x1 = cx + radius * Math.cos(angle);
    const y1 = cy + radius * Math.sin(angle);
    const x2 = cx + radius * Math.cos(angle + sweep);
    const y2 = cy + radius * Math.sin(angle + sweep);
    const large = sweep > Math.PI ? 1 : 0;
    slices.push(
      `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${cx} ${cy} Z" fill="${part.color}"/>`,
    );
    angle += sweep;
  }
  const hole = `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="#fffdf8"/>`;
  const label = `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#22281f">Where it goes</text>` +
    `<text x="${cx}" y="${cy + 17}" text-anchor="middle" font-size="12" fill="#6b7280">Nov 2026</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart of spending by category">${slices.join("")}${hole}${label}</svg>`;
}

// One horizontal bar per category: planned as a light track, spent as a
// solid fill, with the numbers beside it. Bars over 100% show in red.
export function planBars(categories) {
  const max = Math.max(...categories.map((c) => Math.max(c.planned, c.spent)), 1);
  return categories
    .map((c) => {
      const spentPct = Math.round((c.spent / max) * 100);
      const plannedPct = Math.round((c.planned / max) * 100);
      const over = c.spent > c.planned;
      const remaining = c.planned - c.spent;
      const status = over
        ? `<span class="over">+$${Math.abs(remaining).toLocaleString("en-US")} over</span>`
        : `<span class="left">$${remaining.toLocaleString("en-US")} left</span>`;
      return `<div class="bar-row">
        <div class="bar-label"><span class="dot" style="background:${c.color}"></span>${c.name}</div>
        <div class="bar-track" title="Planned $${c.planned.toLocaleString("en-US")}, spent $${c.spent.toLocaleString("en-US")}">
          <div class="bar-planned" style="width:${plannedPct}%"></div>
          <div class="bar-spent ${over ? "over" : ""}" style="width:${spentPct}%"></div>
        </div>
        <div class="bar-numbers"><strong>$${c.spent.toLocaleString("en-US")}</strong> of $${c.planned.toLocaleString("en-US")} ${status}</div>
      </div>`;
    })
    .join("");
}

// A thin progress bar for a savings goal, 0–100%.
export function goalBar(saved, target) {
  const pct = Math.min(100, Math.round((saved / target) * 100));
  return `<div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div>
    <div class="goal-numbers"><strong>$${saved.toLocaleString("en-US")}</strong> of $${target.toLocaleString("en-US")} · ${pct}%</div>`;
}
