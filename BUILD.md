# Build report

## Before / After

The baseline was measured with the original eager route imports. The after-build values come from `npm run build` after route splitting and manual chunks were enabled.

| Measure | Before | After |
| --- | ---: | ---: |
| JavaScript files | 1 | 11 |
| Total JavaScript | 305.13 kB | 309.96 kB |
| Total JavaScript gzip | 95.89 kB | 100.94 kB |
| Largest JavaScript chunk | `index-DLu5l9Si.js` — 305.13 kB | `react-vendor-CqclAfjx.js` — 210.06 kB |

The after total includes every on-demand chunk. The initial route now loads shared application code plus only the active route; the increase in total bytes is the normal overhead of chunk boundaries and source-map-enabled analysis.

## Chunk map

| Emitted chunk | Contents |
| --- | --- |
| `index-D4uUZJzU.js` | Application entry, router shell, layout, providers, shared UI, and CSS bootstrap |
| `react-vendor-CqclAfjx.js` | React, React DOM, and React Router vendor code |
| `query-Ia3HVBLf.js` | TanStack React Query and query-core |
| `Home-ClubQNaW.js` | `/` Home route |
| `Users-OcuaDkBq.js` | `/users` route, UserCard, Zustand UI store |
| `UserDetail-Bzbvf1Cd.js` | `/users/:id` route |
| `Login-BPa-2Pq5.js` | `/login` route |
| `NotFound-BkYuqNHc.js` | Catch-all route |
| `modern-SS2-fcU1.js` | React Query Devtools, loaded only after “Load query tools” is clicked |
| `useUsers-DWlcuYVp.js` | Shared API and user-query hook code |
| `rolldown-runtime-Dl_DZoUm.js` | Rolldown runtime helpers |

The Users link also prefetches its route module on pointer hover with a dynamic `import()`. On a cold visit, `Users-OcuaDkBq.js` is not requested until the Users route is opened or prefetched.

## Treemap screenshot

The generated interactive treemap is [dist/stats.html](dist/stats.html). Open that file after a build to inspect module sizes and gzip estimates. The report was generated with `gzipSize: true` and `open: false`.

## Top 3 offenders

The largest modules shown in the treemap are:

| Module | Approx. rendered size | Action |
| --- | ---: | --- |
| `react-dom/cjs/react-dom.production.js` | 529 kB | Accept; it is framework runtime code and is isolated in the long-lived React vendor chunk. |
| `react-router/dist/development/chunk-Z7SQORRT.mjs` | 93 kB | Accept for this small app; keep it cached in the vendor chunk and reassess if the router footprint grows. |
| `react/cjs/react.production.js` | 16 kB | Accept; React is required by every route and is already part of the vendor split. |

The devtools package is intentionally lazy-loaded, so it does not affect the initial route payload.

## Webpack mapping

The equivalent high-level Webpack configuration would use an entry, content-hashed output, and `splitChunks`:

```js
// webpack.config.js — explanation-only mapping
module.exports = {
  entry: './src/main.jsx',
  output: { filename: '[name].[contenthash].js', clean: true },
  optimization: {
    splitChunks: { chunks: 'all' },
  },
  module: {
    rules: [
      { test: /\.jsx?$/, use: 'babel-loader' },
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
};
```

The route-level `import()` calls are understood by Webpack as async split points, while `splitChunks` extracts shared dependencies in the same role as Vite/Rolldown’s manual vendor chunks.

## Cache note

Hashed filenames change whenever their content changes. That makes unchanged assets safe to serve with `Cache-Control: public, max-age=31536000, immutable`; a new deployment emits a new URL while old cached files remain valid.

## Vite/Rolldown note

This project uses Vite 8.4.0, which runs Rolldown. The assignment’s object-form `rollupOptions.output.manualChunks` is rejected by this version, so the equivalent `build.rolldownOptions.output.manualChunks(id)` function is used in `vite.config.js`.
