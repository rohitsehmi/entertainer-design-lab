# Architecture

The page is a Next.js App Router application. There is no backend. Content that must stay typed lives in `data/` and `foundations/`. Routes are static.

## How a colour reaches the screen

1. `foundations/tokens` and `foundations/themes` define primitives, semantic roles and component tokens.
2. `scripts/emit-tokens.ts` writes CSS custom properties and a DTCG document.
3. `app/globals.css` imports the generated CSS. `app/system.css` is the lab chrome and the foundations layout.
4. The foundations page imports the same TypeScript modules. It does not keep a second copy of the values. A probe on the page reads the computed canvas and compares it with the resolved token.

Light values sit on `:root`. Dark values sit on `[data-theme="dark"]`. Compact space sits on `[data-density="compact"]`. Product themes sit on `[data-product-theme]`.

Button colour aliases are restated on `.btn`. See [DECISIONS.md](../DECISIONS.md).

## Shell state

`lib/theme/lab-context.tsx` keeps theme, density, locale and the inspector in a small store, persisted under `lab-theme`, `lab-density`, `lab-locale` and `lab-inspector`. An inline script in the root layout sets the document attributes before paint. React then mirrors the store onto the document. The server snapshot is light, comfortable, English, inspector closed. A wide screen opens the inspector only when nothing has been stored yet.

## Routes

`app/(lab)` is the shell. `app/present` is the five-minute presentation and does not use that shell. The timer does not advance the beat.

## Evidence

`contracts/evidence.ts` is the shape of a record. `data/evidence/register.ts` holds the UAE homepage observations. `data/research/materials.ts` lists what the brief asked for. `data/journeys/candidate.ts` holds the proposed journey. `data/journeys/concept.ts` is the illustrative walk of that candidate.

## Tests

`tests/foundations.test.ts` checks contrast expectations, including the accent failure on light text, and checks that the generated CSS and DTCG files match the source. `tests/e2e/lab.spec.ts` walks the proposed journey, switches theme, checks a component state and a focus ring, and runs axe. `npm run test:e2e` starts from the script in package.json. Record the run in BUILD_LOG. Axe is not a certification.

## Boundaries

Do not add a production claim, a screenshot description, or a portfolio result that is not in `SOURCES.md`. Do not install a styling runtime that replaces these tokens. Do not deploy without an explicit yes.
