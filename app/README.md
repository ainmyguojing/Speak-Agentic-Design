# app

Vite + React prototype (Vite root is this folder; run from the repo root).

```
src/screens/          one file per screen + index.js registry
src/shell/            device frame, display panel, navigator (not part of the design)
```

## Adding a screen

1. Create `src/screens/MyScreen.jsx` using `<Screen>` from `@design`.
2. Register it in `src/screens/index.js`.
3. Navigate: `const nav = useNav()` then `nav.push('my-screen', params)`, `nav.push(id, params, { as: 'modal' })`, `nav.back()`, `nav.reset(id)`.

Deep-link any screen with `#/screen-id`.
