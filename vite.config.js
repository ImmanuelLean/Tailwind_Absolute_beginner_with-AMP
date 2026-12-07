import { defineConfig } from "vite";

// Vite is only used by pages that explicitly load a GSAP module.
// Tailwind is built separately to dist/output.css for every lesson page.
export default defineConfig({});
