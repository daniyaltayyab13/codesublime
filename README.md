# Daniyal Tayyab portfolio

A one-page Next.js portfolio with accessible project dialogs and static project detail pages for sharing and SEO.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add real content

Project content is centralized in `lib/projects.ts`. For each project, provide:

- Project name and category
- One-sentence summary
- Challenge, approach, and outcome
- Your role and services
- Technology used
- Year and live URL, when public
- One cover image and 3-6 gallery screenshots
- Verified results or metrics, when available

Project images live under `public/images/projects/<project-slug>/`. The current portfolio includes the supplied Jazz World, Meezan Mobile Banking, Skillr, XP Eats, and XP Driver galleries.

`Wellora Health` is an original healthcare product concept, clearly labeled as concept work in the interface. Its generated screens live under `public/images/projects/wellora-health/`.

Add each screenshot to the project's `gallery` array:

```ts
gallery: [
  {
    src: "/images/projects/project-slug/overview.webp",
    alt: "Accessible description of the screen",
    caption: "Dashboard overview",
  },
]
```

Before deployment, replace `https://your-domain.com` in the metadata, sitemap, robots file, and structured data.

## Verification

```bash
npm run build
```
