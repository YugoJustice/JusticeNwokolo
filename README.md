# Justice Nwokolo — Portfolio

A single-page portfolio built with React + Vite + GSAP, with a green
"connected particles" background rendered on canvas.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

To build for deployment:

```bash
npm run build
```

This outputs a static site into `dist/` — deploy that folder to
Netlify, Vercel, GitHub Pages, or any static host.

## Editing content

Almost everything on the site — your name, bio, tech stack, the 5
project cards, certificates and contact info — lives in one file:

```
src/data/content.js
```

Open it and edit the text directly. No need to touch the component
files unless you want to change layout or behavior.

### Adding your photo

1. Add your image to `public/images/` (e.g. `public/images/profile.jpg`).
2. In `src/data/content.js`, update `profile.photo` to `/images/profile.jpg`.

The same photo is used in both the Home and About sections.

### Editing the 5 projects

Each project in the `projects` array in `content.js` has:

- `title` — project name
- `description` — 2–3 sentence summary
- `image` — path to a screenshot, e.g. `/images/projects/my-project.jpg`
  (drop the file into `public/images/projects/`)
- `tags` — small labels shown on the card (e.g. `["React", "Vite"]`)
- `link` — the URL the "View project" button opens. It opens in the
  same tab, so the browser's back button returns visitors to your
  portfolio.

Add or remove objects from the array if you want more or fewer than
5 cards — the grid adjusts automatically.

### Editing certificates / qualifications

Same idea, in the `qualifications` array: swap in `image` (a photo or
scan of the certificate), `title`, `issuer` and `year`. The "Full
view" button opens a larger modal view of the image.

### Editing the tech stack

The `techStack` array is a flat list of `{ name, category }` — add,
remove, or reorder as needed.

### Contact form

The form uses a `mailto:` link by default, so submitting it opens the
visitor's email client with your address and their message pre-filled
— no backend required. If you'd rather receive submissions directly,
swap the `handleSubmit` function in `src/components/Contact.jsx` for
a form service like Formspree or Getform.

## Project structure

```
src/
  data/content.js         ← edit your content here
  components/
    Navbar.jsx             ← responsive nav with scroll-spy
    Hero.jsx                ← Home section (terminal intro + photo)
    ParticleBackground.jsx  ← the canvas particle network
    About.jsx
    TechStack.jsx
    Projects.jsx             ← project cards
    Qualifications.jsx       ← certificates + full-view modal
    Contact.jsx
    Footer.jsx
  index.css                ← all styling (design tokens at the top)
public/
  images/                  ← your photo, project screenshots, certs
```

## Notes on performance

- The particle background runs on `<canvas>`, not DOM elements, and
  pauses automatically when the tab isn't visible — it stays smooth
  even on lower-end devices.
- Particle count scales down on smaller screens.
- Respects `prefers-reduced-motion` (renders a static frame instead
  of animating, for visitors who've asked for less motion).
