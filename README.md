# Tailwind CSS + GSAP Learning Project

This project contains a Tailwind CSS course and a separate 15-lesson GSAP course.

## How Tailwind CSS and GSAP work together

Tailwind CSS and GSAP have different jobs:

- **Tailwind CSS** styles an element's normal appearance using utility classes.
- **GSAP** is imported in JavaScript and animates that same element over time.

GSAP is not written inside Tailwind CSS. The HTML element connects the two tools.

```html
<div id="box" class="h-24 w-24 rounded-xl bg-emerald-400"></div>

<script type="module" src="/src/my-animation.js"></script>
```

```js
// src/my-animation.js
import { gsap } from "gsap";

gsap.to("#box", {
  x: 200,
  rotation: 360,
  duration: 1.5,
  ease: "power2.inOut",
});
```

The Tailwind classes create the box's size, color, and rounded corners. GSAP changes its horizontal position and rotation.

## Install the project

From the project directory, run:

```bash
npm install
```

## Open the GSAP lessons

Start the Tailwind build and Vite development server:

```bash
npm run dev:gsap
```

Open this address in your browser:

```text
http://localhost:5173/gsap-lessons/
```

Do not open a lesson by double-clicking its HTML file. Vite must be running so the browser can resolve the installed `gsap` package.

## Solutions on every GSAP lesson page

Each page in `gsap-lessons/` includes:

1. A live animation demo.
2. An explanation of the GSAP API being taught.
3. The exercise solution directly underneath the exercise, open by default.
4. A Tailwind + GSAP connection guide.
5. The complete JavaScript used by the live lesson.
6. A button for copying the complete JavaScript.

The lesson HTML files are in `gsap-lessons/`, and their JavaScript files are in `src/gsap-lessons/`.

## Work on Tailwind-only lessons

Start the Tailwind CSS watcher:

```bash
npm run dev
```

The lessons in `lessons/` load the generated stylesheet from `dist/output.css`. They do not require GSAP.

## Build and verify

Build the shared Tailwind stylesheet:

```bash
npm run build
```

Run the project's current verification command:

```bash
npm test
```

## Project structure

```text
tailwind-project/
├── gsap-lessons/       # 15 GSAP lesson pages and course index
├── lessons/            # Tailwind CSS lesson pages
├── src/
│   ├── gsap-lessons/   # JavaScript for each GSAP lesson
│   └── input.css       # Tailwind CSS source
├── dist/output.css     # Generated shared stylesheet
├── package.json
└── vite.config.js
```

For more detailed installation and troubleshooting information, see [`GSAP_TAILWIND_VITE_SETUP.md`](./GSAP_TAILWIND_VITE_SETUP.md).
