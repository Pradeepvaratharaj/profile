# Pradeep Varatharaj — Portfolio

A responsive, three-page personal portfolio with a nostalgic CRT introduction. The introduction opens the About Me page automatically; Projects and Contact are available in the navigation.

**Live site:** https://pradeepvaratharaj.github.io/profile/

## Features

- About Me, Projects, and Contact pages with responsive layouts
- Light and dark themes
- Animated CRT introduction with reduced-motion support
- Clickable profile photo, project links, and copyable email address

## Run locally

Open `index.html` in a modern browser. The site is static and needs no install step or local server.

## Build for hosting

Use Node.js 22 or newer:

```sh
node build.mjs
```

The command validates local file references and copies the site files used at runtime into `dist/`. GitHub Pages currently publishes the `gh-pages` branch. Automatic builds from `main` require GitHub Actions, which is blocked by an account billing issue; until that is resolved, publish a new `dist/` build to `gh-pages` after changes. The repository also contains an optional AWS Amplify configuration in `amplify.jsonc`.

## Project links

The FIN Edge and Street Visuals 360 cards open their published sites. The SEAT card is displayed without a link until its URL is available. To enable it, set `data-project-url` on that card in `projects.html`; `script.js` makes it a link automatically.

## Assets

Runtime images are stored in `assets/`. See `assets/ATTRIBUTION.txt` for third-party sources and credits. Personal photographs and project logos are supplied by the portfolio owner.
