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
    ├── Background               Decorative pulsing circles and drifting waves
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

## Theme

The page is white with a navy accent (`navy-50`…`navy-950`, defined in `src/index.css`).
The background animations in `Background.tsx` use flat solid colors and switch off
automatically for visitors who prefer reduced motion.

### Light / dark mode

The header has a System / Light / Dark switch. **System** (the default) follows the
device setting and updates live; Light and Dark override it and are remembered in
`localStorage` (`passforge-theme`). Tailwind's `dark:` variant is class-based (see
`@custom-variant` in `src/index.css`), and a small script in `index.html` applies the
theme before first paint to avoid a flash.

### Common passwords list

The checker has a **View most common passwords** button that opens a modal
(`CommonPasswordsDialog.tsx`) with the NCSC most-used-passwords list the checker
compares against: searchable, 50 per page, most common first. It reuses the data in
`src/data/commonPasswords.ts` (loaded lazily), so nothing is fetched from a server.

### Privacy policy and Terms of use

The footer's **Privacy policy** and **Terms of use** links open a modal
(`LegalDialog.tsx`) instead of navigating away. The wording lives in
`src/data/legal.ts` as plain data, so it can be edited without touching any markup. Update
`LEGAL_UPDATED` there whenever the text changes, and keep the privacy policy in step with
what the app actually stores (currently only the `passforge-theme` setting).

### Password tips and FAQ

The footer's **Password tips** and **FAQ** links open a second modal
(`ResourceDialog.tsx`), with a button to jump between the two. The FAQ is an accordion
built on native `<details>` elements. The wording lives in `src/data/resources.ts`. The FAQ
answers describe how the generator and checker really behave (length limits, keyword
handling, scoring, the 10 billion guesses per second crack-time assumption), so update them
when `generatePassword.ts` or `checkPassword.ts` change.
