# PULSE

An analytics dashboard front end. Every chart is drawn by hand in SVG, with no chart library.

![PULSE dashboard](docs/preview.png)

**Live demo:** https://elsaeed2005.github.io/pulse/

React 18 · Vite · hand-built SVG charts

## What it does

- 7, 30 and 90 day ranges, with every number recomputed from the same dataset
- Revenue area chart with a hover crosshair and a tooltip that follows the pointer
- Traffic source donut, user bar series and KPI cards with sparklines
- Orders table with status chips
- Dark and light theme, remembered in `localStorage` under `pulse-theme`
- Data access behind `src/api/dashApi.js`, mock data in `src/data/mock.js`

## Structure

| Path | What it holds |
| --- | --- |
| `src/App.jsx` | Layout, range and theme state, data loading |
| `src/components/Charts.jsx` | Area chart, donut, bars and sparkline, all in SVG |
| `src/components/Kpi.jsx` | KPI cards |
| `src/components/OrdersTable.jsx` | Orders table |
| `src/api/dashApi.js` | Data layer |
| `src/data/mock.js` | Mock dataset |
| `src/styles/app.css` | All styling |

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # production build in dist/
```

The production build is committed to `docs/` and served by GitHub Pages from there.
