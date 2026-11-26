// Hand-rolled SVG charts. No library: every chart is drawn from the data
// in data.js with plain string building, so the first load stays small and
// every chart is fully described in the page for the reader.

const TEAL = "#0e6b5c";
const AMBER = "#d98e2b";
const BLUE = "#2f6f9f";
const INK = "#17252e";
const GRID = "#d8dee2";
const MUTED = "#5c6b76";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + "k";
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with dots, gridlines and a labelled y axis.
export function lineChart({ labels, values, format, color = TEAL, height = 260, area = true, id = "" }) {
  const W = 720, H = height, PL = 56, PR = 16, PT = 14, PB = 30;
  const min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  const lo = Math.min(0, min - pad), hi = max + pad;
  const x = (i) => PL + (i * (W - PL - PR)) / (labels.length - 1);
  const y = (v) => PT + ((hi - v) / (hi - lo)) * (H - PT - PB);
  const ticks = niceTicks(lo, hi, 4);
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${PL}" y1="${y(t)}" x2="${W - PR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${PL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(fmtTick(t))}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  let path = "";
  if (area) path = `<polygon points="${PL},${y(lo)} ${pts} ${x(values.length - 1)},${y(lo)}" fill="${color}" fill-opacity="0.08"/>`;
  const line = `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  let dots = "";
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2">` +
      `<title>${esc(labels[i])}: ${esc(format(v))}</title></circle>`;
  });
  let xl = "";
  labels.forEach((l, i) => {
    if (i % 2 === 0 || i === labels.length - 1)
      xl += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(l)}</text>`;
  });
  const last = values[values.length - 1];
  const lastLabel = `<text x="${x(values.length - 1) - 4}" y="${Math.max(y(last) - 10, 12)}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">${esc(format(last))}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart, latest value ${esc(format(last))}" preserveAspectRatio="xMidYMid meet" ${id ? `id="${id}"` : ""}>${g}${path}${line}${dots}${xl}${lastLabel}</svg>`;
}

// Vertical bar chart.
export function barChart({ labels, values, format, color = TEAL, height = 260 }) {
  const W = 720, H = height, PL = 56, PR = 16, PT = 26, PB = 30;
  const min = Math.min(0, ...values), max = Math.max(...values);
  const hi = max * 1.12, lo = min < 0 ? min * 1.12 : 0;
  const slot = (W - PL - PR) / values.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => PT + ((hi - v) / (hi - lo)) * (H - PT - PB);
  const ticks = niceTicks(lo, hi, 4);
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${PL}" y1="${y(t)}" x2="${W - PR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${PL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(fmtTick(t))}</text>`;
  }
  let bars = "";
  values.forEach((v, i) => {
    const bx = PL + i * slot + (slot - bw) / 2;
    const by = y(Math.max(v, 0));
    const bh = Math.abs(y(v) - y(0));
    const fill = v < 0 ? "#b4452f" : color;
    bars += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="3" fill="${fill}"><title>${esc(labels[i])}: ${esc(format(v))}</title></rect>`;
    if (i % 2 === 0 || i === values.length - 1)
      bars += `<text x="${(bx + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">${g}${bars}</svg>`;
}

// Donut chart with a centre total and a legend list.
export function donutChart({ items, colors, centerLabel, centerValue }) {
  const R = 92, C = 2 * Math.PI * R, CX = 110, CY = 110;
  let offset = 0, arcs = "";
  items.forEach((it, i) => {
    const frac = it.share / 100;
    const len = frac * C;
    const dash = `${Math.max(len - 2, 1).toFixed(1)} ${(C - len + 2).toFixed(1)}`;
    arcs += `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="30" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${CX} ${CY})"><title>${esc(it.name)}: ${it.share}%</title></circle>`;
    offset += len;
  });
  const legend = items.map((it, i) =>
    `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>` +
    `<span class="legend-name">${esc(it.name)}</span>` +
    `<span class="legend-value">${it.share.toFixed(1)}%</span></li>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 220 220" role="img" aria-label="Donut chart" class="donut">${arcs}` +
    `<text x="${CX}" y="${CY - 4}" text-anchor="middle" font-size="13" fill="${MUTED}">${esc(centerLabel)}</text>` +
    `<text x="${CX}" y="${CY + 18}" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${esc(centerValue)}</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

// Population pyramid: male bars left, female bars right.
export function pyramid({ groups }) {
  const W = 720, rowH = 15, PT = 26, PB = 26, H = PT + groups.length * rowH + PB;
  const CX = W / 2, GAP = 30, maxV = Math.max(...groups.flatMap((g) => [g.male, g.female]));
  const scale = (CX - GAP - 40) / maxV;
  let rows = "";
  groups.forEach((g, i) => {
    const y = PT + i * rowH;
    rows += `<rect x="${(CX - GAP - g.male * scale).toFixed(1)}" y="${y}" width="${(g.male * scale).toFixed(1)}" height="11" fill="${BLUE}"><title>Men ${g.group}: ${g.male}%</title></rect>` +
      `<rect x="${CX + GAP}" y="${y}" width="${(g.female * scale).toFixed(1)}" height="11" fill="${AMBER}"><title>Women ${g.group}: ${g.female}%</title></rect>` +
      `<text x="${CX}" y="${y + 9}" text-anchor="middle" font-size="10" fill="${INK}">${esc(g.group)}</text>`;
  });
  const head = `<text x="${CX - 90}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${BLUE}">Men</text>` +
    `<text x="${CX + 90}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${AMBER}">Women</text>` +
    `<text x="${CX}" y="${H - 6}" text-anchor="middle" font-size="11" fill="${MUTED}">Share of total population, %</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Population pyramid 2025" preserveAspectRatio="xMidYMid meet">${head}${rows}</svg>`;
}

// Horizontal bars for ranked lists (trade partners, regions).
export function hbarChart({ items, format, color = TEAL, maxLabel = 0 }) {
  const W = 720, rowH = 34, PT = 8, H = PT + items.length * rowH + 8;
  const maxV = Math.max(...items.map((i) => i.value));
  const labelW = maxLabel || 150;
  const barW = W - labelW - 90;
  let rows = "";
  items.forEach((it, i) => {
    const y = PT + i * rowH;
    const w = (it.value / maxV) * barW;
    rows += `<text x="0" y="${y + 15}" font-size="13" fill="${INK}">${esc(it.name)}</text>` +
      `<rect x="${labelW}" y="${y + 2}" width="${Math.max(w, 2).toFixed(1)}" height="16" rx="3" fill="${it.color || color}"><title>${esc(it.name)}: ${esc(format(it.value))}</title></rect>` +
      `<text x="${labelW + w + 10}" y="${y + 15}" font-size="13" font-weight="700" fill="${INK}">${esc(format(it.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ranked bar chart" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}

export const PALETTE = [TEAL, BLUE, AMBER, "#7a9e7e", "#b4452f", "#6b5b95", "#2a9d8f", "#e76f51"];
