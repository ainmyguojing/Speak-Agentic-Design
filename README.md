# Speak — Agentic Design Session

Working repo for a 3h15m design challenge: take a fuzzy problem to a clickable mobile prototype using AI as the primary tool, then polish one screen or component.

## Structure

| Folder | What's in it |
| --- | --- |
| [app/](app/) | Minimal mobile prototype starter |
| [design/](design/) | Tokens (size, type, color, buttons) and a few reusable components |
| [notes/](notes/) | Brief, assumptions, feedback, next steps |
| [ai-history/](ai-history/) | Exports or links to the AI chats used |

## How to run

```bash
npm install
npm run dev      # opens the prototype in a phone frame with a display panel
npm run build    # static build in dist/ (relative paths, GitHub Pages-ready)
```

- **Display panel** (top right, `\` to hide): screen jump, device size, frame on/off, light/dark, font, type scale, accent, button shape. Settings persist locally.
- **Design kit screen** shows every token and component, for checking against Figma.
- Opened on a real phone (≤500px wide), it goes full-bleed and uses the OS safe areas.

## Prototype link

**Tend prototype:** https://ainmyguojing.github.io/Speak-Agentic-Design/tend/tend-prototype.html (chat history linked from the page title). Source: [app/public/tend/](app/public/tend/), brief and sample threads in [notes/](notes/).

Starter shell: https://ainmyguojing.github.io/Speak-Agentic-Design/ — redeploys automatically on every push to `main` (about 1 min).

## Key decisions

_Filled in during the session — see [notes/decisions.md](notes/decisions.md)._
