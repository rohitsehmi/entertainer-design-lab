import type { TokenDefinition } from "./types";

function component(css: string, value: string, description: string): TokenDefinition {
  return {
    css,
    value,
    description,
    origin: "derived",
    group: "component",
    layer: "component",
    status: "proposed",
  };
}

/**
 * Component tokens point at semantic roles. A product theme changes the
 * semantic colours and these follow, without a second set of button colours.
 * Colour aliases are restated on `.btn` in system.css. A var() that lives
 * only on :root is resolved there, so a nested frame would not reach it.
 */
export const componentTokens: TokenDefinition[] = [
  component("--button-height", "var(--size-target)", "Primary button height and touch target."),
  component("--button-height-sm", "var(--size-control-sm)", "Dense button height. Avoid for lone touch targets."),
  component("--button-padding-x", "var(--space-padding-control)", "Button inline padding."),
  component("--button-radius", "var(--radius-8)", "Button corner. Pills are not the default."),
  component("--button-bg", "var(--color-action-primary)", "Primary button fill."),
  component("--button-bg-hover", "var(--color-action-primary-hover)", "Primary button hover."),
  component("--button-bg-pressed", "var(--color-action-primary-pressed)", "Primary button pressed."),
  component("--button-fg", "var(--color-text-on-action)", "Primary button text."),
  component("--button-secondary-bg", "transparent", "Secondary button fill."),
  component("--button-secondary-fg", "var(--color-text-primary)", "Secondary button text."),
  component("--button-secondary-border", "var(--color-border-strong)", "Secondary button border. The same outline as a chip. The homepage hairline is lighter and fails 3:1, so the component does not use it."),
  component("--button-font-size", "var(--font-size-body-small)", "Medium button label. The homepage Buy Now label is 15px."),
  component("--button-font-size-sm", "var(--font-size-caption)", "Small button label. The observed 12px caption size, at the same 600 weight, so Size S reads apart from the 15px label."),
  component("--nav-width", "240px", "Section navigation width."),
  component("--inspector-width", "320px", "Inspector width."),
  component("--topbar-height", "64px", "Top bar minimum height."),
  component("--focus-offset", "3px", "Space between a control and its focus ring."),
];
