# Design

Marquee is the name of this lab. The wordmark is `marquee.` in type, with a small open ring. Deesyn is the studio. This file describes the lab’s own interface. It is not The ENTERTAINER’s design system. Encore is Spotify’s name, so this lab does not use it.

## Intent

A lab you can walk through. The chrome is quiet, the type is large, and the tokens on the foundations page are the tokens painting the page. Product ideas, when they arrive, sit in frames that are labelled as proposals.

## Colour

Primitives, then semantic roles, then component tokens.

The light paints follow the public homepage, measured 10 December 2026: white page, ink `#282828`, secondary `#737373`, action `#0866FF`, outline `#C7C7C7`, footer `#FAFAFA`, smiley `#FFA400`. Dark canvas, hover, status colours and the strong border are derived. The target is AA for the pairs the test lists, not a certificate.

The smiley fails as small text on white, so it is a mark. Links on light use the ink, as the homepage links do. The primary button is the blue with a white label. Disabled text uses a colour that passes on the canvas. It does not rely on opacity.

Product themes override semantic colours inside `[data-product-theme]`. The lab chrome does not take those overrides.

## Type

Inter Tight for headings and Noto Sans for body and controls, as on the public homepage. Geist Mono stays on token names. Noto Sans Arabic leads when the document direction is Arabic. The measured sizes are display 52, section 44, price 28, savings line 20, body 16, control 15 and caption 12. Body large was not on the page. Display, h1 and h2 step down on small screens. Long-form pages stay in English. The shell is translated.

## Space, grid and shape

Spacing is a fixed scale. Compact density swaps the space tokens and leaves type and the 44px target alone. The grid is 4, 8 or 12 columns, with gutters 16, 20 and 24, and margins 16, 24 and 32. Content sits in 1120px. Reading measure is 66ch. Corners are small. Buttons use an 8px radius, not a pill.

## Motion

Duration, easing and distance are tokens. Reduced motion sets duration and distance to zero. The foundations sample is one square, with replay and reset. The motion lab uses Motion for opacity and GSAP for translation. They do not share an element.

## Shell

A top bar, a section list from 768px, and an inspector from 1200px when it is open. Below that the inspector is a layer. Below 640px that layer is full width. Escape closes it. The mobile section list closes when the route changes.

The inspector shows a note for the route, or the token you select. Copy name and copy value sit on the token.

## What is deliberately plain

The routes hold the lab. The audit is the public homepage. Android and iOS screens are observations, filed on the Figma pages, and they do not select the journey. Empty states stay empty where a screen was not opened. They are not filled with imagined product evidence.
