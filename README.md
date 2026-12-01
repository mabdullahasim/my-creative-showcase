# Muhammad Abdullah Asim, portfolio

My personal site. It shows my projects, work experience, education, and skills, led by the Fraud Detection Agent: a fraud model paired with a Claude agent that explains each decision.

Built with React, TypeScript, Vite, and Tailwind CSS.

## Editing content

All text lives in [`src/data/portfolio-data.ts`](src/data/portfolio-data.ts): your details, the decision shown in the hero, projects, experience, education, and skills. Set `featured: true` on a project to show it as the large card at the top of Work, with its metrics and screenshot. Images go in `public/`.

## Running locally

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:8080.

## Building

```bash
npm run build
```

The site builds to `dist/`.
