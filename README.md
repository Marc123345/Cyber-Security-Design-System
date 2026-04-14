# Sentinel DS — Cybersecurity Design System

An enterprise-grade design system for threat detection and incident response UIs.
Built for SOC analysts and CISOs working in high-density, high-pressure environments.

## What's inside

- **Design tokens** — dark (primary) + light themes, 5-level severity scale, 4px spacing grid, typography, elevation, motion
- **Component library** — buttons, inputs, toggles, alerts, severity pills, data tables, stat cards, sidebar, tabs, modals, slide-overs, tooltips, popovers, progress, empty states
- **Sample SOC dashboard** — KPIs, severity distribution, compliance progress, live alert queue
- **Accessibility** — focus-visible rings, ARIA roles, keyboard (ESC closes overlays), `role="alert" | "dialog" | "tooltip" | "progressbar"`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Integrate into your app

The system is a single self-contained file: `DesignSystem.jsx`. Drop it into any React project.

```jsx
import DesignSystem from './DesignSystem';

export default function App() {
  return <DesignSystem />;
}
```

## Structure

- `DesignSystem.jsx` — tokens, components, gallery, dashboard (single file, ~1000 lines)
- `src/main.jsx` — mount point
- `index.html` — loads Inter + JetBrains Mono from Google Fonts

## Customization

All tokens are CSS custom properties defined at the top of `DesignSystem.jsx`.
Swap `--primary`, `--sev-critical`, etc. to rebrand. To wire to Tailwind, map the vars in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: 'var(--primary)',
      severity: {
        critical: 'var(--sev-critical)',
        high: 'var(--sev-high)',
        medium: 'var(--sev-medium)',
        low: 'var(--sev-low)',
        info: 'var(--sev-info)',
      },
    },
  },
}
```
