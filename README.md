# Ankit Kumar Mishra — Portfolio

A scroll-driven 3D portfolio. As you scroll, a camera flies along a glowing path through a star field, and each milestone in the **Journey** section is a star you pass.

Live: https://ankit-portfolio-liard-eight.vercel.app

## Stack

- **Vite 8 + React 19**, plain CSS (no router, no UI kit)
- **three 0.188 + @react-three/fiber 9** for the scene (custom GLSL: planet, corona, particle ring, star field, path)
- **motion 15** for reveals and layout animation, **lenis** for smooth scrolling
- **@emailjs/browser** for the contact form
- Fonts via fontsource: Instrument Serif, Inter Variable, JetBrains Mono Variable

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output goes to ./build (kept so the existing Vercel project keeps working)
npm run preview
```

Handy URL flags: `?nopre` skips the intro preloader (it plays once per browser session).

## Where the content lives

Everything on the page is data, so updating the site means editing two files:

| File | What is in it |
| --- | --- |
| `src/data/profile.js` | name, links, hero stats, the 14-step journey, experience, education, certifications, LinkedIn recommendations (`recommendations`, shown in full right under the hero) |
| `src/data/work.js` | projects, "also shipped", skills, hackathon, LeetCode snapshot, learning repos, X post, podcast |

### Things to fill in

- **Recommendations** are a snapshot of LinkedIn from December 2026, copied verbatim. When you get a new one, add an entry at the top of `recommendations` in `src/data/profile.js` (one string per paragraph in `text`).
- **Wavy store links**: set `links.wavyAppStore` and `links.wavyPlayStore` in `src/data/profile.js`. Until then the two store buttons render as non-clickable.
- **Résumé**: `profile.resumeUrl` points at the old short link. `public/Ankit_resume.pdf` is also out of date.
- **Private projects**: LeetBuddy-AI and LogiCopilot are marked `visibility: "private"`, so the cards show "Private repository" instead of a dead link. Flip it once they are public.
- **LogiCopilot** has a placeholder description in `src/data/work.js`.

## Contact form

The form sends through EmailJS when these are set (Vercel → Project → Settings → Environment Variables, or a local `.env.local`):

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

> The previous Create React App build used `REACT_APP_EMAILJS_*`. Vite only exposes variables prefixed with `VITE_`, so rename them.

The template receives `name`, `email`, `subject` and `message`. With no keys set, the form falls back to opening the visitor's mail client (`mailto:`). A hidden honeypot field filters most bots.

## Accessibility and performance notes

- Respects `prefers-reduced-motion`: smooth scroll is off, the scene is frozen and reveals are instant.
- If WebGL is unavailable or the scene fails to load, a CSS background takes over and the rest of the page is unaffected.
- The 3D scene is code-split and lazy-loaded; star count and pixel ratio are reduced on small screens.
- `Cmd/Ctrl + K` opens a command palette to jump to any section.

## Project layout

```
src/
  components/   page sections (Hero, About, Journey, Experience, Wavy, Projects, ...)
  three/        scene, shaders, flight path and the scroll store shared with the DOM
  data/         content (see above)
  styles/       base.css (tokens), chrome.css (nav, rail, palette), sections.css
  hooks/ lib/   small helpers (smooth scroll, media queries, boot flags)
```
