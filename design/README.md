# design

The design system the prototype is built on. Import everything from `@design`.

```
tokens.css            all tokens, scoped to .ds-root (the phone screen)
components/           Text, Button, IconButton, Icon, Screen, NavBar, Card, Stack
icons/*.svg           auto-loaded; use as <Icon name="file-name" />
index.js              exports + css imports
```

## Syncing from Figma

- **Variable names → CSS:** Figma `color/text/muted` becomes `--color-text-muted`. Keep the same group/name structure in Figma and mapping stays 1:1.
- **Colors:** primitives (`--gray-*`) feed semantic tokens (`--color-*`). Components only use semantic tokens.
- **Type:** each style is `--text-{style}-size` + `--text-{style}-line`. Styles: display, title, headline, body-lg, body, caption, label. Sizes multiply by `--font-scale`.
- **Icons:** export from Figma as SVG (24×24 frame), drop into `icons/`. Hard-coded fills/strokes become `currentColor` automatically.
- **Buttons:** variants primary / secondary / ghost / danger, sizes lg 52 / md 44 / sm 34, radius from `--radius-button`.
