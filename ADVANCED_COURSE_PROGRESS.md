# Tailwind CSS v4 Advanced Course — Progress

> **Future-thread instruction:** Read this file before changing the course. Continue from the first incomplete lesson; do not recreate completed lessons or redesign the curriculum unless the user asks.

## Course contract

- Foundation is complete: Lessons 1–16 and Projects 1–4 in `lessons/`.
- Advanced course builds on that foundation and uses Lessons 17–50 plus Advanced Projects 1–4.
- Every lesson keeps the established format: concept → live rendered example → escaped copyable code → exercise → collapsed complete solution → recap → previous/next navigation.
- Advanced phase color: cyan. Later level colors may be chosen when their first lesson is created, then kept consistent.
- Every exercise must have a genuine solution. Interactive exercises include the minimal JavaScript/CSS needed.
- After each lesson: update `lessons/index.html`, connect navigation, run `npm run build`, verify local links and UTF-8, then update this file.
- Official Tailwind CSS v4 documentation is the authority for syntax. The installed version is currently 4.3.2.

## Status

- [x] Foundation Lessons 1–16
- [x] Foundation Projects 1–4
- [x] Lesson 17 — Complex Responsive Design & Custom Breakpoints
- [x] Lesson 18 — Container Queries & Container Units
- [x] Lesson 19 — `group-*`, `peer-*`, named groups, and named peers
- [x] Lesson 20 — `has-*`, `not-*`, `in-*`, `nth-*`, and descendant selectors
- [x] Lesson 21 — `data-*`, `aria-*`, `supports-*`, and custom variants
- [x] Lesson 22 — Combining and stacking variants correctly
- [x] Lesson 23 — Complete `@theme` namespaces and design tokens
- [x] Lesson 24 — Static, inline, and shared theme variables
- [x] Lesson 25 — `@source`, source detection, safelisting, and monorepos
- [x] Lesson 26 — `@utility`, functional utilities, and negative values
- [x] Lesson 27 — `@variant`, `@custom-variant`, and custom states
- [x] Lesson 28 — `@layer`, `@apply`, `@reference`, `theme()`, and `--value()`
- [x] Lesson 29 — Arbitrary properties, values, variants, and CSS variables
- [x] Lesson 30 — Buttons, inputs, cards, alerts, and reusable recipes
- [x] Lesson 31 — Accessible dropdowns, dialogs, tabs, tooltips, and accordions
- [x] Lesson 32 — Advanced forms, validation states, and accessible focus handling
- [x] Lesson 33 — Tables, filtering interfaces, pagination, and empty states
- [x] Lesson 34 — Navigation systems, responsive sidebars, and command menus
- [x] Lesson 35 — Dark mode, multiple themes, and persisted preferences
- [x] Lesson 36 — Animations, transitions, custom keyframes, and reduced motion
- [x] Lesson 37 — Advanced Grid, subgrid, dense layouts, and dashboards
- [x] Lesson 38 — Logical properties, RTL support, and international layouts
- [x] Lesson 39 — Fluid typography, dynamic viewport units, and modern sizing
- [x] Lesson 40 — Gradients, masks, filters, blend modes, and backgrounds
- [x] Lesson 41 — Aspect ratios, object positioning, scroll snap, and overflow
- [x] Lesson 42 — Popovers, anchors, field sizing, and other modern CSS patterns
- [x] Lesson 43 — Tailwind with React and component APIs
- [x] Lesson 44 — Preventing unsafe dynamic class construction
- [x] Lesson 45 — Class composition and conflict management
- [x] Lesson 46 — Design-system organization and shared packages
- [x] Lesson 47 — Performance, CSS size, debugging, and production builds
- [x] Lesson 48 — Accessibility auditing and responsive testing
- [x] Lesson 49 — Migration from Tailwind v3 to v4
- [x] Lesson 50 — Deployment and maintainable project structure
- [x] Advanced Project 1 — Accessible application shell
- [x] Advanced Project 2 — Professional e-commerce interface
- [x] Advanced Project 3 — Reusable design system
- [x] Advanced Project 4 — Production SaaS application capstone
- [x] **ADVANCED COURSE COMPLETE — Lessons 17–50 and Advanced Projects 1–4**

## Fixed advanced curriculum

### Level 5 — Advanced variants and selectors

- [x] 17. Complex responsive design and custom breakpoints
- [x] 18. Container queries and container units
- [x] 19. `group-*`, `peer-*`, named groups, and named peers
- [x] 20. `has-*`, `not-*`, `in-*`, `nth-*`, and descendant selectors
- [x] 21. `data-*`, `aria-*`, `supports-*`, and custom variants
- [x] 22. Combining and stacking variants correctly

### Level 6 — Tailwind v4 architecture

- [x] 23. Complete `@theme` namespaces and design tokens
- [x] 24. Static, inline, and shared theme variables
- [x] 25. `@source`, source detection, safelisting, and monorepos
- [x] 26. `@utility`, functional utilities, and negative values
- [x] 27. `@variant`, `@custom-variant`, and custom states
- [x] 28. `@layer`, `@apply`, `@reference`, `theme()`, and `--value()`
- [x] 29. Arbitrary properties, values, variants, and CSS variables

### Level 7 — Professional component systems

- [x] 30. Buttons, inputs, cards, alerts, and reusable recipes
- [x] 31. Accessible dropdowns, dialogs, tabs, tooltips, and accordions
- [x] 32. Advanced forms, validation states, and accessible focus handling
- [x] 33. Tables, filtering interfaces, pagination, and empty states
- [x] 34. Navigation systems, responsive sidebars, and command menus
- [x] 35. Dark mode, multiple themes, and persisted preferences
- [x] 36. Animations, transitions, custom keyframes, and reduced motion

### Level 8 — Advanced layout and visual design

- [x] 37. Advanced Grid, subgrid, dense layouts, and dashboards
- [x] 38. Logical properties, RTL support, and international layouts
- [x] 39. Fluid typography, dynamic viewport units, and modern sizing
- [x] 40. Gradients, masks, filters, blend modes, and backgrounds
- [x] 41. Aspect ratios, object positioning, scroll snap, and overflow
- [x] 42. Popovers, anchors, field sizing, and other modern CSS patterns

### Level 9 — Production engineering

- [x] 43. Tailwind with React and component APIs
- [x] 44. Preventing unsafe dynamic class construction
- [x] 45. Class composition and conflict management
- [x] 46. Design-system organization and shared packages
- [x] 47. Performance, CSS size, debugging, and production builds
- [x] 48. Accessibility auditing and responsive testing
- [x] 49. Migration from Tailwind v3 to v4
- [x] 50. Deployment and maintainable project structure

### Advanced projects

- [x] AP1. Accessible application shell
- [x] AP2. Professional e-commerce interface
- [x] AP3. Reusable design system
- [x] AP4. Production SaaS application capstone

## Last completed work

Advanced Project 4 was added as `lessons/advanced-project-04.html`, completing the advanced course. The capstone integrates a responsive SaaS shell, skip navigation, operational metrics, filterable service state, an accessible creation dialog, safe DOM updates, live announcements, system ownership boundaries, production acceptance gates, explicit route-state modeling, critical-journey tests, observability expectations, and preview-to-canary release guidance. Advanced Project 3 links forward to it, the index marks all four projects complete, and Lessons 17–50 plus Advanced Projects 1–4 are now finished.
