# ANEESH — THE SERIES

A personal portfolio for **Aneesh Ganja**, a Program Management and AI Operations professional with a focus on program delivery, process transformation, and independent open-source building.

[Live portfolio](https://aneesh-portfolio.pages.dev/) · [GitHub profile](https://github.com/Aneeshg-del)

Professional case studies, career experience, capabilities, and the resume remain separate from independent open-source projects. The Open Source section distinguishes released software, development candidates, and contributions submitted for upstream review.

## Run locally

Use Node.js 22 LTS (or a compatible newer version) and npm.

```bash
npm ci
npm run dev
```

Production build and local preview:

```bash
npm run build
npm run preview
```

The production build runs TypeScript checks and Vite; its static output is in `dist/`.

## Update content

| Content | Source |
| --- | --- |
| Profile, professional case studies, career history, skills, achievements, and viewer profile ordering | [src/data/portfolio.ts](src/data/portfolio.ts) |
| Independent projects and upstream contributions | [src/components/OpenSource.tsx](src/components/OpenSource.tsx) |
| Section layout and navigation | [src/App.tsx](src/App.tsx), [src/components/Navbar.tsx](src/components/Navbar.tsx) |
| Resume PDF | `public/assets/Aneesh_Ganja_Resume.pdf` |

Review version labels and upstream contribution status whenever updating the showcase. Do not treat repository traffic, test results, or synthetic benchmarks as evidence of active users or business adoption.

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, and Lenis.

## Accessibility and interaction

The portfolio includes reduced-motion handling, native touch/swipe rails, keyboard-accessible navigation, and keyboard shortcuts for the opening and overlays. The new Open Source cards use ordinary semantic links and responsive grids.

## Attribution

This portfolio is personalized from [Sushmitadasari/Portfolio_series](https://github.com/Sushmitadasari/Portfolio_series). Credit to the original author for the cinematic portfolio concept and implementation. The original template is a fictional streaming-inspired design and is not affiliated with any streaming service. Existing source attribution and license terms remain applicable; this adaptation does not assert a new license over upstream material.
