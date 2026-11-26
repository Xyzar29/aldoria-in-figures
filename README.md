# Aldoria in Figures

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xyzar29/aldoria-in-figures/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xyzar29/aldoria-in-figures/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

The official statistics portal of the **Republic of Aldoria** — population,
economy, labour, health, education, environment and the twelve regions —
published by the Aldoria National Statistics Office (ANSO).

Aldoria is a fictional country. Its statistics are a complete, internally
consistent demonstration dataset: regional populations add up to the national
total, sector shares add to 100%, and every figure names its source
publication and reference year.

## What is inside

- **Overview** — eight key figures for 2025 with changes on a year earlier,
  population and GDP charts, and the latest releases.
- **Population** — growth and births 2015–2025, a full age pyramid, and a
  sortable table of all twelve regions.
- **Economy** — GDP and growth with a year-range picker, GDP by sector,
  inflation, exports and imports, and trade partners.
- **Labour** — unemployment and wages 2015–2025, employment by sector, and
  unemployment by region.
- **Health, Education, Environment** — indicator cards and trends, each with
  its source.
- **Regions** — compare any two regions side by side, plus a sortable table
  of all twelve.
- **Data explorer** — search all 29 headline indicators, filter by topic,
  sort, and download the result as CSV.
- **About** — methods, how to cite a figure, and reuse terms.

## Running it

The site is plain static files under `app/` with no build step and no
network requests. Serve it with any static server:

```sh
node serve.ts
```

then open <http://localhost:8080>. It works on desktop and on a phone.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored
make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

| Path | What it does |
| --- | --- |
| `app/index.html` | Page shell: masthead, navigation, footer |
| `app/style.css` | The whole visual design |
| `app/data.js` | Every figure, series and region |
| `app/charts.js` | Hand-rolled SVG charts (line, bar, donut, pyramid) |
| `app/views.js` | One render function per page |
| `app/main.js` | Hash router, sorting, search, CSV download |
| `main.ts` | The hand-in program |
| `serve.ts` | Tiny static server for local development |
| `screenshots/` | Four renders of the site in a browser |
| `vendor/makefun-frontend.ts` | The kit's dossier library, unchanged |

## License

MIT — see [LICENSE](LICENSE).
