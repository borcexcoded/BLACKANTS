# BlackAnts

Responsive Next.js website for BlackAnts, built with Next.js, React, TypeScript, and Framer Motion.

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production checks

```bash
pnpm lint
pnpm build
```

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Import the repository at `https://vercel.com/new`.
3. Vercel will detect Next.js automatically.
4. Keep the build command as `pnpm build` and output settings at their defaults.
5. Deploy.

No environment variables are currently required. The contact form is visual only and should be connected to an email or form service before accepting live submissions.
