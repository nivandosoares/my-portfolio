# Nivando Soares | Portfolio

A Next.js portfolio focused on Linux infrastructure, network reliability, and software I have shipped. The public portfolio is at [my-portfolio-dusky-beta-24.vercel.app](https://my-portfolio-dusky-beta-24.vercel.app/).

- [Portfolio facts and links](lib/portfolio-data.ts) drive the site and downloadable PDF brief.
- [Home page](app/page.tsx) presents four selected projects and links to the full GitHub catalog.
- [PDF brief](components/pdf-button.tsx) is generated locally in the visitor's browser. It separates experience from projects.

## Develop and check

```sh
npm ci
npm run dev
npm exec tsc -- --noEmit
npm run build
```

Use npm and the checked-in lockfile. For a production smoke check, run `npm start`, then verify the four project cards, navigation, LinkedIn link, and PDF download at desktop and mobile widths.
