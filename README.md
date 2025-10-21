# Shed57 — Personal Weblog

Welcome to my personal weblog. This repository hosts the source for my site, built with Astro and tailored to my writing workflow.

[Repository](https://github.com/massoudsh/shed57)

## Demo

- Local preview during development: `http://127.0.0.1:4321/`

## Features

- Fast, minimal, and responsive blog
- Full‑site search
- RSS feed and sitemap
- SEO‑friendly pages and dynamic Open Graph images
- Table of Contents and image lightbox

## Getting Started

Environment requirements:

- Node.js 18+

### Quick start

```shell
# Install dependencies
npm install

# (Optional) set up environment variables
npm run setup:env

# (Optional) set up database features
npm run db:generate
npm run db:push

# Start the dev server
npm run dev
# Site runs at http://127.0.0.1:4321/
```

### Useful commands

```shell
# Development
npm run dev
npm run dev:check

# Build & preview
npm run build
npm run preview

# Content
npm run new      # create a new post

# Database (optional)
npm run db:generate
npm run db:push
npm run db:studio
npm run db:seed

# Code quality
npm run lint
npm run format
npm run check
```

## Writing

- New post scaffold: `npm run new` and follow the prompts.
- Add images under `public/` and reference them in posts.

## License

Apache 2.0. See [`LICENSE`](./LICENSE).
