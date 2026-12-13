# Marquee --- Design System

> Designed for experiences worth repeating.

Independent design system concept for The ENTERTAINER, by Rohit Sehmi / Deesyn.

## Cursor instructions

Read this alongside `ENTERTAINER-MASTER-BUILD.md`. This is a naming and identity addendum, not a replacement for the master specification. Inspect the existing repository before making changes. Retain the `entertainer-design-lab` project folder and the hard 12-hour sprint limit. Do not rebuild working features simply to rename them.

## Brand rationale

Marquee is the name of this system. Encore was the previous name. Spotify uses Encore, so this lab does not. It should feel premium, precise and credible to designers and engineers.

**Positioning:** A unified design language connecting brands, platforms, people and experiences through thoughtful design and intelligent engineering.

**Status:** Independent interview concept, not an official ENTERTAINER system. The name is Marquee. Spotify uses Encore. Naming availability and trademarks have not been checked. Do not imply affiliation or reuse Spotify's identity.

## Naming architecture

  Layer                        Name
  ---------------------------- --------------------
  Design system                Marquee
  Foundations                  Marquee Foundations
  Component library            Marquee UI
  Motion                       Marquee Motion
  Tokens                       Marquee Tokens
  Interactive playground       Marquee Studio
  Documentation                Marquee Docs
  Machine-readable contracts   Marquee AI
  Platform mappings            Marquee Native
  Multi-brand theming          Marquee Themes

Use only the labels needed for existing functionality; do not create empty modules for naming completeness.

## Visual identity

-   Display wordmark: **marquee.** --- lowercase, confident, typographic and restrained.
-   Descriptor: An independent design system concept for The ENTERTAINER.
-   Tagline: Designed for experiences worth repeating.
-   Explore a simple original repeat/loop motif, without copying existing brand marks.
-   Use Geist and Geist Mono, strong hierarchy, precise alignment and purposeful whitespace.
-   The live light palette now follows the public homepage, measured 10 December 2026, not the brief’s greens. See DECISIONS.md. The older brief values were canvas `#F7F8F6`, ink `#101412`, secondary `#59635F`, border `#DCE2DE`, accent `#00E49E` and action `#005C40`.
-   These are proposed lab colours, not verified ENTERTAINER tokens. Keep the lab identity separate from consumer and partner themes. Validate contrast and dark mode.

## Implementation

-   Update navigation, page metadata, README, DESIGN.md and relevant documentation to use Marquee consistently.
-   Preserve the existing primitive → semantic → component token architecture and machine-readable JSON contracts.
-   Use `marquee` as the internal namespace for new identifiers where appropriate; avoid breaking existing imports or token references.
-   Marquee Studio should expose actual reusable components, theme switching, states, anatomy, code and accessibility requirements.
-   Marquee Motion should demonstrate GSAP orchestration and Motion component transitions, with reduced-motion support.
-   Use Astryx and 21st.dev selectively as specified in the master brief; validate compatibility and licences.
-   Clearly distinguish observed evidence, inferred patterns and proposed designs. Label native platform simulations and untested code appropriately.

## Acceptance criteria

-   Consistent Marquee identity throughout the lab.
-   Existing functionality preserved; build and critical tests pass.
-   No unsupported claims of official affiliation or extracted production tokens.
-   Naming changes recorded in BUILD_LOG.md and DECISIONS.md.
-   Spend no more than 20 minutes on the naming update; prioritise the core journey, component craft and interview readiness.

## Start now

Apply this identity to the current project, report any conflicts with the master specification, and continue the current sprint phase. Ask Rohit only if a consequential branding decision blocks progress.
