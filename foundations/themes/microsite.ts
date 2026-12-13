import type { TokenDefinition } from "../tokens/types";

function semantic(css: string, value: string, description: string): TokenDefinition {
  return {
    css,
    value,
    description,
    origin: "derived",
    group: "colour",
    layer: "semantic",
    status: "proposed",
  };
}

/** Light microsite semantics. These paint the lab chrome. */
export const lightTheme: TokenDefinition[] = [
  semantic("--color-bg-canvas", "var(--primitive-canvas)", "Page background."),
  semantic("--color-bg-surface", "var(--primitive-surface)", "Panels and tables."),
  semantic("--color-bg-raised", "var(--primitive-raised)", "Hover and inset fill."),
  semantic("--color-bg-inverse", "var(--primitive-ink)", "Inverse block background."),
  semantic("--color-bg-scrim", "var(--primitive-scrim)", "Overlay scrim."),
  semantic("--color-text-primary", "var(--primitive-ink)", "Primary text."),
  semantic("--color-text-secondary", "var(--primitive-secondary)", "Supporting text."),
  semantic("--color-text-inverse", "var(--primitive-canvas)", "Text on an inverse block."),
  semantic("--color-text-on-action", "var(--primitive-surface)", "Text on a primary action. The homepage label is white."),
  semantic("--color-text-link", "var(--primitive-ink)", "Link text. Homepage links use the same ink as body copy."),
  semantic("--color-text-disabled", "var(--primitive-disabled-text)", "Disabled text."),
  semantic("--color-border-default", "var(--primitive-border)", "Quiet hairline."),
  semantic("--color-border-strong", "var(--primitive-border-strong)", "Control and structural border."),
  semantic("--color-action-primary", "var(--primitive-action)", "Primary action fill."),
  semantic("--color-action-primary-hover", "var(--primitive-action-hover)", "Primary action hover."),
  semantic("--color-action-primary-pressed", "var(--primitive-action-pressed)", "Primary action pressed."),
  semantic("--color-focus-ring", "var(--primitive-action)", "Focus indicator."),
  semantic("--color-accent", "var(--primitive-accent)", "Accent mark. Not for small text on this theme."),
  semantic("--color-status-success", "var(--primitive-success)", "Success text."),
  semantic("--color-status-success-surface", "var(--primitive-success-surface)", "Success surface."),
  semantic("--color-status-warning", "var(--primitive-warning)", "Warning text."),
  semantic("--color-status-warning-surface", "var(--primitive-warning-surface)", "Warning surface."),
  semantic("--color-status-error", "var(--primitive-error)", "Error text."),
  semantic("--color-status-error-surface", "var(--primitive-error-surface)", "Error surface."),
  semantic("--color-disabled-bg", "var(--primitive-canvas)", "Disabled control fill."),
  semantic("--color-disabled-border", "var(--primitive-border-strong)", "Disabled control border."),
];

/** Dark microsite semantics. Same roles, different paints. */
export const darkTheme: TokenDefinition[] = [
  semantic("--color-bg-canvas", "var(--primitive-dark-canvas)", "Page background."),
  semantic("--color-bg-surface", "var(--primitive-dark-surface)", "Panels and tables."),
  semantic("--color-bg-raised", "var(--primitive-dark-raised)", "Hover and inset fill."),
  semantic("--color-bg-inverse", "var(--primitive-canvas)", "Inverse block background."),
  semantic("--color-bg-scrim", "var(--primitive-scrim)", "Overlay scrim."),
  semantic("--color-text-primary", "var(--primitive-canvas)", "Primary text."),
  semantic("--color-text-secondary", "var(--primitive-dark-secondary)", "Supporting text."),
  semantic("--color-text-inverse", "var(--primitive-ink)", "Text on an inverse block."),
  semantic("--color-text-on-action", "var(--primitive-surface)", "White label on the blue action. The homepage has no dark theme."),
  semantic("--color-text-link", "var(--primitive-canvas)", "Link text on the dark canvas. The blue fails 4.5:1 here, so the link stays the light text colour."),
  semantic("--color-text-disabled", "var(--primitive-dark-disabled)", "Disabled text."),
  semantic("--color-border-default", "var(--primitive-dark-border)", "Quiet hairline."),
  semantic("--color-border-strong", "var(--primitive-dark-border-strong)", "Control and structural border."),
  semantic("--color-action-primary", "var(--primitive-action)", "Primary action fill. Same blue as the homepage button."),
  semantic("--color-action-primary-hover", "var(--primitive-dark-action-hover)", "Primary action hover."),
  semantic("--color-action-primary-pressed", "var(--primitive-dark-action-pressed)", "Primary action pressed."),
  semantic("--color-focus-ring", "var(--primitive-action)", "Focus indicator. The blue passes 3:1 on the dark canvas."),
  semantic("--color-accent", "var(--primitive-accent)", "Accent mark and large moments."),
  semantic("--color-status-success", "var(--primitive-dark-success)", "Success text."),
  semantic("--color-status-success-surface", "var(--primitive-dark-success-surface)", "Success surface."),
  semantic("--color-status-warning", "var(--primitive-dark-warning)", "Warning text."),
  semantic("--color-status-warning-surface", "var(--primitive-dark-warning-surface)", "Warning surface."),
  semantic("--color-status-error", "var(--primitive-dark-error)", "Error text."),
  semantic("--color-status-error-surface", "var(--primitive-dark-error-surface)", "Error surface."),
  semantic("--color-disabled-bg", "var(--primitive-dark-canvas)", "Disabled control fill."),
  semantic("--color-disabled-border", "var(--primitive-dark-border-strong)", "Disabled control border."),
];
