# Decisions

Each decision is for this study. None of them is a claim about The ENTERTAINER’s production design system.

## Studio and tone

The design system is named Marquee. The wordmark is `marquee.` in type, with a small open ring. Deesyn stays the studio, in the footer and the credit. Rohit’s personal mark is not used. The tone is editorial. The first name was Encore. Spotify uses that name, so the lab moved to Marquee. The trademark has not been checked.

The earlier default was a Deesyn wordmark in the shell. The addendum replaces that wordmark. It does not replace the master brief. The addendum now uses Marquee. The live name is Marquee.

Astryx and 21st.dev stay unused. The addendum says to use them only as the master brief specifies. The master brief treats Astryx as a reference, not the styling runtime.

## Reading face

The Encore addendum says Geist and Geist Mono. A later pass used Newsreader. On 10 December 2026 the public homepage was measured again, and the lab type now follows that page: Inter Tight for headings, Noto Sans for body and controls, Noto Sans Arabic when the direction is Arabic. Geist Mono stays on token names. The addendum’s Geist line was not rewritten. The foundations sheet still shows the full scale, including sizes the homepage did not use. The static Inter Tight files from the supplied zip are installed on this Mac, and the Figma heading styles use that face: Display, H1, H2 and H3 are Bold, and H4 is SemiBold. Body, caption and the button label in Figma stay on Noto Sans. Geist Mono stays on the token caption.

The overview opens on the Wild Wadi photograph, full bleed, with a control that switches to the quiet canvas. A short first paint says marquee. and does not block the pointer. Titles fade in. Reduced motion skips both.

## Platform names

The same TypeScript source writes CSS, DTCG, and uncompiled iOS and Android names. The names match the Figma code syntax. Nothing was compiled. Code Connect was not saved, because the components are not in a library that connection can edit.

## Local, and not indexed

The app can be deployed. `robots` is `noindex, nofollow`, and `robots.txt` disallows the whole site. That stays in place. Rohit agreed to GitHub and a live site on 13 December 2026. On 14 December 2026 he asked for Storybook on that same site, at `/storybook`. It sends `noindex, nofollow` as well.

## Palette

On 10 December 2026 the light paints were matched to the public homepage. White page, ink `#282828`, country label `#737373`, Buy Now `#0866FF` with a white label, outline `#C7C7C7`, footer `#FAFAFA`, and the wordmark smiley `#FFA400`. These are observed marketing-site paints, not an internal system and not the brief’s green palette. The addendum still names that older palette.

`#FFA400` fails as small text on white, so it is a mark colour and the contrast test records the failure. `#C7C7C7` fails 3:1 against white. It stays the observed homepage hairline, and the card uses it. A control outline uses the derived `#8A8A8A`, so the secondary button and the chip share one stroke. Hover blues, the dark theme and status colours were not on the page. The dark theme is a neutral derivation of the observed ink, and its button stays the same blue. `#0866FF` fails 4.5:1 as small text on that dark canvas, so dark links use the light text colour. Product themes stay proposals.

## Themes

Light is the default. Dark is an attribute on the document, not a separate stylesheet written by hand. Compact density changes space only. It does not shrink the 44px target or the type scale.

Consumer, premium and partner are structural proposals. They restyle a preview frame through semantic colour tokens. They do not restyle the lab chrome. Merchant names inside those frames are illustrative.

## Prototyping

A designer prototypes by asking an agent to assemble the Marquee components that are already in the file. The agent places instances on the Prototypes page. It does not draw a new component, and it does not edit the component pages. Colour is the frame’s variable mode. The words come from the specimen copy. Storybook stays the place to look at one component.

## Storybook

Storybook was deferred until the journey was chosen. Rohit asked for it on 10 December 2026, so it is local on port 6006. It loads the same CSS, the same fonts and the same five components. The toolbar sets Light, Dark, Consumer, Premium, Partner and density. It is not a deployment, and it is not The ENTERTAINER’s system.

## Where a colour variable is resolved

Component colour tokens point at semantic tokens. If that alias is only declared on `:root`, the browser resolves it there and a nested product theme cannot change the button. `.btn` restates the aliases so the button reads the theme of its frame. Widths, radii and type size can stay on `:root`.

## Direction

The document direction follows the locale, so the shell flips. Long-form pages stay in English, and that column keeps a left start. Otherwise a short paragraph sits on the right and a full stop jumps to the start of the line. The motion stage follows the locale, so the sample still travels from the start edge.

## Arabic on a small screen

The subject line is clipped under 640px because the top bar cannot hold it beside the controls. It remains in the accessibility tree. The inspector, if opened, uses the full width under 640px rather than leaving a sliver of page.

## Astryx, Radix and 21st.dev

Astryx 0.7.3 was read from a local Vemtri install. It is MIT, from Meta, and it uses StyleX. It was not installed. Its styling system would have owned the cascade, and this lab’s tokens need to be the source the page actually paints with. Radix is the planned base for a dialog and is not a dependency yet. 21st.dev was not used. The button in this pass was written for the lab.

## Motion libraries

GSAP 3.15.1 and Motion 15.0.2 are installed for the motion lab. Motion changes opacity on the favourite and the loading study. GSAP changes translation on the redemption, the sheet and the detail. They do not share an element. The foundations sample stays CSS, driven by the same duration, easing and distance tokens.

## Evidence

A missing screenshot is a request, not a finding. The candidate journey, Discovery to redemption, is copied from the brief, dated 2026-12-09, and marked proposed. The product page walks that candidate. Android screens from a signed-out Pixel 8 session are now on the Figma page Android, observed. A signed-in iPhone session on 13 December 2026 is on the page iOS, observed. Neither selects the journey. It is still not selected.

## Android, observed

On 10 December 2026 the Android app, version 10.12.2, was opened on a Pixel 8 emulator while signed out. Thirty screens from that session sit on the Figma page Android, observed, with a note beside each one. The notes say what was on the screen. They are not a new component. A guest could browse Home, Search, the map and a merchant. Account and Buy now asked for an email. A later sign-in with the Google account on the Pixel did not finish: Continue with Google returned to the sign-in screen, and the email code was refused because the account has exceeded the allowed number of devices. Nothing was bought. Distances were thousands of kilometres because the emulator is not in the UAE. A test merchant card was on the home list. The merchant About text showed a literal `<p>`. Signed-in redemption, the wallet and checkout were not opened on Android. The iPhone session is recorded below.

## iOS, observed

On 13 December 2026 the signed-in app was captured from a physical iPhone 15 Pro, version 10.12.2, bundle com.theentertainerme.TheEntertainer. Fourteen screens sit on the Figma page iOS, observed, with a note beside each one. Home, Hotels, one hotel, Delivery, Memberships, a partner benefit and the checkout page for UAE 2027 were opened. Search and Account were not. Nothing was paid and no card number was entered. Distances on the cards were thousands of kilometres. A delivery map that showed a street is not on the page. The screens do not select the journey.

## One set of rules

Controls that are 44 high share the 15px label at weight 600, an 8px corner and 16px of side padding. The small button is the dense size: 32 high, 12px, the same weight. Status stays the 15px regular label, because it is not a control. Cards use a 16px corner and the observed hairline. Dialogs use that same corner, with a 16px semibold title and a 15px body. The journey steps use the 8px corner rather than a pill.

## Button size

Marquee Button has two sizes. Medium is 44 high, with the observed 15px label. Small is 32 high and uses the observed 12px caption size, at the same 600 weight, so the two sizes read apart. There is no large size. The homepage did not record one, and the phone screens use the medium action at full width. The Button page shows that as an example: a row 360 wide, the card specimen width, with the button filling it.

## Icons and marks

The Icons page holds the five chrome icons the lab shell already uses: Menu, Close, Sun, Moon and Panel right. Each is 24 by 24. The shell draws them at 18 with a 1.5 stroke, so at 24 the stroke is 2. The stroke uses color/text/primary. They are not a redraw of the product icon set.

The Marks page holds the lab mark at 24 high. The ring is an SVG and the stroke uses color/action/primary. The word marquee. is Inter Tight Semi Bold, outlined as SVG, because the Figma session that built the page could not load Inter Tight as live text. The ENTERTAINER wordmark on that page is the observed homepage PNG, shown at 24 high. It is not redrawn and it is not an SVG.

## FigJam audit board

On 10 December 2026 the product audit framework was placed on the FigJam page Product audit. The lifecycle, the objectives, the levers and the ten opportunity rows are the framework’s wording. They are hypotheses. Twelve Android screens from the signed-out session are attached only where that stage was opened: language, home, sign-in, the device-limit banner, the location ask, search results, filters, the map, the home list, one merchant and one offer, and the notification primer. Repeat use, renewal and advocacy have no screenshot. The savings dashboard and the delivery row have none either. Impact, effort, confidence, priority and owner are blank. Nothing on the board is a validated finding, and nothing on it selects the journey. The opportunity row that says Encore is the framework’s word. The design system in this study is named Marquee.

A second FigJam, ENTERTAINER product experience audit, was added the same day for the interview narrative. It has twelve numbered sections, a colour legend, objective cards, a lifecycle, principle lenses, an audit grid, empty research shelves, seven seeded hypotheses, an unplaced priority matrix, a future-direction note, the Marquee workstream, a candidate measurement frame, and a presentation spine. Screenshots are only the signed-out Android surfaces already captured. Slots that were not opened say they were not captured. No company performance figure is filled in. No priority is assigned. The source brief for that board says Encore. The board uses Marquee, and it says why.

Section 12 was added from a conversation summary dated 10 December 2026. The summary is not a new audit. The board takes the proposed line “From discounts to belonging”, the recruiter’s emphasis, the split between contextual, personal and predictive relevance, the principle that a preference is not an assumption, the legal questions around alcohol-related offers, the hypothesis guardrails, and the native-versus-custom starting points. It records that “What are you up for?”, “Picked for you”, the banner estimate and Cheers were reported earlier and were not re-checked in this session. The job-description themes stay marked as wording to confirm. A different 12-hour split in that summary was not placed beside the timebox already on the board. Expedia case studies stay off it.

## Authorship

This pass was drafted by Cursor’s coding agent. The model was Grok. It is not hand-coded work that an agent later tidied. Rohit reviews it and decides what is fit to show. Expedia, Vemtri and Deesyn portfolio claims stay off the site until he checks the wording and what he personally did.

## Component contract file

TypeScript writes `contracts/generated/components.json` beside the token files. It names the five components, their parts, their props, their states and the CSS variables they use. Pressed is a state of the offer card, so the type, the preview and the file agree. The file is a lab contract for a one to one check. It is not The ENTERTAINER’s design system, and it is not a Figma file.

## Image fill

Marquee Image uses one observed photograph as its fill: the Wild Wadi hero from the public outlet page, saved on 9 December 2026. The React media uses the same file. The place names on the cards stay fictional.

## Machine readable

TypeScript writes the CSS, the DTCG file, the uncompiled platform names, the component contract, and `contracts/generated/marquee.json`. `contracts/generated/figma.json` is a read of the Figma file, refreshed on 10 December 2026. `npm test` fails when the read and the map disagree, and when a Figma code name disagrees with the CSS variable. The read stores names and code syntax, not hex values. Text styles are bound to the type variables, including a 52px display size. Figma headings use Inter Tight. The saved read does not store the font family, so a font change does not alter `figma.json`. `contracts/generated/component-spec.json` is the variant spec, and the Figma spec frames show that same text. A bare number fails the test unless it is one of the listed specimen sizes. Colour bindings are semantic roles. Dark mode uses the dark value of each role. A consumer, premium or partner frame uses that Figma mode for every colour role, including status, disabled and elevation, so a dark lab does not leak into the frame. Code Connect stays blocked because the Deesyn plan is Professional. The file is published. React prop names stay as they are. The map is the translation.

## Git

The repository was created with the app. This phase is not committed yet. Commit when Rohit asks, at a milestone he is happy to keep.
