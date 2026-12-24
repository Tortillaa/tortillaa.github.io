<p><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/header-dark.svg"><img src=".github/assets/header-light.svg" width="100%" alt="Aitor Pérez — Portfolio · Astro · GitHub Pages"></picture></p>

**[tortillaa.github.io](https://tortillaa.github.io/)**

The portfolio of Aitor Pérez, Data Engineer in Barcelona. My public GitHub repos take centre stage, and a separate page tells the story behind them as two parallel timelines: education and work. Available in Spanish and English.

Created with Claude, from a design book made in Artifacts.

## Stack

- **Astro**: a static site with no client-side framework. The only JavaScript is two small scripts: the image gallery and the mobile menu.
- **Plain CSS**, with no framework: a minimalist grid, `@keyframes` animations and page transitions built on View Transitions. It honours the "reduce motion" setting.
- **GitHub Pages**, deployed by GitHub Actions on every push to `main`.

## Development

You need **Node.js 22.23.4 or later** (required by Astro 7.4). `.nvmrc` pins the 22 line, so `nvm use` will do.

```bash
npm install
npm run dev      # http://localhost:4321/
npm run check    # types and templates
npm run build    # outputs to dist/
```

## Where to change things

| What | File |
| --- | --- |
| Current job and studies, city, languages, interests, links | `src/data/profile.ts` |
| Journey stages and timeline | `src/data/chapters.ts` |
| Projects with their own page | `src/data/projects.ts` |
| Interface copy (ES / EN) | `src/lib/i18n.ts` |
| Colours, type, animations, mobile | `src/styles/global.css` |

Any public repo tagged with the `portfolio` topic shows up on the site at the next build, even if it isn't listed in `projects.ts`.
