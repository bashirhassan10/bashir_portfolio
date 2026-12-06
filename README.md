# Bashir Hassan — Portfolio

A personal software portfolio built with Next.js, React, TypeScript, and Tailwind CSS. It presents selected projects, project case studies, technical skills, and contact information.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The production build can be created with `npm run build` and served locally with `npm run start`.

## Deploy to Vercel

Import the GitHub repository into Vercel. Vercel detects Next.js and uses the default build command (`npm run build`) and output settings. This portfolio does not require environment variables.

After connecting the repository, pushes to the production branch deploy the site; other branches can receive preview deployments.

## Project content

Project details and links live in `src/lib/portfolio.ts`. The home page highlights selected projects, and `/work/[slug]` renders a static case study for each project in that catalogue. Update `profile.site` in the same file if the production domain changes.
