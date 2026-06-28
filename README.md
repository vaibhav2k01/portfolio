# Vaibhav Saini — Portfolio

A modern, responsive, dark-mode personal portfolio built with **React + Vite + Tailwind CSS v4 + Motion** (motion.dev).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Architecture

Modular components, one section each:

```
src/
├─ data/portfolio.js     ← ALL content lives here (edit this)
├─ App.jsx               ← layout shell + scroll-progress bar
└─ components/
   ├─ Navbar.jsx         scroll-aware nav + mobile menu
   ├─ Hero.jsx           animated intro + terminal code card
   ├─ About.jsx          bio + "what I bring"
   ├─ Skills.jsx         4 grouped skill cards
   ├─ Experience.jsx     timeline
   ├─ Projects.jsx       challenge / stack / impact cards
   ├─ Contact.jsx        contact channels + CTA
   ├─ Footer.jsx
   └─ ui/                Icon.jsx, SectionHeading.jsx
```

## Editing content

Everything is data-driven from [`src/data/portfolio.js`](src/data/portfolio.js).
All bio, experience, education, skills, and projects are populated from the resume.
Only these `// TODO` items remain — search the file for `TODO`:

- **GitHub URL** — currently `https://github.com/your-username`.
- **LinkedIn URL** — currently `https://www.linkedin.com/in/your-handle`.
- **Per-project repo links** — point each project's `links.github` at the real repo.

Already done: name, role, bio, Noida location, email (`saini.vaibhav20@gmail.com`),
phone, 4+ yrs / 9.5+ rating stats, HCLSoftware experience, BITS Pilani + TechBee
education timeline, resume PDF in `/public` (the **Resume** button works).

## Design

- Dark-mode, developer-focused, highly scannable.
- Tokens (colors/fonts) defined in [`src/index.css`](src/index.css) via Tailwind v4 `@theme` —
  change `--color-accent` etc. to re-skin the whole site.
- Animations via `motion/react` (scroll reveals, staggered intros, progress bar).
