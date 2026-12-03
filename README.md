# bossoq.live

[![CI](https://github.com/bossoq/.live/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/bossoq/.live/actions/workflows/ci.yml)

Source for [bossoq.live](https://bossoq.live), a personal home page.

## Stack

- [SvelteKit 3](https://svelte.dev/docs/kit) / [Svelte 5](https://svelte.dev) (runes), built with [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript, ESLint (flat config), Prettier and Playwright
- Fully prerendered; project list lives in `src/lib/projects.ts`

## Development

Requires Node.js 26 (see `.nvmrc`). Deployed on [Vercel](https://vercel.com) via `@sveltejs/adapter-vercel`.

```sh
yarn          # install
yarn dev      # start the dev server
yarn build    # production build
yarn run check  # type-check (`yarn check` is a Yarn built-in)
yarn lint     # prettier + eslint
yarn test:e2e # Playwright smoke tests (first run: yarn playwright install chromium)
```
