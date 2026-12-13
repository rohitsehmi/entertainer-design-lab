import type { TokenDefinition } from "./types";

const proposed = {
  status: "proposed" as const,
  layer: "primitive" as const,
};

function paint(
  css: string,
  value: string,
  description: string,
  origin: TokenDefinition["origin"],
  group = "colour",
  status: TokenDefinition["status"] = "proposed",
): TokenDefinition {
  return { css, value, description, origin, group, layer: "primitive", status };
}

/**
 * Raw paints. The light colours named observed were read from the public
 * homepage on 10 December 2026. They are not an internal design system.
 * Derived paints exist so dark theme, hover and status can meet WCAG contrast.
 */
export const colorPrimitives: TokenDefinition[] = [
  paint(
    "--primitive-canvas",
    "#FFFFFF",
    "Page background on the public homepage, measured 10 December 2026.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-surface",
    "#FFFFFF",
    "The page and the cards sit on white.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-ink",
    "#282828",
    "Heading, body and navigation text on the public homepage.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-secondary",
    "#737373",
    "Seen on the country label. It passes as text on white.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-border",
    "#C7C7C7",
    "1px border on the homepage outline control. It sits below the 3:1 non-text threshold against white.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-accent",
    "#FFA400",
    "The smiley in the public wordmark. It fails as small text on white, so it stays a mark colour.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-action",
    "#0866FF",
    "Buy Now fill on the public homepage, with a white label.",
    "observed",
    "colour",
    "observed",
  ),
  paint(
    "--primitive-raised",
    "#FAFAFA",
    "Footer background on the public homepage.",
    "observed",
    "colour",
    "observed",
  ),
  paint("--primitive-action-hover", "#0056D6", "Darker blue for hover. Not measured on the homepage. White text still passes.", "derived"),
  paint("--primitive-action-pressed", "#0047B5", "Darker blue for pressed. Not measured. White text still passes.", "derived"),
  paint(
    "--primitive-border-strong",
    "#8A8A8A",
    "Derived control border that meets 3:1. The homepage outline uses the quieter #C7C7C7.",
    "derived",
  ),
  paint("--primitive-disabled-text", "#767676", "Disabled text that still meets 4.5:1 on white. Not measured on the homepage.", "derived"),
  paint("--primitive-success", "#0E6B3C", "Success text on light surfaces.", "derived"),
  paint("--primitive-success-surface", "#E5F5EC", "Success inset surface.", "derived"),
  paint("--primitive-warning", "#7A4E09", "Warning text on light surfaces.", "derived"),
  paint("--primitive-warning-surface", "#FBF4E6", "Warning inset surface.", "derived"),
  paint("--primitive-error", "#8E1D1D", "Error text on light surfaces.", "derived"),
  paint("--primitive-error-surface", "#FBECEC", "Error inset surface.", "derived"),
  paint("--primitive-scrim", "rgb(40 40 40 / 0.64)", "Modal scrim, from the observed ink. Not used as text.", "derived"),
  paint("--primitive-dark-canvas", "#161616", "Dark theme canvas. The homepage has no dark theme, so this is derived from the observed ink.", "derived"),
  paint("--primitive-dark-surface", "#1F1F1F", "Dark theme surface.", "derived"),
  paint("--primitive-dark-raised", "#2A2A2A", "Dark theme raised surface.", "derived"),
  paint("--primitive-dark-secondary", "#A3A3A3", "Dark theme secondary text.", "derived"),
  paint("--primitive-dark-border", "#2E2E2E", "Dark theme hairline. Below 3:1, matching the light hairline's role.", "derived"),
  paint("--primitive-dark-border-strong", "#6E6E6E", "Dark theme control border. Meets 3:1 against the dark canvas.", "derived"),
  paint("--primitive-dark-disabled", "#9A9A9A", "Dark theme disabled text.", "derived"),
  paint("--primitive-dark-action-hover", "#0056D6", "Same hover blue as the light theme. White text still passes.", "derived"),
  paint("--primitive-dark-action-pressed", "#0047B5", "Same pressed blue as the light theme. White text still passes.", "derived"),
  paint("--primitive-dark-success", "#5DCAA0", "Success text on dark surfaces.", "derived"),
  paint("--primitive-dark-success-surface", "#163028", "Success inset on dark surfaces.", "derived"),
  paint("--primitive-dark-warning", "#E7C48A", "Warning text on dark surfaces.", "derived"),
  paint("--primitive-dark-warning-surface", "#2A2418", "Warning inset on dark surfaces.", "derived"),
  paint("--primitive-dark-error", "#F0B4AE", "Error text on dark surfaces.", "derived"),
  paint("--primitive-dark-error-surface", "#2C1C1C", "Error inset on dark surfaces.", "derived"),
  paint("--primitive-consumer-canvas", "#F6F4F1", "Proposed consumer canvas. Not an observed brand colour.", "proposal", "product"),
  paint("--primitive-consumer-surface", "#FFFDF9", "Proposed consumer surface.", "proposal", "product"),
  paint("--primitive-consumer-ink", "#1C1916", "Proposed consumer ink.", "proposal", "product"),
  paint("--primitive-consumer-secondary", "#5C564E", "Proposed consumer secondary text.", "proposal", "product"),
  paint("--primitive-consumer-action", "#1F3A34", "Proposed consumer action.", "proposal", "product"),
  paint("--primitive-consumer-action-hover", "#163029", "Proposed consumer action hover.", "proposal", "product"),
  paint("--primitive-consumer-border", "#E4DFD8", "Proposed consumer hairline.", "proposal", "product"),
  paint("--primitive-consumer-border-strong", "#6F675F", "Proposed consumer control border.", "proposal", "product"),
  paint("--primitive-consumer-mark", "#C4A574", "Proposed consumer decorative mark. Not for small text.", "proposal", "product"),
  paint("--primitive-premium-canvas", "#F3F1EC", "Proposed premium canvas. Not an observed brand colour.", "proposal", "product"),
  paint("--primitive-premium-surface", "#FBFAF7", "Proposed premium surface.", "proposal", "product"),
  paint("--primitive-premium-ink", "#1A1A1A", "Proposed premium ink.", "proposal", "product"),
  paint("--primitive-premium-secondary", "#5C564E", "Proposed premium secondary text.", "proposal", "product"),
  paint("--primitive-premium-border", "#E6E1D8", "Proposed premium hairline.", "proposal", "product"),
  paint("--primitive-premium-border-strong", "#6E675F", "Proposed premium control border.", "proposal", "product"),
  paint("--primitive-premium-accent", "#7A5B32", "Proposed premium accent that passes as text.", "proposal", "product"),
  paint("--primitive-premium-mark", "#C4A574", "Proposed premium decorative mark. Not for small text.", "proposal", "product"),
  paint("--primitive-partner-canvas", "#F4F6F8", "Proposed partner canvas. Not an observed brand colour.", "proposal", "product"),
  paint("--primitive-partner-surface", "#FFFFFF", "Proposed partner surface.", "proposal", "product"),
  paint("--primitive-partner-ink", "#14202E", "Proposed partner ink.", "proposal", "product"),
  paint("--primitive-partner-secondary", "#4A5968", "Proposed partner secondary text.", "proposal", "product"),
  paint("--primitive-partner-action", "#1E3A5F", "Proposed partner action.", "proposal", "product"),
  paint("--primitive-partner-action-hover", "#162C49", "Proposed partner action hover.", "proposal", "product"),
  paint("--primitive-partner-border", "#D5DDE6", "Proposed partner hairline.", "proposal", "product"),
  paint("--primitive-partner-border-strong", "#5C6B7C", "Proposed partner control border.", "proposal", "product"),
];

function scale(
  group: string,
  items: Array<[string, string, string]>,
  origin: TokenDefinition["origin"] = "brief",
): TokenDefinition[] {
  return items.map(([css, value, description]) => ({
    css,
    value,
    description,
    origin,
    group,
    ...proposed,
  }));
}

export const spacePrimitives: TokenDefinition[] = scale("space", [
  ["--space-0", "0px", "No space."],
  ["--space-2", "2px", "Optical correction."],
  ["--space-4", "4px", "Tight inset."],
  ["--space-8", "8px", "Inline gap."],
  ["--space-12", "12px", "Compact stack."],
  ["--space-16", "16px", "Default stack and control padding."],
  ["--space-20", "20px", "Related block gap."],
  ["--space-24", "24px", "Group padding."],
  ["--space-32", "32px", "Section inset."],
  ["--space-40", "40px", "Large group gap."],
  ["--space-48", "48px", "Page block start."],
  ["--space-64", "64px", "Section gap."],
  ["--space-80", "80px", "Major section gap."],
  ["--space-96", "96px", "Page section."],
  ["--space-128", "128px", "Exhibition space."],
]);

export const spaceAliases: TokenDefinition[] = [
  {
    css: "--space-padding-control",
    value: "var(--space-16)",
    description: "Horizontal padding inside a control.",
    origin: "derived",
    group: "space",
    layer: "semantic",
    status: "proposed",
  },
  {
    css: "--space-gap-stack",
    value: "var(--space-16)",
    description: "Default vertical rhythm.",
    origin: "derived",
    group: "space",
    layer: "semantic",
    status: "proposed",
  },
  {
    css: "--space-gap-inline",
    value: "var(--space-8)",
    description: "Default inline gap.",
    origin: "derived",
    group: "space",
    layer: "semantic",
    status: "proposed",
  },
  {
    css: "--space-section",
    value: "var(--space-80)",
    description: "Space between page sections.",
    origin: "derived",
    group: "space",
    layer: "semantic",
    status: "proposed",
  },
];

/** Compact density replaces the space scale. Hit targets do not shrink. */
export const compactSpace: Record<string, string> = {
  "--space-4": "2px",
  "--space-8": "4px",
  "--space-12": "8px",
  "--space-16": "12px",
  "--space-20": "16px",
  "--space-24": "16px",
  "--space-32": "24px",
  "--space-40": "32px",
  "--space-48": "32px",
  "--space-64": "48px",
  "--space-80": "64px",
  "--space-96": "64px",
  "--space-128": "96px",
};

export const radiusPrimitives: TokenDefinition[] = scale("radius", [
  ["--radius-0", "0px", "Square."],
  ["--radius-4", "4px", "Tight corner."],
  ["--radius-8", "8px", "Default control corner."],
  ["--radius-12", "12px", "Card corner."],
  ["--radius-16", "16px", "Sheet corner."],
  ["--radius-24", "24px", "Large sheet corner."],
  ["--radius-full", "9999px", "Pill. Reserved for chips, not general buttons."],
]);

export const borderPrimitives: TokenDefinition[] = scale("border", [
  ["--border-width-1", "1px", "Hairline and control border."],
  ["--border-width-2", "2px", "Focus and active mark."],
]);

export const elevationColorPrimitives: TokenDefinition[] = [
  paint(
    "--color-elevation-1",
    "rgb(40 40 40 / 0.06)",
    "Shadow colour for elevation 1. The offset and blur stay on the elevation token.",
    "derived",
    "elevation",
  ),
  paint(
    "--color-elevation-2",
    "rgb(40 40 40 / 0.08)",
    "Shadow colour for elevation 2. The offset and blur stay on the elevation token.",
    "derived",
    "elevation",
  ),
  paint(
    "--color-elevation-3",
    "rgb(40 40 40 / 0.16)",
    "Shadow colour for elevation 3. The offset and blur stay on the elevation token.",
    "derived",
    "elevation",
  ),
];

export const elevationPrimitives: TokenDefinition[] = scale(
  "elevation",
  [
    ["--elevation-0", "none", "No shadow. The page uses this."],
    ["--elevation-1", "0 1px 2px var(--color-elevation-1)", "Pressed-adjacent rest. Rarely used."],
    ["--elevation-2", "0 12px 32px var(--color-elevation-2)", "Dialogs and sheets."],
    ["--elevation-3", "0 24px 48px var(--color-elevation-3)", "Modal emphasis."],
  ],
  "derived",
);

export const darkElevation: Record<string, string> = {
  "--color-elevation-1": "rgb(0 0 0 / 0.4)",
  "--color-elevation-2": "rgb(0 0 0 / 0.36)",
  "--color-elevation-3": "rgb(0 0 0 / 0.48)",
};

export const opacityPrimitives: TokenDefinition[] = scale(
  "opacity",
  [
    ["--opacity-0", "0", "Hidden."],
    ["--opacity-8", "0.08", "Tint."],
    ["--opacity-16", "0.16", "Hover tint."],
    ["--opacity-40", "0.4", "Graphic disabled. Text uses a colour token instead, so contrast stays predictable."],
    ["--opacity-64", "0.64", "Scrim strength."],
    ["--opacity-100", "1", "Solid."],
  ],
  "derived",
);

export const sizePrimitives: TokenDefinition[] = scale(
  "size",
  [
    ["--size-icon-16", "16px", "Inline icon."],
    ["--size-icon-20", "20px", "Control icon."],
    ["--size-icon-24", "24px", "Standalone icon."],
    ["--size-control-sm", "32px", "Dense control. Not for primary touch targets."],
    ["--size-target", "44px", "Minimum touch target for primary controls."],
    ["--size-56", "56px", "Large touch row."],
  ],
  "derived",
);

export const zPrimitives: TokenDefinition[] = scale(
  "z",
  [
    ["--z-base", "0", "Document flow."],
    ["--z-sticky", "20", "Top bar and sticky section nav."],
    ["--z-overlay", "40", "Scrim."],
    ["--z-inspector", "50", "Inspector when it overlays."],
    ["--z-dialog", "60", "Dialog and sheet."],
    ["--z-toast", "70", "Toast."],
    ["--z-skip", "80", "Skip link."],
  ],
  "derived",
);

export const motionPrimitives: TokenDefinition[] = scale(
  "motion",
  [
    ["--duration-instant", "0ms", "No perceptible wait."],
    ["--duration-fast", "100ms", "Colour and small state."],
    ["--duration-feedback", "150ms", "Hover, press, toggle."],
    ["--duration-standard", "250ms", "Most component changes."],
    ["--duration-transition", "350ms", "Moving between views."],
    ["--duration-emphasis", "500ms", "A change the reader should notice."],
    ["--duration-orchestrated", "700ms", "A longer sequence. Used on the motion page."],
    ["--ease-standard", "cubic-bezier(0.2, 0, 0, 1)", "Default deceleration."],
    ["--ease-entrance", "cubic-bezier(0, 0, 0.2, 1)", "Something arriving."],
    ["--ease-exit", "cubic-bezier(0.4, 0, 1, 1)", "Something leaving."],
    ["--ease-emphasis", "cubic-bezier(0.2, 0.8, 0.2, 1)", "A deliberate overshoot-free emphasis."],
    ["--motion-distance-sm", "4px", "Nudge."],
    ["--motion-distance-md", "8px", "Related element."],
    ["--motion-distance-lg", "16px", "Section or sheet."],
    ["--motion-distance-xl", "24px", "Page transition."],
  ],
  "derived",
);

export const reducedMotion: Record<string, string> = {
  "--duration-fast": "0ms",
  "--duration-feedback": "0ms",
  "--duration-standard": "0ms",
  "--duration-transition": "0ms",
  "--duration-emphasis": "0ms",
  "--duration-orchestrated": "0ms",
  "--motion-distance-sm": "0px",
  "--motion-distance-md": "0px",
  "--motion-distance-lg": "0px",
  "--motion-distance-xl": "0px",
};

export const typePrimitives: TokenDefinition[] = scale("type", [
  ["--font-size-display", "52px", "Observed on the homepage. The main heading is 52px."],
  ["--font-line-display", "64px", "Observed on the homepage. The main heading line height is 64px."],
  ["--font-tracking-display", "0em", "Observed on the homepage. The main heading tracking is normal."],
  ["--font-weight-display", "700", "Observed on the homepage. The main heading weight is 700."],
  ["--font-size-h1", "44px", "Observed on the homepage. Section headings are 44px."],
  ["--font-line-h1", "52px", "Observed on the homepage. Section headings use a 52px line."],
  ["--font-tracking-h1", "-0.5px", "Observed on the homepage. Section headings use -0.5px tracking."],
  ["--font-weight-h1", "700", "Observed on the homepage. Section headings are weight 700."],
  ["--font-size-h2", "28px", "Observed on the homepage. Membership prices are 28px."],
  ["--font-line-h2", "34px", "Observed on the homepage. Membership prices use a 34px line."],
  ["--font-tracking-h2", "0em", "Observed on the homepage. Prices use normal tracking."],
  ["--font-weight-h2", "700", "Observed on the homepage. Prices are weight 700."],
  ["--font-size-h3", "20px", "Observed on the homepage. The savings line is 20px."],
  ["--font-line-h3", "26px", "Observed on the homepage. The savings line uses a 26px line."],
  ["--font-tracking-h3", "0em", "Observed on the homepage. The savings line uses normal tracking."],
  ["--font-weight-h3", "700", "Observed on the homepage. The savings line is weight 700."],
  ["--font-size-h4", "16px", "Observed on the homepage. Body copy is 16px, and this heading uses that size."],
  ["--font-line-h4", "20px", "Observed on the homepage. 16px copy uses a 20px line."],
  ["--font-tracking-h4", "0em", "Observed on the homepage. That copy uses normal tracking."],
  ["--font-weight-h4", "600", "Observed on the homepage. Navigation and buttons are weight 600."],
  ["--font-size-body-large", "18px", "Not measured on the homepage. Kept from the earlier scale."],
  ["--font-line-body-large", "28px", "Not measured on the homepage. Kept from the earlier scale."],
  ["--font-weight-body-large", "400", "Not measured on the homepage. Kept from the earlier scale."],
  ["--font-size-body", "16px", "Observed on the homepage. The members line is 16px."],
  ["--font-line-body", "20px", "Observed on the homepage. The members line uses a 20px line."],
  ["--font-weight-body", "400", "Observed on the homepage. Body copy is weight 400."],
  ["--font-size-body-small", "15px", "Observed on the homepage. Buttons and navigation are 15px. Category sentences were 14px."],
  ["--font-line-body-small", "20px", "Observed on the homepage. The 15px label uses a 20px line."],
  ["--font-weight-body-small", "400", "Body small weight. Buttons set their own 600."],
  ["--font-size-caption", "12px", "Observed on the homepage. The small membership line is 12px."],
  ["--font-line-caption", "18px", "Observed on the homepage. That line uses an 18px line."],
  ["--font-tracking-caption", "0em", "Observed on the homepage. That line uses normal tracking."],
  ["--font-weight-caption", "400", "Observed on the homepage. That line is weight 400."],
]).map((token) =>
  token.description.startsWith("Observed")
    ? { ...token, origin: "observed" as const, status: "observed" as const }
    : token,
);

export const fontStacks: TokenDefinition[] = [
  {
    css: "--font-sans-stack",
    value: 'var(--font-noto-sans), var(--font-noto-arabic), system-ui, sans-serif',
    description: "Noto Sans for body and controls, as on the public homepage. Noto Sans Arabic follows for Arabic glyphs.",
    origin: "observed",
    group: "type",
    layer: "primitive",
    status: "observed",
  },
  {
    css: "--font-display-stack",
    value: 'var(--font-inter-tight), var(--font-noto-arabic), system-ui, sans-serif',
    description: "Inter Tight for headings, as on the public homepage. Noto Sans Arabic follows for Arabic glyphs.",
    origin: "observed",
    group: "type",
    layer: "primitive",
    status: "observed",
  },
  {
    css: "--font-mono-stack",
    value: 'var(--font-geist-mono), ui-monospace, monospace',
    description: "Geist Mono for indexes, token names and timings.",
    origin: "brief",
    group: "type",
    layer: "primitive",
    status: "proposed",
  },
  {
    css: "--font-arabic-stack",
    value: 'var(--font-noto-arabic), var(--font-noto-sans), system-ui, sans-serif',
    description: "Noto Sans Arabic leads when the page direction is Arabic. The homepage uses the same pair.",
    origin: "derived",
    group: "type",
    layer: "primitive",
    status: "proposed",
  },
];

export const layoutPrimitives: TokenDefinition[] = scale(
  "grid",
  [
    ["--grid-columns", "4", "Mobile column count."],
    ["--grid-gutter", "16px", "Mobile gutter."],
    ["--grid-margin", "16px", "Mobile page margin."],
    ["--content-max", "1120px", "Maximum content width."],
    ["--reading-max", "66ch", "Reading measure."],
    ["--breakpoint-tablet", "768px", "Tablet breakpoint. Media queries cannot read this variable, so the emitter writes the literal."],
    ["--breakpoint-desktop", "1200px", "Desktop breakpoint."],
  ],
  "derived",
);

export const breakpoints = {
  tablet: 768,
  desktop: 1200,
} as const;

export const gridByBreakpoint = {
  mobile: { columns: "4", gutter: "16px", margin: "16px" },
  tablet: { columns: "8", gutter: "20px", margin: "24px" },
  desktop: { columns: "12", gutter: "24px", margin: "32px" },
} as const;

export const typeRoles = [
  {
    className: "type-display",
    weight: "--font-weight-display",
    tracking: "--font-tracking-display",
    mobile: { size: "40px", line: "48px" },
    tablet: { size: "52px", line: "64px" },
    desktopSize: "--font-size-display",
    desktopLine: "--font-line-display",
  },
  {
    className: "type-h1",
    weight: "--font-weight-h1",
    tracking: "--font-tracking-h1",
    mobile: { size: "32px", line: "40px" },
    tablet: { size: "44px", line: "52px" },
    desktopSize: "--font-size-h1",
    desktopLine: "--font-line-h1",
  },
  {
    className: "type-h2",
    weight: "--font-weight-h2",
    tracking: "--font-tracking-h2",
    mobile: { size: "24px", line: "32px" },
    tablet: { size: "28px", line: "34px" },
    desktopSize: "--font-size-h2",
    desktopLine: "--font-line-h2",
  },
  {
    className: "type-h3",
    weight: "--font-weight-h3",
    tracking: "--font-tracking-h3",
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-h3",
    desktopLine: "--font-line-h3",
  },
  {
    className: "type-h4",
    weight: "--font-weight-h4",
    tracking: "--font-tracking-h4",
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-h4",
    desktopLine: "--font-line-h4",
  },
  {
    className: "type-body-large",
    weight: "--font-weight-body-large",
    tracking: null,
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-body-large",
    desktopLine: "--font-line-body-large",
  },
  {
    className: "type-body",
    weight: "--font-weight-body",
    tracking: null,
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-body",
    desktopLine: "--font-line-body",
  },
  {
    className: "type-body-small",
    weight: "--font-weight-body-small",
    tracking: null,
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-body-small",
    desktopLine: "--font-line-body-small",
  },
  {
    className: "type-caption",
    weight: "--font-weight-caption",
    tracking: "--font-tracking-caption",
    mobile: null,
    tablet: null,
    desktopSize: "--font-size-caption",
    desktopLine: "--font-line-caption",
  },
] as const;
