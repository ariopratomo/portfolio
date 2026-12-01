# Ario Pratomo — Portfolio

A recruiter-focused software engineering portfolio with project case studies, a printable public résumé, and a separate, client-side résumé builder.

## Development

Use Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build
pnpm audit
pnpm exec playwright install chromium
pnpm test:e2e
```

The E2E tests use the production build, so run `pnpm build` before them. Set `CHROMIUM_EXECUTABLE_PATH` only if you need to test with an existing Chromium executable.

## Content and routes

- `src/data/portfolio.ts`: single source of truth for profile, experience, skills, education and projects.
- `/`: portfolio homepage.
- `/?project=ducking-platform` (or another project ID): shareable project detail page.
- `/?view=cv`: printable public CV.
- `/?view=resume`: private-in-browser résumé editor. It starts with blank details; optionally load the portfolio profile.

Query-string routes work on a static host without custom rewrite rules.

## Privacy and deployment

The résumé builder does not send information to an AI service or persist it on a server. The review prompt is explicitly copied only by the user. Export your draft before leaving. Never use `VITE_*` variables for credentials: Vite embeds them in browser assets. If AI provider credentials were previously configured in a deployed build, revoke them and redeploy after removing the variables.

Vercel Analytics and Speed Insights are opt-in through the **non-secret** flag `VITE_VERCEL_ANALYTICS=1` on Vercel; both are omitted in the résumé editor. The site includes basic Vercel security response headers. Actual header delivery must be verified on the final deployment.

The Panggung Studio preview is from the project's public README ([source](https://github.com/a-clowndev/panggung-studio/blob/main/assets/preview-landscape.png)). The Ducking Platform cover shows the product discovery interface and the case study includes a cropped Live Tracking empty state, captured in the development environment on November 30, 2026. The captures exclude account details, transaction IDs, balances and customer data. The public sign-in screenshot is retained in the gallery. No development credentials, host link, or account information are published. The previous member-dashboard screenshot, which contained transaction figures, was removed from the current tree; it may remain accessible in Git history. Do not publish employer/customer data, unapproved screenshots, or unsupported performance metrics.

Checkmarking is described separately as an internal operations project. Its diagram is conceptual; its stack and technology choices, private source links, URLs, screenshots, customer data, detailed business rules and unsupported metrics are not included. The member application uses React and Go; Laravel is retained as migration history and a general professional skill. Go and TypeScript are included under Web applications & APIs, reflecting production project experience, while AI-assisted development is described independently in the workflow; project stacks are not presented as independent language proficiency. Both internal case studies withhold their technology stack and private implementation artifacts. The marketplace case study describes its relationship to the member backend conceptually. Public employer case studies retain only broad technologies and business capabilities; exact dependency inventories, security mechanisms, private topology and proxy configuration are excluded. General DevOps and production operation skills are listed independently from employer-specific infrastructure. Previously published details may remain in Git history or prior deployments.

The portfolio defaults to light Neo-Brutalism with a locally saved dark-mode preference. Native SVG cursors are restricted to fine-pointer desktop devices, and motion respects reduced-motion preferences. Résumé output templates and export behavior are unchanged.
