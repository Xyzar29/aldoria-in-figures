// Router and interactions for Aldoria in Figures.
//
// Hash routing: #/economy renders the economy view, and so on. The nav
// highlights the current page. Table sorting, the region comparison, the
// year-range picker and the data explorer all re-render in place.

import { VIEWS, ROUTES } from "./views.js";
import { allIndicators, REGIONS } from "./data.js";

const app = document.getElementById("app");
const nav = document.getElementById("main-nav");

const state = {
  years: "11",
  compareA: "Port Venn",
  compareB: "Kestrel Coast",
  q: "",
  topic: "All topics",
};

function navHtml(current) {
  return ROUTES.map((r) =>
    `<a href="${r.hash}"${r.hash === current ? ' aria-current="page"' : ""}>${r.name}</a>`).join("");
}

function route() {
  const hash = location.hash || "#/";
  const found = ROUTES.find((r) => r.hash === hash) || ROUTES[0];
  nav.innerHTML = navHtml(found.hash);
  app.innerHTML = VIEWS[found.view](state);
  document.title = found.name === "Overview"
    ? "Aldoria in Figures — National Statistics Office"
    : `${found.name} — Aldoria in Figures`;
  window.scrollTo(0, 0);
  wirePage(found.view);
}

function wirePage(view) {
  // Year-range picker on the economy page.
  const range = document.getElementById("year-range");
  if (range) range.addEventListener("change", () => { state.years = range.value; route(); });

  // Region comparison pickers.
  const ca = document.getElementById("compare-a");
  const cb = document.getElementById("compare-b");
  if (ca) ca.addEventListener("change", () => { state.compareA = ca.value; route(); });
  if (cb) cb.addEventListener("change", () => { state.compareB = cb.value; route(); });

  // Data explorer: live search and topic filter.
  const q = document.getElementById("explorer-q");
  if (q) {
    q.addEventListener("input", () => { state.q = q.value; rerenderExplorer(q); });
    q.addEventListener("keydown", (e) => { if (e.key === "Enter") e.preventDefault(); });
  }
  const topic = document.getElementById("explorer-topic");
  if (topic) topic.addEventListener("change", () => { state.topic = topic.value; route(); });

  const dl = document.getElementById("download-csv");
  if (dl) dl.addEventListener("click", downloadCsv);
}

function rerenderExplorer(input) {
  // Re-render the explorer but keep the caret in the search box.
  const pos = input.selectionStart;
  app.innerHTML = VIEWS.explorer(state);
  wirePage("explorer");
  const next = document.getElementById("explorer-q");
  next.focus();
  next.setSelectionRange(pos, pos);
}

function downloadCsv() {
  const rows = allIndicators();
  const head = "Topic,Indicator,Value,Year,Change,Source";
  const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const body = rows.map((r) => [r.topic, r.indicator, r.value, r.year, r.change, r.source].map(esc).join(",")).join("\n");
  const blob = new Blob([head + "\n" + body + "\n"], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "aldoria-indicators-2025.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// Sortable tables: click a heading to sort that column.
app.addEventListener("click", (e) => {
  const th = e.target.closest("th[data-key]");
  if (!th) return;
  const table = th.closest("table");
  const key = th.dataset.key;
  const dir = table.dataset.sort === key && table.dataset.dir === "asc" ? "desc" : "asc";
  table.dataset.sort = key;
  table.dataset.dir = dir;
  const rows = [...table.tBodies[0].rows];
  const idx = [...th.parentNode.children].indexOf(th);
  const num = (cell) => {
    const t = cell.textContent.replace(/[$,%]/g, "").replace(/,/g, "").trim();
    const n = parseFloat(t);
    return Number.isNaN(n) ? null : n;
  };
  rows.sort((a, b) => {
    const av = num(a.cells[idx]), bv = num(b.cells[idx]);
    if (av !== null && bv !== null) return dir === "asc" ? av - bv : bv - av;
    const cmp = a.cells[idx].textContent.localeCompare(b.cells[idx].textContent);
    return dir === "asc" ? cmp : -cmp;
  });
  table.tBodies[0].append(...rows);
  th.setAttribute("aria-sort", dir === "asc" ? "ascending" : "descending");
});

// Mobile nav toggle.
const toggle = document.getElementById("nav-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });
}

window.addEventListener("hashchange", route);
route();
