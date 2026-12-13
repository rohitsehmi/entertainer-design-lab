# Sources

Status words used in this lab: verified, observed, inferred, proposed, unvalidated. A status needs a source, a date and a limit.

## What was supplied

| Source | Date | Status | What it supports | Limit |
|---|---|---|---|---|
| ENTERTAINER master build brief, the file attached to this project | 2026-12-09 | Proposed, for this study | Scope, the candidate journey, the seven palette colours, the type scale, the phase plan | A brief is not a product observation and not an internal design system |

No audit archive, playground export or screenshot set was in the project folder, or found by filename under Documents, Desktop and Downloads. That absence is recorded. It is not a finding about the live app.

## What was read on the public website

| Source | Date seen | Status | What it supports | Limit |
|---|---|---|---|---|
| [theentertainerme.com](https://www.theentertainerme.com/), UAE homepage, rendered in a desktop browser | 2026-12-09, paints and type measured again 2026-12-10 | Observed | Page structure, country list, two membership cards and their displayed prices, four category names, homepage counters after they finished animating, the homepage FAQ, computed paints and type at a 997px viewport, and a few comments in the page source | One page. Not the app. Not an internal design system. Prices were not checked out. The Arabic site was not opened. The lab’s light paints and the measured type sizes now follow this page. Hover, a dark theme and status colours were not on it. |

The records themselves are in `data/evidence/register.ts`.

Three files were saved from that page, for reference inside this study:

| File | Source | What it is | Limit |
|---|---|---|---|
| `public/assets/observed/entertainer-logo.png` | `https://www.theentertainerme.com/2027/images/entertainer-logo.png` | Header wordmark, 375×108, transparent. Smiley `#FFA400`, wordmark `#0866FF` | Their mark. Not redrawn. Not the lab wordmark. Not a licence to use it outside this study |
| `public/assets/observed/entertainer-favicon.ico` | `https://etsitecdn.theentertainerme.com/favicon.ico` | The site’s browser icon, 16×16 | Too small to stand in for the wordmark |
| `public/assets/observed/entertainer-app-uae.png` | `https://www.theentertainerme.com/2027/images/mobile/uae.png` | Phone picture of the app, published on the homepage | A marketing picture. Not a screen captured from a device |
| `public/assets/observed/wild-wadi-hero.jpg` | `https://www.theentertainerme.com/outlets/wild-wadi/detail?m=1286` | Outlet hero, 1125×1065, the file the page calls its merchant profile hero. Used as the fill of Marquee Image in the Figma file | Their photograph. Seen on the public outlet page on 9 December 2026. Not an app screenshot. Not a licence to use it outside this study. The card examples still use fictional dining copy |

Merchant logos, payment marks and social icons were left on their site. One outlet photograph was saved later. It is listed below.

## What was read and not installed

| Source | Date seen | Status | What it supports | Limit |
|---|---|---|---|---|
| Astryx 0.7.3 in a local Vemtri `node_modules` | 2026-12-09 | Observed | A reference for token shape. Not a dependency of this lab | One local install. Not The ENTERTAINER’s system |

21st.dev was not used. Radix was not installed.

## What this lab generated

The CSS variables and the DTCG file are generated from `foundations/tokens`. They match the TypeScript source or the test fails. Generated values that are not in the brief are marked derived. Product theme colours are marked proposed.

## Fonts

Inter Tight, Noto Sans, Geist Mono and Noto Sans Arabic are loaded with `next/font`. Inter Tight and Noto Sans are the faces measured on the public homepage. Confirm the licence terms before any public deploy. This file does not state a licence as if it had been read from the font vendor in this pass.

## What must not be invented

Production colours, component names, analytics, quotes, and behaviour that this lab has not seen. A store page is not the app. A screen from the installed app is observed for that screen only.

## What was seen in the Android app

| Source | Date seen | Status | What it supports | Limit |
|---|---|---|---|---|
| Android app `com.theentertainerme.entertainer`, version 10.12.2 (versionCode 5091), on a Pixel 8 emulator, signed out | 2026-12-10 | Observed | The thirty screens on the Figma page Android, observed: language, sign-in, location and notification prompts, home, search, filters, map, one merchant, one offer, country list, five categories, and the in-app helper | One guest session, then a sign-in attempt on 10 December 2026. Location was allowed, so distances are this emulator’s, not a nearby UAE result. Notifications were refused. Continue with Google used the account already on the Pixel and returned to sign-in. The email form then sent a code, and the app refused it: the account has exceeded the allowed number of devices. Sign-in did not finish. Checkout, wallet and a signed-in redemption were not opened. iOS was not installed. The assistant’s reply is the words in that bubble, not a checked rule. |

The captures are the frames in the Figma file. Twelve of them are also placed on the FigJam page Product audit, beside the stages they show. The same captures fill the opened slots on the FigJam ENTERTAINER product experience audit. Empty slots on that board were not opened. They are not redrawn components, they are not a completed audit, and they do not select the journey.

## What was seen on the iPhone

| Source | Date seen | Status | What it supports | Limit |
|---|---|---|---|---|
| iPhone app `com.theentertainerme.TheEntertainer`, version 10.12.2, on an iPhone 15 Pro, signed in | 2026-12-13 | Observed | The fourteen screens on the Figma page iOS, observed: home, the country list, hotels, one hotel, delivery, memberships, one partner benefit, and the checkout page for UAE 2027 | One signed-in session. Search and Account were not opened. Nothing was paid and no card number was entered. A delivery map that showed a street is not filed. The screens are not the lab system and they do not select the journey. |
| FigJam file Entertainer, section Product observations | 2026-12-13 | Proposed | Rohit’s notes on that board, matched on the audit page to Android and iPhone screens that were opened. The same screens sit on the board. A table under them copies six hypotheses: generic homepage, contextual relevance, preferences, membership value, visual hierarchy, discovery friction | A note is his reading. The six lines are hypotheses, not measured results. Where a line disagrees with a screen, the screen wins. The membership pitch is already on the first screen. Account was not opened, so a buried preference was not confirmed. The device-limit frame had no usable image. Where a screen was not opened, or a bug was not reproduced, the audit page says so. The rows do not select the journey. |
| Rohit, in this pass | 2026-12-13 | Proposed | On iOS the useful part sits below the hero. No dark theme was on the opened screens. Accessibility works, then breaks on components. VoiceOver was not tested. | Account was not opened, so a dark-mode setting was not checked. The component that breaks was not named. VoiceOver was not run. |
| App Store customer reviews RSS for app id 702813714, UAE and UK feeds; Play listing `com.theentertainerme.entertainer`; Trustpilot page for www.theentertainerme.com | 2026-12-13 | Observed as store text | A FigJam page, Store reviews, groups the lines that were actually read, and below that holds every review body the feeds returned. P0 is price, the term, the offer at the table, and a shrinking set of places. P1 is map and search, crashes, and account or support | A review is not a reproduced bug. The UAE feed is 100 reviews, two pages of 50. The UK feed is 50, dated 2022 to 2026. Play returned three review texts; the listing showed 3.8 and gave two different review counts. Trustpilot showed 50 reviews and a score of 1.7. The first page returned 20 full reviews and two cut previews. Restaurant-visit praise and toy-shop orders are on the page and kept out of the priority. |
