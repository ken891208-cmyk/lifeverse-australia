# LIFEVERSE Australia — Prototype v0.1

A browser-based interactive 3D globe prototype for validating the LIFEVERSE world-exploration experience.

## Included
- Interactive 3D Earth using Globe.gl / Three.js.
- Country outlines from Natural Earth via the `world-atlas` package.
- Australia highlighted as the first launch market.
- Eight Australian state/territory navigation entries.
- Six illustrative city markers.
- World Map / My Map mode switch (UI prototype only).
- Responsive desktop and mobile layout.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## Prototype limitations
- State and territory entries are navigation controls, not official administrative boundary polygons yet.
- City markers are sample content, not a complete Australian places database.
- My Map is a UI preview. Authentication, personal records, permissions, and database persistence are not connected.
- Earth imagery is loaded from a public CDN at runtime. An internet connection is required.
- No live user-generated content or GPS tracking is included.

## Next validation step
Run on desktop and mobile, verify globe interaction and performance, then integrate authoritative Australian administrative boundaries and a real data model.
