# PassForge – Password Generator & Checker

A password toolkit built with React, TypeScript and Vite.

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
├── App.tsx / App.css            Page layout and generator/checker toggle
├── index.css                    Design tokens (light + dark) and base styles
└── components/
    ├── Header, Footer
    ├── PasswordGenerator
    ├── PasswordChecker
    ├── StrengthMeter
    └── Icons                    Inline SVG icons
```

Colors, radii and shadows are CSS variables in `src/index.css`. The site follows the
visitor's light/dark preference automatically.

## Getting started

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.
