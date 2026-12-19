# PassForge – Password Generator & Checker

A password toolkit built with React, TypeScript, Vite and Tailwind CSS.

**Current status: design only.** The page layout and styling are complete, but the
password generation and strength-checking logic has not been added yet. The only
interactive piece is the Generator / Checker toggle.

## Layout

- **Header** – brand and GitHub link
- **Generator** – length, character types (upper, lower, numbers, special), keywords
- **Checker** – password input, strength meter, stats and requirement checklist
- **Footer** – about, link columns, copyright

## Project structure

```
src/
├── App.tsx                      Page layout and generator/checker toggle
├── index.css                    Tailwind import and base styles
└── components/
    ├── Header, Footer
    ├── PasswordGenerator
    ├── PasswordChecker
    ├── StrengthMeter
    ├── ui.ts                    Shared Tailwind class strings for the forms
    └── Icons                    Inline SVG icons
```

Styling is Tailwind CSS v4 utility classes (flat, solid colors only: no gradients or
shadows). Shared form styles live in `src/components/ui.ts`. The site follows the
visitor's light/dark preference automatically via Tailwind's `dark:` variant.

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.
