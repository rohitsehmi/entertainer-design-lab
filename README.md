# marquee.

An independent design system concept for The ENTERTAINER, by Rohit Sehmi / Deesyn. Designed for experiences worth repeating. It is not an official product, and it does not document their internal design system. Encore is Spotify’s design system, so this lab is named Marquee. The trademark has not been checked.

The master brief is the source of truth for scope. [BUILD_LOG.md](BUILD_LOG.md) is the status. [DECISIONS.md](DECISIONS.md) records why. [SOURCES.md](SOURCES.md) records what was actually seen. [DESIGN.md](DESIGN.md) describes this lab’s interface.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. The presentation is at http://localhost:3000/present. Storybook is `npm run storybook`, on port 6006. It uses the same components and the same CSS.

`npm run dev` and `npm run build` emit the CSS variables, the DTCG file, and the uncompiled iOS and Android names before they start. Edit tokens in `foundations/tokens` and `foundations/themes`, then run `npm run tokens` if you need the files without starting the app.

## Check

```bash
npm test
npm run typecheck
npm run lint
```

`npm test` checks contrast and checks that the generated files match the TypeScript source. `npm run test:e2e` runs Playwright and axe against the local server. The results in BUILD_LOG are the ones that were actually run. Axe is not a certification.

## Stack

Next.js 16, React 19, TypeScript, Tailwind 4. Tokens are CSS custom properties generated from TypeScript. Lucide supplies the small chrome icons. GSAP translates in the motion lab. Motion fades. They do not share an element. Radix is not installed. The dialog uses the browser’s native dialog element.

The site asks search engines not to index it. `robots.txt` disallows the whole site, and the pages send `noindex, nofollow`. Leave both in place on any deployment.
