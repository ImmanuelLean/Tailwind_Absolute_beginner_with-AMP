# GSAP + Tailwind CSS v4 + Vite Setup Guide

## Dedicated 15-lesson GSAP course

Run `npm run dev:gsap`, then open `/gsap-lessons/` (normally
`http://localhost:5173/gsap-lessons/`). The course index links a progressive
Beginner, Intermediate, and Advanced path. Each lesson has its own module under
`src/gsap-lessons/`; the existing Tailwind lessons remain GSAP-free.

> **This course uses an isolated setup.** Tailwind is built with `npm run dev`
> or `npm run build` into `dist/output.css`, which is shared by every lesson.
> Vite and GSAP are opt-in: run `npm run dev:gsap` and add
> `<script type="module" src="/src/main.js"></script>` only to the page that
> needs animation. Do not replace lesson stylesheet links with the GSAP module.

## Course workflow: keep Tailwind shared and GSAP isolated

### 1. Work on regular Tailwind lessons

Run the Tailwind watcher:

```bash
npm run dev
```

This compiles `src/input.css` into `dist/output.css`. Every page in the
`lessons/` folder already loads that shared stylesheet with:

```html
<link href="../dist/output.css" rel="stylesheet">
```

Do not replace this stylesheet link with a Vite or GSAP script. The lesson
pages do not need to import GSAP.

### 2. Build Tailwind once without watching

Run:

```bash
npm run build
```

This regenerates the minified `dist/output.css` used by all lesson pages.

### 3. Work on a page that uses GSAP

Run the opt-in GSAP development server:

```bash
npm run dev:gsap
```

This first builds the shared Tailwind stylesheet and then starts Vite so the
browser can load GSAP from the installed npm package.

### 4. Enable GSAP only on the chosen page

Keep the normal Tailwind stylesheet link and add this module script only to
the HTML page that should animate:

```html
<link rel="stylesheet" href="./dist/output.css">
<script type="module" src="/src/main.js"></script>
```

Use `../dist/output.css` instead when the page is inside `lessons/`:

```html
<link rel="stylesheet" href="../dist/output.css">
<script type="module" src="/src/main.js"></script>
```

The current GSAP page is the root `index.html`. Its animation code is in
`src/main.js`.

### 5. Move GSAP to a different page

Remove the module script from the old page:

```html
<script type="module" src="/src/main.js"></script>
```

Then add it to the new animation page. Removing this script disables GSAP for
that page without affecting Tailwind or any lesson styling.

### 6. Verify the setup

Run:

```bash
npm test
```

The test rebuilds `dist/output.css`. A successful build confirms that the
shared Tailwind setup still works independently from GSAP and Vite.

Use this guide to set up a new web project with Tailwind CSS v4, Vite, GSAP, and GSAP's ScrollTrigger plugin.

## 1. Create the project

```bash
mkdir my-animation-project
cd my-animation-project
npm init -y
```

If the project already exists and has a `package.json`, skip this step.

## 2. Install the packages

Install Tailwind CSS and GSAP:

```bash
npm install tailwindcss gsap
```

Install Vite and Tailwind's official Vite plugin:

```bash
npm install --save-dev vite @tailwindcss/vite
```

## 3. Add the npm scripts

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "npm run build"
  }
}
```

- `npm run dev` starts the development server.
- `npm run build` creates an optimized production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm test` verifies that the application can build successfully.

## 4. Configure Vite and Tailwind CSS

Create `vite.config.js` in the project root:

```js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
```

## 5. Create the Tailwind stylesheet

Create `src/input.css`:

```css
@import "tailwindcss";
```

Custom Tailwind theme values, components, and CSS can be added below the import.

## 6. Connect GSAP and ScrollTrigger

Create `src/main.js`:

```js
import "./input.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();

motion.add("(prefers-reduced-motion: no-preference)", () => {
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from('[data-animate="logo"]', {
      autoAlpha: 0,
      y: -24,
      duration: 0.6,
    })
    .from(
      '[data-animate="hero-title"]',
      {
        autoAlpha: 0,
        y: 32,
        duration: 0.8,
      },
      "-=0.3",
    );

  gsap.utils.toArray('[data-animate="reveal"]').forEach((element) => {
    gsap.from(element, {
      autoAlpha: 0,
      y: 40,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        once: true,
      },
    });
  });
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => motion.revert());
}

export { gsap, ScrollTrigger };
```

### Why this setup is useful

- `gsap.registerPlugin(ScrollTrigger)` activates ScrollTrigger.
- The timeline coordinates the page-introduction animations.
- `data-animate="reveal"` provides a reusable scroll animation hook.
- `gsap.matchMedia()` respects the visitor's reduced-motion preference.
- The Vite cleanup prevents duplicate animations during hot reloads.
- Exporting `gsap` and `ScrollTrigger` allows future animation modules to reuse them.

## 7. Connect the JavaScript to HTML

Create or update the root `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script type="module" src="/src/main.js"></script>
    <title>Tailwind CSS + GSAP</title>
  </head>
  <body class="bg-slate-950 text-white">
    <header class="p-8 text-center">
      <div data-animate="logo" class="text-2xl font-bold text-teal-400">
        My Logo
      </div>

      <h1 data-animate="hero-title" class="mt-4 text-5xl font-bold">
        Tailwind CSS + GSAP
      </h1>
    </header>

    <main class="mx-auto max-w-3xl space-y-12 p-8">
      <article data-animate="reveal" class="rounded-xl bg-slate-800 p-8">
        This card animates when it enters the viewport.
      </article>
    </main>
  </body>
</html>
```

Do not add a separate `<link>` to a generated Tailwind file. Importing `input.css` from `main.js` lets Vite and Tailwind process and bundle the stylesheet.

## 8. Add animations to more elements

Use the existing animation hooks:

```html
<section data-animate="reveal">
  This section reveals on scroll.
</section>
```

For a special animation, add another data attribute:

```html
<button data-animate="cta">Get Started</button>
```

Then add its animation inside the `matchMedia` callback:

```js
gsap.from('[data-animate="cta"]', {
  scale: 0.8,
  autoAlpha: 0,
  duration: 0.6,
  ease: "back.out(1.7)",
});
```

## 9. Start development

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## 10. Test the complete setup

```bash
npm test
```

A successful test should finish with output similar to:

```text
10 modules transformed.
rendering chunks...
computing gzip size...
built in ...ms
```

There should be no unresolved files, build warnings, or JavaScript errors.

## 11. Build and preview for production

```bash
npm run build
npm run preview
```

Vite places the optimized application in `dist/`. Deploy the contents generated by the build rather than `node_modules/`.

## Recommended project structure

```text
my-animation-project/
├── src/
│   ├── input.css
│   └── main.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Common problems

### GSAP is not defined

Import GSAP in the JavaScript module instead of expecting a global variable:

```js
import { gsap } from "gsap";
```

### ScrollTrigger does not work

Import and register it before creating animations:

```js
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```

### Tailwind classes have no effect

Confirm that:

1. `@import "tailwindcss";` is in `src/input.css`.
2. `main.js` imports `./input.css`.
3. `vite.config.js` includes `tailwindcss()`.
4. `index.html` loads `/src/main.js` as a module.
5. The page is opened through `npm run dev`, not directly from the filesystem.

### The production build reports a missing asset

Check every CSS `url(...)` and Tailwind arbitrary URL class. Put public static files in `public/` and reference them from the root, for example:

```text
public/assets/pattern.svg
```

```html
<div class="bg-[url('/assets/pattern.svg')]"></div>
```

### Animations do not run for some visitors

The starter intentionally disables motion when the operating system requests reduced motion. This is an accessibility feature, not an error.

## Setup used in this project

This project was verified with:

- Tailwind CSS 4.3.2 with `@tailwindcss/cli` 4.3.3
- GSAP 3.15.0
- Vite 8.1.5 (only for pages that opt in to GSAP)

Run `npm test` after changing dependencies or animation code to confirm that the setup still builds successfully.
