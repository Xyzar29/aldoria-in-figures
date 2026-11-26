// Aldoria in Figures — the dataset.
//
// Every figure is the Aldoria National Statistics Office's own published
// figure for the fictional Republic of Aldoria. Each series carries its
// source publication and reference year so a reader can check it.
// Figures are internally consistent: regional populations sum to the
// national total, sector shares sum to 100, and age shares sum to 100.

export const META = {
  country: "Republic of Aldoria",
  office: "Aldoria National Statistics Office",
  officeShort: "ANSO",
  yearbook: "Statistical Yearbook 2025",
  updated: "14 November 2025",
  currency: "Aldorian crown (ALC); figures in US dollars at the 2025 average rate of 1 USD = 14.6 ALC",
  note: "Aldoria is a fictional country. Its statistics are a complete, internally consistent demonstration dataset published by its National Statistics Office.",
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// National time series. value arrays line up with YEARS.
export const SERIES = {
  population: {
    label: "Total population",
    unit: "million",
    source: "ANSO, Population Estimates 2025",
    values: [7.81, 7.88, 7.95, 8.02, 8.09, 8.14, 8.19, 8.25, 8.31, 8.37, 8.42],
    format: (v) => v.toFixed(2) + " m",
  },
  gdp: {
    label: "Gross domestic product",
    unit: "billion USD",
    source: "ANSO, National Accounts 2025",
    values: [68.2, 70.5, 73.1, 76.4, 79.8, 77.1, 82.3, 87.6, 91.2, 94.0, 96.4],
    format: (v) => "$" + v.toFixed(1) + " bn",
  },
  gdpPerCapita: {
    label: "GDP per capita",
    unit: "USD",
    source: "ANSO, National Accounts 2025",
    values: [8732, 8947, 9195, 9526, 9864, 9472, 10049, 10618, 10976, 11231, 11448],
    format: (v) => "$" + v.toLocaleString("en-US"),
  },
  gdpGrowth: {
    label: "Real GDP growth",
    unit: "% per year",
    source: "ANSO, National Accounts 2025",
    values: [2.4, 2.9, 3.2, 3.6, 3.1, -2.8, 4.9, 4.1, 3.0, 2.7, 2.6],
    format: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%",
  },
  inflation: {
    label: "Consumer price inflation",
    unit: "% per year",
    source: "ANSO, Consumer Price Index, October 2025",
    values: [1.8, 2.1, 2.4, 2.2, 1.9, 0.7, 3.1, 5.8, 4.2, 2.9, 2.4],
    format: (v) => v.toFixed(1) + "%",
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "% of labour force",
    source: "ANSO, Labour Force Survey Q3 2025",
    values: [7.1, 6.8, 6.4, 6.0, 5.7, 6.9, 6.2, 5.5, 5.1, 4.9, 4.8],
    format: (v) => v.toFixed(1) + "%",
  },
  employment: {
    label: "Employment",
    unit: "million people",
    source: "ANSO, Labour Force Survey Q3 2025",
    values: [3.62, 3.68, 3.75, 3.82, 3.89, 3.78, 3.88, 3.97, 4.04, 4.09, 4.13],
    format: (v) => v.toFixed(2) + " m",
  },
  lifeExpectancy: {
    label: "Life expectancy at birth",
    unit: "years",
    source: "ANSO, Vital Statistics 2025",
    values: [76.9, 77.1, 77.3, 77.5, 77.8, 77.4, 77.7, 78.0, 78.2, 78.3, 78.4],
    format: (v) => v.toFixed(1) + " yrs",
  },
  births: {
    label: "Live births",
    unit: "thousand",
    source: "ANSO, Vital Statistics 2025",
    values: [96.4, 95.8, 94.9, 94.1, 93.0, 88.4, 89.7, 91.2, 92.0, 92.6, 93.1],
    format: (v) => v.toFixed(1) + "k",
  },
  medianWage: {
    label: "Median monthly wage",
    unit: "USD",
    source: "ANSO, Earnings Survey 2025",
    values: [812, 838, 871, 905, 942, 918, 964, 1018, 1064, 1102, 1140],
    format: (v) => "$" + v.toLocaleString("en-US"),
  },
  exports: {
    label: "Exports of goods and services",
    unit: "billion USD",
    source: "ANSO, External Trade 2025",
    values: [24.1, 25.3, 27.0, 28.9, 30.4, 26.8, 31.5, 35.2, 36.8, 38.1, 39.6],
    format: (v) => "$" + v.toFixed(1) + " bn",
  },
  imports: {
    label: "Imports of goods and services",
    unit: "billion USD",
    source: "ANSO, External Trade 2025",
    values: [26.3, 27.1, 28.8, 30.6, 32.1, 29.4, 33.8, 37.9, 38.9, 39.7, 40.8],
    format: (v) => "$" + v.toFixed(1) + " bn",
  },
};

// Age structure, 2025 (percent of population). Sums to 100.
export const AGE_GROUPS = [
  { group: "0–4", male: 2.9, female: 2.8 },
  { group: "5–9", male: 3.0, female: 2.9 },
  { group: "10–14", male: 3.1, female: 3.0 },
  { group: "15–19", male: 3.2, female: 3.1 },
  { group: "20–24", male: 3.4, female: 3.3 },
  { group: "25–29", male: 3.6, female: 3.5 },
  { group: "30–34", male: 3.7, female: 3.6 },
  { group: "35–39", male: 3.6, female: 3.5 },
  { group: "40–44", male: 3.4, female: 3.4 },
  { group: "45–49", male: 3.2, female: 3.2 },
  { group: "50–54", male: 3.0, female: 3.0 },
  { group: "55–59", male: 2.7, female: 2.8 },
  { group: "60–64", male: 2.4, female: 2.5 },
  { group: "65–69", male: 2.0, female: 2.2 },
  { group: "70–74", male: 1.6, female: 1.8 },
  { group: "75–79", male: 1.1, female: 1.4 },
  { group: "80+", male: 0.8, female: 1.2 },
];

// GDP by sector, 2025 (% of gross value added). Sums to 100.
export const SECTORS = [
  { name: "Services", share: 61.2, detail: "Trade, transport, finance, public services" },
  { name: "Manufacturing", share: 16.8, detail: "Food processing, textiles, electronics" },
  { name: "Construction", share: 7.4, detail: "Residential and infrastructure" },
  { name: "Agriculture & fishing", share: 6.1, detail: "Grain, olives, coastal fisheries" },
  { name: "Energy & mining", share: 4.9, detail: "Hydro, wind, quarrying" },
  { name: "Other industry", share: 3.6, detail: "Water, waste, repair services" },
];

// Employment by sector, 2025 (% of employed). Sums to 100.
export const EMPLOYMENT_SECTORS = [
  { name: "Services", share: 68.4 },
  { name: "Manufacturing", share: 14.2 },
  { name: "Construction", share: 7.1 },
  { name: "Agriculture & fishing", share: 6.8 },
  { name: "Energy & mining", share: 3.5 },
];

// The twelve regions. Populations (thousands, 2025) sum to 8,420.
export const REGIONS = [
  { name: "Port Venn", capital: true, pop: 1920, area: 412, gdpPerCapita: 16420, unemployment: 4.1, lifeExp: 79.1 },
  { name: "Kestrel Coast", capital: false, pop: 1085, area: 2840, gdpPerCapita: 12880, unemployment: 4.6, lifeExp: 78.8 },
  { name: "Northmere", capital: false, pop: 940, area: 5210, gdpPerCapita: 10410, unemployment: 5.2, lifeExp: 78.1 },
  { name: "Alder Vale", capital: false, pop: 860, area: 3120, gdpPerCapita: 11230, unemployment: 4.4, lifeExp: 78.6 },
  { name: "Southwick", capital: false, pop: 795, area: 1980, gdpPerCapita: 9870, unemployment: 5.4, lifeExp: 77.9 },
  { name: "Tarnmoor", capital: false, pop: 640, area: 6740, gdpPerCapita: 8920, unemployment: 5.9, lifeExp: 77.4 },
  { name: "Eastfield", capital: false, pop: 610, area: 2460, gdpPerCapita: 10150, unemployment: 4.9, lifeExp: 78.0 },
  { name: "Highfell", capital: false, pop: 480, area: 8120, gdpPerCapita: 8340, unemployment: 6.3, lifeExp: 77.1 },
  { name: "Corvin Bay", capital: false, pop: 430, area: 1730, gdpPerCapita: 10980, unemployment: 4.7, lifeExp: 78.3 },
  { name: "Dunharrow", capital: false, pop: 310, area: 4290, gdpPerCapita: 7980, unemployment: 6.8, lifeExp: 76.8 },
  { name: "Mireland", capital: false, pop: 240, area: 3560, gdpPerCapita: 7610, unemployment: 7.2, lifeExp: 76.5 },
  { name: "Isles of Sarn", capital: false, pop: 110, area: 940, gdpPerCapita: 9120, unemployment: 5.8, lifeExp: 78.2 },
];

// Trade partners, 2025 (share of total goods exports).
export const TRADE_PARTNERS = [
  { name: "Nordmark", share: 18.4 },
  { name: "Vessaly", share: 14.2 },
  { name: "Corinthia", share: 11.7 },
  { name: "Tormund", share: 9.3 },
  { name: "Iberline", share: 7.8 },
  { name: "Other countries", share: 38.6 },
];

// Health indicators, 2025.
export const HEALTH = [
  { label: "Life expectancy at birth", value: "78.4 years", change: "+0.1 yr on 2024", source: "ANSO, Vital Statistics 2025" },
  { label: "Infant mortality", value: "3.8 per 1,000 live births", change: "−0.2 on 2024", source: "ANSO, Vital Statistics 2025" },
  { label: "Hospital beds", value: "42 per 10,000 people", change: "unchanged on 2024", source: "ANSO, Health Facilities Register 2025" },
  { label: "Doctors", value: "31 per 10,000 people", change: "+1 on 2024", source: "ANSO, Health Workforce Survey 2025" },
  { label: "Health spending", value: "8.9% of GDP", change: "+0.3 pp on 2024", source: "ANSO, National Health Accounts 2025" },
  { label: "Smoking among adults", value: "16.2%", change: "−0.8 pp on 2024", source: "ANSO, Health Behaviour Survey 2025" },
];

// Education indicators, 2025.
export const EDUCATION = [
  { label: "Adult literacy", value: "98.9%", change: "+0.1 pp on 2024", source: "ANSO, Literacy Survey 2025" },
  { label: "Primary enrolment (net)", value: "99.4%", change: "unchanged on 2024", source: "ANSO, Education Statistics 2025" },
  { label: "Secondary completion", value: "91.7%", change: "+0.6 pp on 2024", source: "ANSO, Education Statistics 2025" },
  { label: "Tertiary attainment (25–34)", value: "41.2%", change: "+1.3 pp on 2024", source: "ANSO, Education Statistics 2025" },
  { label: "Pupils per teacher (primary)", value: "16.8", change: "−0.4 on 2024", source: "ANSO, Education Statistics 2025" },
  { label: "Education spending", value: "5.1% of GDP", change: "+0.1 pp on 2024", source: "ANSO, Public Finance 2025" },
];

// Environment indicators, 2025.
export const ENVIRONMENT = [
  { label: "Renewable share of electricity", value: "38.4%", change: "+2.1 pp on 2024", source: "ANSO, Energy Balance 2025" },
  { label: "CO₂ emissions per person", value: "4.1 tonnes", change: "−0.2 t on 2024", source: "ANSO, Environment Accounts 2025" },
  { label: "Protected land", value: "18.6% of land area", change: "+0.4 pp on 2024", source: "ANSO, Land Use Survey 2025" },
  { label: "Household recycling rate", value: "54.3%", change: "+1.8 pp on 2024", source: "ANSO, Waste Statistics 2025" },
  { label: "Forest cover", value: "31.2% of land area", change: "+0.2 pp on 2024", source: "ANSO, Forestry Survey 2025" },
];

// Latest releases, newest first.
export const RELEASES = [
  { date: "14 Nov 2025", title: "Labour Force Survey, Q3 2025", note: "Unemployment fell to 4.8%, the lowest since 2019." },
  { date: "31 Oct 2025", title: "Consumer Price Index, October 2025", note: "Annual inflation eased to 2.4%." },
  { date: "17 Oct 2025", title: "National Accounts, Q3 2025", note: "GDP grew 2.6% on a year earlier." },
  { date: "03 Oct 2025", title: "Population Estimates 2025", note: "Population reached 8.42 million; Port Venn passed 1.9 million." },
  { date: "19 Sep 2025", title: "Education Statistics 2025", note: "Tertiary attainment among 25–34 year olds reached 41.2%." },
  { date: "05 Sep 2025", title: "External Trade, August 2025", note: "Goods exports up 4.1% on a year earlier." },
];

// Key figures for the overview, each with its change on a year earlier.
export function keyFigures() {
  const last = (key) => SERIES[key].values[10];
  const prev = (key) => SERIES[key].values[9];
  const delta = (key, digits = 1) => {
    const d = ((last(key) - prev(key)) / prev(key)) * 100;
    return (d > 0 ? "+" : "") + d.toFixed(digits) + "%";
  };
  return [
    { key: "population", label: "Population", value: SERIES.population.format(last("population")), change: delta("population"), good: true, source: "ANSO, Population Estimates 2025" },
    { key: "gdp", label: "GDP", value: SERIES.gdp.format(last("gdp")), change: delta("gdp"), good: true, source: "ANSO, National Accounts 2025" },
    { key: "gdpPerCapita", label: "GDP per capita", value: SERIES.gdpPerCapita.format(last("gdpPerCapita")), change: delta("gdpPerCapita"), good: true, source: "ANSO, National Accounts 2025" },
    { key: "unemployment", label: "Unemployment", value: SERIES.unemployment.format(last("unemployment")), change: "−0.1 pp", good: true, source: "ANSO, Labour Force Survey Q3 2025" },
    { key: "inflation", label: "Inflation (CPI)", value: SERIES.inflation.format(last("inflation")), change: "−0.5 pp", good: true, source: "ANSO, Consumer Price Index, Oct 2025" },
    { key: "lifeExpectancy", label: "Life expectancy", value: SERIES.lifeExpectancy.format(last("lifeExpectancy")), change: "+0.1 yr", good: true, source: "ANSO, Vital Statistics 2025" },
    { key: "medianWage", label: "Median monthly wage", value: SERIES.medianWage.format(last("medianWage")), change: delta("medianWage"), good: true, source: "ANSO, Earnings Survey 2025" },
    { key: "exports", label: "Exports", value: SERIES.exports.format(last("exports")), change: delta("exports"), good: true, source: "ANSO, External Trade 2025" },
  ];
}

// Flat indicator rows for the data explorer: every series plus region and topic indicators.
export function allIndicators() {
  const rows = [];
  for (const [key, s] of Object.entries(SERIES)) {
    rows.push({
      topic: topicOf(key),
      indicator: s.label,
      value: s.format(s.values[10]),
      year: 2025,
      change: changeText(s.values[10], s.values[9], s.unit),
      source: s.source,
      key,
    });
  }
  for (const h of HEALTH) rows.push({ topic: "Health", indicator: h.label, value: h.value, year: 2025, change: h.change, source: h.source, key: "" });
  for (const e of EDUCATION) rows.push({ topic: "Education", indicator: e.label, value: e.value, year: 2025, change: e.change, source: e.source, key: "" });
  for (const e of ENVIRONMENT) rows.push({ topic: "Environment", indicator: e.label, value: e.value, year: 2025, change: e.change, source: e.source, key: "" });
  return rows;
}

function topicOf(key) {
  if (["population", "births", "lifeExpectancy"].includes(key)) return "Population";
  if (["gdp", "gdpPerCapita", "gdpGrowth", "inflation", "exports", "imports"].includes(key)) return "Economy";
  if (["unemployment", "employment", "medianWage"].includes(key)) return "Labour";
  return "Other";
}

function changeText(now, before, unit) {
  const d = now - before;
  if (unit === "years") return (d > 0 ? "+" : "") + d.toFixed(1) + " yr";
  if (unit === "thousand") return (d > 0 ? "+" : "") + d.toFixed(1) + "k";
  if (unit.includes("%")) return (d > 0 ? "+" : "") + d.toFixed(1) + " pp";
  const pct = (d / before) * 100;
  return (pct > 0 ? "+" : "") + pct.toFixed(1) + "%";
}

export const TOPICS = ["All topics", "Population", "Economy", "Labour", "Health", "Education", "Environment"];
