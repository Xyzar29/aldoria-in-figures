// Page views. Each view is a function of the shared state that returns
// the page's HTML. Charts come from charts.js, figures from data.js.
// Nothing here fetches anything: every figure is already in the bundle.

import {
  META, YEARS, SERIES, AGE_GROUPS, SECTORS, EMPLOYMENT_SECTORS, REGIONS,
  TRADE_PARTNERS, HEALTH, EDUCATION, ENVIRONMENT, RELEASES, keyFigures, allIndicators, TOPICS,
} from "./data.js";
import { lineChart, barChart, donutChart, pyramid, hbarChart, PALETTE } from "./charts.js";

const src = (text) => `<p class="source">Source: ${text}</p>`;
const last = (key) => SERIES[key].values[10];
const prev = (key) => SERIES[key].values[9];

function pageHead(eyebrow, title, intro) {
  return `<header class="page-head"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

function figureTiles(figs) {
  return `<div class="tiles">${figs.map((f) =>
    `<article class="tile"><p class="tile-label">${f.label}</p>` +
    `<p class="tile-value">${f.value}</p>` +
    `<p class="tile-change ${f.good === false ? "bad" : "good"}">${f.change}${f.suffix === undefined ? " <span>on a year earlier</span>" : (f.suffix ? " <span>" + f.suffix + "</span>" : "")}</p>` +
    `<p class="tile-source">${f.source}</p></article>`).join("")}</div>`;
}

function chartCard(title, note, chartHtml, sourceText) {
  return `<section class="card chart-card"><h2>${title}</h2><p class="card-note">${note}</p>` +
    `<div class="chart">${chartHtml}</div>${src(sourceText)}</section>`;
}

function indicatorCards(items) {
  return `<div class="tiles">${items.map((it) =>
    `<article class="tile"><p class="tile-label">${it.label}</p><p class="tile-value small">${it.value}</p>` +
    `<p class="tile-change">${it.change}</p><p class="tile-source">${it.source}</p></article>`).join("")}</div>`;
}

function regionRows(regions) {
  return regions.map((r) =>
    `<tr><td>${r.name}${r.capital ? ' <span class="tag">capital</span>' : ""}</td>` +
    `<td class="num">${r.pop.toLocaleString("en-US")}</td>` +
    `<td class="num">${r.area.toLocaleString("en-US")}</td>` +
    `<td class="num">${Math.round((r.pop * 1000) / r.area)}</td>` +
    `<td class="num">$${r.gdpPerCapita.toLocaleString("en-US")}</td>` +
    `<td class="num">${r.unemployment.toFixed(1)}%</td>` +
    `<td class="num">${r.lifeExp.toFixed(1)}</td></tr>`).join("");
}

export const VIEWS = {
  overview(state) {
    const figs = keyFigures();
    return pageHead("Aldoria National Statistics Office", "Aldoria in figures",
      "The official statistics of the Republic of Aldoria — population, economy, work, health and education — published by the National Statistics Office and updated on " + META.updated + ".") +
      figureTiles(figs) +
      `<div class="grid-2">` +
      chartCard("Population, 2015–2025", "Aldoria's population grew every year of the last decade, by 7.8% in total.",
        lineChart({ labels: YEARS.map(String), values: SERIES.population.values, format: SERIES.population.format }), SERIES.population.source) +
      chartCard("GDP, 2015–2025", "Output dipped in 2020, then grew for five straight years to $96.4 billion.",
        lineChart({ labels: YEARS.map(String), values: SERIES.gdp.values, format: SERIES.gdp.format, color: "#2f6f9f" }), SERIES.gdp.source) +
      `</div>` +
      `<div class="grid-2"><section class="card"><h2>Latest releases</h2><ul class="releases">` +
      RELEASES.map((r) => `<li><time>${r.date}</time><a href="#/explorer">${r.title}</a><p>${r.note}</p></li>`).join("") +
      `</ul></section>` +
      `<section class="card"><h2>Browse by topic</h2><ul class="topics">` +
      `<li><a href="#/population">Population</a><p>8.42 million people, age structure, the twelve regions.</p></li>` +
      `<li><a href="#/economy">Economy</a><p>GDP, prices, trade and the sectors behind them.</p></li>` +
      `<li><a href="#/labour">Labour</a><p>Jobs, unemployment and pay across the country.</p></li>` +
      `<li><a href="#/health">Health</a><p>How long Aldorians live and how care is provided.</p></li>` +
      `<li><a href="#/education">Education</a><p>Schooling, literacy and qualifications.</p></li>` +
      `<li><a href="#/regions">Regions</a><p>Compare the twelve regions side by side.</p></li>` +
      `</ul></section></div>` +
      `<section class="card"><h2>About these figures</h2><p>Aldoria is a fictional country. Its statistics are a complete, internally consistent demonstration dataset: regional populations add up to the national total, sector shares add to 100%, and every figure names its source publication and year. Read the <a href="#/about">methodology and sources</a> before quoting a number.</p></section>`;
  },

  population(state) {
    const young = AGE_GROUPS.slice(0, 3).reduce((a, g) => a + g.male + g.female, 0);
    const old = AGE_GROUPS.slice(13).reduce((a, g) => a + g.male + g.female, 0);
    return pageHead("Population", "8.42 million Aldorians",
      "Aldoria's population passed 8.4 million in 2025. Growth has slowed as births fell, while the share aged 65 and over keeps rising.") +
      figureTiles([
        { label: "Population, 2025", value: "8.42 m", change: "+0.6%", good: true, source: "ANSO, Population Estimates 2025" },
        { label: "Aged 0–14", value: young.toFixed(1) + "%", change: "of the population", suffix: "", good: true, source: "ANSO, Population Estimates 2025" },
        { label: "Aged 65+", value: old.toFixed(1) + "%", change: "of the population", suffix: "", good: true, source: "ANSO, Population Estimates 2025" },
        { label: "Live births, 2025", value: "93,100", change: "+0.5% on 2024", suffix: "", good: true, source: "ANSO, Vital Statistics 2025" },
      ]) +
      `<div class="grid-2">` +
      chartCard("Population growth, 2015–2025", "Steady growth of about 60,000 people a year.",
        lineChart({ labels: YEARS.map(String), values: SERIES.population.values, format: SERIES.population.format }), SERIES.population.source) +
      chartCard("Births per year, 2015–2025", "Births fell to a low of 88,400 in 2020 and have partly recovered since.",
        barChart({ labels: YEARS.map(String), values: SERIES.births.values, format: SERIES.births.format, color: "#d98e2b" }), SERIES.births.source) +
      `</div>` +
      chartCard("Age structure, 2025", "Men on the left, women on the right. The widest bands are the 25–39 year olds; the population is ageing from the top down.",
        pyramid({ groups: AGE_GROUPS }), "ANSO, Population Estimates 2025") +
      `<section class="card"><h2>Population by region, 2025</h2><p class="card-note">Port Venn holds nearly a quarter of all Aldorians; the Isles of Sarn hold 110,000.</p>` +
      `<div class="table-wrap"><table class="sortable" data-sort="pop" data-dir="desc"><thead><tr>` +
      `<th data-key="name">Region</th><th data-key="pop" class="num">Population</th><th data-key="area" class="num">Area (km²)</th>` +
      `<th data-key="density" class="num">People per km²</th><th data-key="gdpPerCapita" class="num">GDP per person</th>` +
      `<th data-key="unemployment" class="num">Unemployment</th><th data-key="lifeExp" class="num">Life expectancy</th></tr></thead>` +
      `<tbody>${regionRows([...REGIONS].sort((a, b) => b.pop - a.pop))}</tbody></table></div>` +
      `${src("ANSO, Regional Statistics 2025. Click a column heading to sort.")}</section>`;
  },

  economy(state) {
    const n = state.years === "5" ? 5 : state.years === "10" ? 10 : 11;
    const labels = YEARS.slice(-n).map(String);
    return pageHead("Economy", "A $96.4 billion economy",
      "Aldoria's economy grew 2.6% in real terms in 2025. Services produce six in every ten crowns of output; inflation is back inside the 2–3% target band.") +
      figureTiles([
        { label: "GDP, 2025", value: "$96.4 bn", change: "+2.6%", good: true, source: "ANSO, National Accounts 2025" },
        { label: "GDP per capita", value: "$11,448", change: "+1.9%", good: true, source: "ANSO, National Accounts 2025" },
        { label: "Inflation (CPI)", value: "2.4%", change: "−0.5 pp", good: true, source: "ANSO, Consumer Price Index, Oct 2025" },
        { label: "Trade balance", value: "−$1.2 bn", change: "deficit narrowed", suffix: "", good: true, source: "ANSO, External Trade 2025" },
      ]) +
      `<section class="card"><div class="card-head"><h2>GDP and growth</h2><label class="range-picker">Show <select id="year-range" aria-label="Years shown"><option value="11"${n === 11 ? " selected" : ""}>All years (2015–2025)</option><option value="10"${n === 10 ? " selected" : ""}>Last 10 years</option><option value="5"${n === 5 ? " selected" : ""}>Last 5 years</option></select></label></div>` +
      `<div class="grid-2"><div class="chart">${lineChart({ labels, values: SERIES.gdp.values.slice(-n), format: SERIES.gdp.format, color: "#2f6f9f" })}</div>` +
      `<div class="chart">${barChart({ labels, values: SERIES.gdpGrowth.values.slice(-n), format: SERIES.gdpGrowth.format, color: "#0e6b5c" })}</div></div>` +
      `<p class="card-note">Left: GDP in billion US dollars. Right: real GDP growth, % per year — the 2020 bar is the pandemic contraction.</p>${src("ANSO, National Accounts 2025")}</section>` +
      `<div class="grid-2">` +
      chartCard("What Aldoria produces, 2025", "Services dominate; manufacturing is the largest single goods sector.",
        donutChart({ items: SECTORS, colors: PALETTE, centerLabel: "GVA share", centerValue: "100%" }), "ANSO, National Accounts 2025") +
      chartCard("Inflation, 2015–2025", "Prices spiked to 5.8% in 2022 and have fallen every year since.",
        lineChart({ labels: YEARS.map(String), values: SERIES.inflation.values, format: SERIES.inflation.format, color: "#b4452f" }), "ANSO, Consumer Price Index, October 2025") +
      `</div>` +
      `<div class="grid-2">` +
      chartCard("Exports and imports, 2015–2025", "Both trade flows are about 40% larger than a decade ago; the deficit narrowed to $1.2 billion.",
        lineChart({ labels: YEARS.map(String), values: SERIES.exports.values, format: SERIES.exports.format, color: "#0e6b5c" }), "ANSO, External Trade 2025") +
      chartCard("Where exports go, 2025", "Nordmark takes the largest share, at 18.4% of goods exports.",
        hbarChart({ items: TRADE_PARTNERS.map((t) => ({ name: t.name, value: t.share })), format: (v) => v.toFixed(1) + "%", maxLabel: 150 }), "ANSO, External Trade 2025") +
      `</div>`;
  },

  labour(state) {
    return pageHead("Labour", "4.13 million people in work",
      "Unemployment fell to 4.8% in the third quarter of 2025, the lowest since 2019. The median monthly wage reached $1,140.") +
      figureTiles([
        { label: "Unemployment", value: "4.8%", change: "−0.1 pp", good: true, source: "ANSO, Labour Force Survey Q3 2025" },
        { label: "Employment", value: "4.13 m", change: "+1.0%", good: true, source: "ANSO, Labour Force Survey Q3 2025" },
        { label: "Median monthly wage", value: "$1,140", change: "+3.4%", good: true, source: "ANSO, Earnings Survey 2025" },
        { label: "Youth unemployment (15–24)", value: "11.6%", change: "−0.7 pp", good: true, source: "ANSO, Labour Force Survey Q3 2025" },
      ]) +
      `<div class="grid-2">` +
      chartCard("Unemployment rate, 2015–2025", "The pandemic pushed unemployment to 6.9% in 2020; it has fallen every year since.",
        lineChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, format: SERIES.unemployment.format, color: "#b4452f" }), SERIES.unemployment.source) +
      chartCard("Median monthly wage, 2015–2025", "Pay rose 40% over the decade, outpacing prices in all but two years.",
        lineChart({ labels: YEARS.map(String), values: SERIES.medianWage.values, format: SERIES.medianWage.format }), SERIES.medianWage.source) +
      `</div>` +
      `<div class="grid-2">` +
      chartCard("Where Aldorians work, 2025", "More than two in three jobs are in services.",
        donutChart({ items: EMPLOYMENT_SECTORS, colors: PALETTE, centerLabel: "Jobs", centerValue: "4.13 m" }), "ANSO, Labour Force Survey Q3 2025") +
      `<section class="card"><h2>Unemployment by region, 2025</h2><p class="card-note">Mireland has the highest rate at 7.2%; Port Venn the lowest at 4.1%.</p>` +
      `<div class="chart">${hbarChart({ items: [...REGIONS].sort((a, b) => b.unemployment - a.unemployment).map((r) => ({ name: r.name, value: r.unemployment })), format: (v) => v.toFixed(1) + "%", color: "#b4452f", maxLabel: 140 })}</div>` +
      `${src("ANSO, Regional Statistics 2025")}</section></div>`;
  },

  health() {
    return pageHead("Health", "Living longer, living healthier",
      "Life expectancy reached 78.4 years in 2025. Infant mortality fell to 3.8 per 1,000 births — the lowest ever recorded in Aldoria.") +
      indicatorCards(HEALTH) +
      `<div class="grid-2">` +
      chartCard("Life expectancy at birth, 2015–2025", "A dip in 2020, then a steady climb to 78.4 years.",
        lineChart({ labels: YEARS.map(String), values: SERIES.lifeExpectancy.values, format: SERIES.lifeExpectancy.format }), SERIES.lifeExpectancy.source) +
      `<section class="card"><h2>How care is organised</h2><ul class="facts">` +
      `<li><strong>214</strong> public hospitals and <strong>486</strong> community clinics serve the twelve regions.</li>` +
      `<li>Every resident is covered by the National Health Fund, funded from general taxation since 1998.</li>` +
      `<li><strong>31</strong> doctors per 10,000 people — up from 27 in 2015.</li>` +
      `<li>Smoking among adults fell from 24.1% in 2015 to 16.2% in 2025.</li></ul>` +
      `${src("ANSO, Health Facilities Register 2025; ANSO, Health Behaviour Survey 2025")}</section></div>`;
  },

  education() {
    return pageHead("Education", "Nine in ten finish school",
      "Secondary completion reached 91.7% in 2025 and 41.2% of 25–34 year olds hold a tertiary qualification — double the 2015 figure.") +
      indicatorCards(EDUCATION) +
      `<div class="grid-2"><section class="card"><h2>Schooling in Aldoria</h2><ul class="facts">` +
      `<li>School is compulsory from age 6 to 16; primary and secondary education are free.</li>` +
      `<li><strong>1,240</strong> primary schools and <strong>380</strong> secondary schools, with 16.8 pupils per teacher in primary schools.</li>` +
      `<li>There are <strong>14</strong> public universities and <strong>22</strong> technical colleges.</li>` +
      `<li>Girls now outnumber boys in tertiary enrolment, 54% to 46%.</li></ul>` +
      `${src("ANSO, Education Statistics 2025")}</section>` +
      `<section class="card"><h2>Attainment is rising</h2><p class="card-note">Share of 25–34 year olds with a tertiary qualification.</p>` +
      `<div class="chart">${barChart({ labels: YEARS.map(String), values: [20.4, 22.1, 24.0, 26.3, 28.5, 30.2, 33.1, 36.0, 38.4, 39.9, 41.2], format: (v) => v.toFixed(1) + "%" })}</div>` +
      `${src("ANSO, Education Statistics 2025")}</section></div>`;
  },

  environment() {
    return pageHead("Environment", "A greener grid every year",
      "Renewables supplied 38.4% of Aldoria's electricity in 2025, up from 24.1% in 2015. Emissions per person fell for the fourth year running.") +
      indicatorCards(ENVIRONMENT) +
      `<div class="grid-2"><section class="card"><h2>Renewable share of electricity, 2015–2025</h2>` +
      `<div class="chart">${barChart({ labels: YEARS.map(String), values: [24.1, 25.8, 27.3, 29.0, 30.6, 31.9, 33.8, 35.2, 36.3, 37.1, 38.4], format: (v) => v.toFixed(1) + "%", color: "#2f6f9f" })}</div>` +
      `${src("ANSO, Energy Balance 2025")}</section>` +
      `<section class="card"><h2>CO₂ per person, 2015–2025</h2>` +
      `<div class="chart">${lineChart({ labels: YEARS.map(String), values: [5.6, 5.4, 5.3, 5.1, 4.9, 4.6, 4.5, 4.4, 4.3, 4.2, 4.1], format: (v) => v.toFixed(1) + " t", color: "#b4452f" })}</div>` +
      `${src("ANSO, Environment Accounts 2025")}</section></div>`;
  },

  regions(state) {
    const a = REGIONS.find((r) => r.name === state.compareA) || REGIONS[0];
    const b = REGIONS.find((r) => r.name === state.compareB) || REGIONS[1];
    const opt = (sel) => REGIONS.map((r) => `<option${r.name === sel ? " selected" : ""}>${r.name}</option>`).join("");
    const row = (label, va, vb, fmt) =>
      `<tr><td>${label}</td><td class="num">${fmt(va)}</td><td class="num">${fmt(vb)}</td></tr>`;
    return pageHead("Regions", "Twelve regions, one country",
      "From Port Venn's 1.92 million people to the Isles of Sarn's 110,000. Sort the table, or pick any two regions to compare directly.") +
      `<section class="card"><h2>Compare two regions</h2><div class="compare-pickers">` +
      `<label>First region <select id="compare-a" aria-label="First region">${opt(a.name)}</select></label>` +
      `<label>Second region <select id="compare-b" aria-label="Second region">${opt(b.name)}</select></label></div>` +
      `<div class="table-wrap"><table><thead><tr><th>Indicator</th><th class="num">${a.name}</th><th class="num">${b.name}</th></tr></thead><tbody>` +
      row("Population", a.pop * 1000, b.pop * 1000, (v) => v.toLocaleString("en-US")) +
      row("Area (km²)", a.area, b.area, (v) => v.toLocaleString("en-US")) +
      row("People per km²", (a.pop * 1000) / a.area, (b.pop * 1000) / b.area, (v) => Math.round(v).toLocaleString("en-US")) +
      row("GDP per person", a.gdpPerCapita, b.gdpPerCapita, (v) => "$" + v.toLocaleString("en-US")) +
      row("Unemployment", a.unemployment, b.unemployment, (v) => v.toFixed(1) + "%") +
      row("Life expectancy", a.lifeExp, b.lifeExp, (v) => v.toFixed(1) + " years") +
      `</tbody></table></div>${src("ANSO, Regional Statistics 2025")}</section>` +
      `<section class="card"><h2>All regions, 2025</h2><p class="card-note">Click a column heading to sort. Populations are in thousands.</p>` +
      `<div class="table-wrap"><table class="sortable" data-sort="pop" data-dir="desc"><thead><tr>` +
      `<th data-key="name">Region</th><th data-key="pop" class="num">Population (000s)</th><th data-key="area" class="num">Area (km²)</th>` +
      `<th data-key="density" class="num">People per km²</th><th data-key="gdpPerCapita" class="num">GDP per person</th>` +
      `<th data-key="unemployment" class="num">Unemployment</th><th data-key="lifeExp" class="num">Life expectancy</th></tr></thead>` +
      `<tbody>${regionRows([...REGIONS].sort((x, y) => y.pop - x.pop))}</tbody></table></div>` +
      `${src("ANSO, Regional Statistics 2025")}</section>`;
  },

  explorer(state) {
    const rows = allIndicators();
    const q = (state.q || "").toLowerCase();
    const topic = state.topic || "All topics";
    const filtered = rows.filter((r) =>
      (topic === "All topics" || r.topic === topic) &&
      (!q || (r.indicator + " " + r.value + " " + r.source).toLowerCase().includes(q)));
    const opts = TOPICS.map((t) => `<option${t === topic ? " selected" : ""}>${t}</option>`).join("");
    return pageHead("Data explorer", "Every indicator in one place",
      "Search all " + rows.length + " headline indicators, filter by topic, and download the result as a CSV file. Every value names its source and year.") +
      `<section class="card"><div class="explorer-bar">` +
      `<label class="search-box"><span class="visually-hidden">Search indicators</span><input id="explorer-q" type="search" placeholder="Search indicators, e.g. unemployment" value="${state.q || ""}" aria-label="Search indicators"></label>` +
      `<label>Topic <select id="explorer-topic" aria-label="Filter by topic">${opts}</select></label>` +
      `<button id="download-csv" type="button">Download CSV</button></div>` +
      `<p class="card-note" id="explorer-count">${filtered.length} of ${rows.length} indicators shown.</p>` +
      `<div class="table-wrap"><table class="sortable" data-sort="indicator" data-dir="asc"><thead><tr>` +
      `<th data-key="topic">Topic</th><th data-key="indicator">Indicator</th><th data-key="value">Value</th>` +
      `<th data-key="year" class="num">Year</th><th data-key="change">Change</th><th data-key="source">Source</th></tr></thead><tbody>` +
      filtered.map((r) => `<tr><td>${r.topic}</td><td>${r.indicator}</td><td>${r.value}</td><td class="num">${r.year}</td><td>${r.change}</td><td class="source-cell">${r.source}</td></tr>`).join("") +
      `</tbody></table></div>` +
      (filtered.length === 0 ? `<p class="empty">No indicators match that search. Try a different word, or clear the topic filter.</p>` : "") +
      `${src("All figures: Aldoria National Statistics Office, Statistical Yearbook 2025.")}</section>`;
  },

  about() {
    return pageHead("About", "How Aldoria's statistics are made",
      "The Aldoria National Statistics Office (ANSO) is the country's independent statistical authority. It publishes the figures on this site under the Statistics Act 2012.") +
      `<section class="card"><h2>Methods in brief</h2><ul class="facts">` +
      `<li><strong>Population</strong> — annual estimates from the civil register, benchmarked to the 2021 census.</li>` +
      `<li><strong>National accounts</strong> — compiled to the System of National Accounts 2008; GDP in US dollars at the 2025 average exchange rate.</li>` +
      `<li><strong>Labour force</strong> — quarterly survey of 24,000 households; unemployment follows the ILO definition.</li>` +
      `<li><strong>Prices</strong> — consumer price index from 18,000 price quotes in 42 towns each month.</li>` +
      `<li><strong>Revisions</strong> — figures are revised when better data arrive; the latest release always supersedes earlier ones.</li></ul></section>` +
      `<section class="card"><h2>How to cite a figure</h2><p>“Population, 8.42 million (2025). Aldoria National Statistics Office, Population Estimates 2025.” Every figure on this site names its source publication and reference year beside it.</p>` +
      `<h2>Using the data</h2><p>All figures on this site are free to reuse with attribution to the Aldoria National Statistics Office. The data explorer offers a CSV download of every headline indicator.</p>` +
      `<h2>Contact</h2><p>Statistics House, 1 Meridian Square, Port Venn, Aldoria · enquiries@anso.aldoria.example · +555 014 2200</p></section>` +
      `<section class="card"><h2>A note on this site</h2><p>Aldoria is a fictional country and this is a demonstration statistics portal. Its figures are invented but internally consistent, so the site works exactly as a real national statistics site would — the same pages, charts, tables and downloads, with nothing left as a placeholder.</p></section>`;
  },
};

export const ROUTES = [
  { hash: "#/", name: "Overview", view: "overview" },
  { hash: "#/population", name: "Population", view: "population" },
  { hash: "#/economy", name: "Economy", view: "economy" },
  { hash: "#/labour", name: "Labour", view: "labour" },
  { hash: "#/health", name: "Health", view: "health" },
  { hash: "#/education", name: "Education", view: "education" },
  { hash: "#/environment", name: "Environment", view: "environment" },
  { hash: "#/regions", name: "Regions", view: "regions" },
  { hash: "#/explorer", name: "Data explorer", view: "explorer" },
  { hash: "#/about", name: "About", view: "about" },
];
