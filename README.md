# Portfolio

Personal site of Rivka Hansave: projects, experience, CV and contact.

    npm install
    npm run dev        # http://localhost:3000
    npm run lint
    npm run typecheck
    npm run build

- `content/` holds all the text. Add a project, or a GitHub link, in `content/projects.ts`.
- `images/` holds the screenshots. Projects without one get a drawing of their layers (`components/Slabs.tsx`).
- `app/` holds the pages. Every page is generated as static HTML at build time.

Every push to `main` runs the checks and publishes the site to GitHub Pages (`.github/workflows/deploy.yml`).
