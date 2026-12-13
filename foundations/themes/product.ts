import type { TokenDefinition } from "../tokens/types";

function theme(
  prefix: "consumer" | "premium" | "partner",
  roles: Record<string, string>,
): TokenDefinition[] {
  const descriptions: Record<string, string> = {
    "--color-bg-canvas": "Proposed product canvas.",
    "--color-bg-surface": "Proposed product surface.",
    "--color-bg-raised": "Proposed product raised surface.",
    "--color-text-primary": "Proposed product primary text.",
    "--color-text-secondary": "Proposed product secondary text.",
    "--color-text-on-action": "Proposed product text on a primary action.",
    "--color-text-link": "Proposed product link.",
    "--color-border-default": "Proposed product hairline.",
    "--color-border-strong": "Proposed product control border.",
    "--color-action-primary": "Proposed product action.",
    "--color-action-primary-hover": "Proposed product action hover.",
    "--color-action-primary-pressed": "Proposed product action pressed.",
    "--color-focus-ring": "Proposed product focus ring.",
    "--color-accent": "Proposed product accent.",
    "--color-bg-inverse": "Inverse block. The product modes keep the light ink.",
    "--color-bg-scrim": "Overlay scrim. The same scrim in every mode.",
    "--color-text-inverse": "Text on an inverse block.",
    "--color-text-disabled": "Disabled text. The product modes keep the light disabled text.",
    "--color-status-success": "Success text. The product modes keep the light status colour.",
    "--color-status-success-surface": "Success surface.",
    "--color-status-warning": "Warning text.",
    "--color-status-warning-surface": "Warning surface.",
    "--color-status-error": "Error text.",
    "--color-status-error-surface": "Error surface.",
    "--color-disabled-bg": "Disabled fill. The product modes keep the white canvas.",
    "--color-disabled-border": "Disabled border. The product modes keep the light control border.",
    "--color-elevation-1": "Shadow colour. The product modes keep the light ink shadow.",
    "--color-elevation-2": "Shadow colour for elevation 2.",
    "--color-elevation-3": "Shadow colour for elevation 3.",
  };
  return Object.entries(roles).map(([css, value]) => ({
    css,
    value,
    description: `${descriptions[css] ?? "Proposed product role."} ${prefix} theme. Not an observed ENTERTAINER colour.`,
    origin: "proposal" as const,
    group: "product",
    layer: "semantic" as const,
    status: "proposed" as const,
  }));
}

/**
 * Roles that stay on the light paints in the Figma Consumer, Premium and
 * Partner modes. A dark lab must not leak into a product frame.
 */
const lightModeRoles = {
  "--color-bg-inverse": "var(--primitive-ink)",
  "--color-bg-scrim": "var(--primitive-scrim)",
  "--color-text-inverse": "var(--primitive-canvas)",
  "--color-text-disabled": "var(--primitive-disabled-text)",
  "--color-status-success": "var(--primitive-success)",
  "--color-status-success-surface": "var(--primitive-success-surface)",
  "--color-status-warning": "var(--primitive-warning)",
  "--color-status-warning-surface": "var(--primitive-warning-surface)",
  "--color-status-error": "var(--primitive-error)",
  "--color-status-error-surface": "var(--primitive-error-surface)",
  "--color-disabled-bg": "var(--primitive-canvas)",
  "--color-disabled-border": "var(--primitive-border-strong)",
  "--color-elevation-1": "rgb(40 40 40 / 0.06)",
  "--color-elevation-2": "rgb(40 40 40 / 0.08)",
  "--color-elevation-3": "rgb(40 40 40 / 0.16)",
} as const;

/**
 * Structural product themes. They restyle a preview frame by overriding
 * semantic colours. They do not restyle the lab chrome, and they are not
 * evidence of The ENTERTAINER's brand.
 */
export const productThemes = {
  consumer: theme("consumer", {
    "--color-bg-canvas": "var(--primitive-consumer-canvas)",
    "--color-bg-surface": "var(--primitive-consumer-surface)",
    "--color-bg-raised": "var(--primitive-consumer-surface)",
    "--color-text-primary": "var(--primitive-consumer-ink)",
    "--color-text-secondary": "var(--primitive-consumer-secondary)",
    "--color-text-on-action": "var(--primitive-surface)",
    "--color-text-link": "var(--primitive-consumer-action)",
    "--color-border-default": "var(--primitive-consumer-border)",
    "--color-border-strong": "var(--primitive-consumer-border-strong)",
    "--color-action-primary": "var(--primitive-consumer-action)",
    "--color-action-primary-hover": "var(--primitive-consumer-action-hover)",
    "--color-action-primary-pressed": "var(--primitive-consumer-action-hover)",
    "--color-focus-ring": "var(--primitive-consumer-action)",
    "--color-accent": "var(--primitive-consumer-mark)",
    ...lightModeRoles,
  }),
  premium: theme("premium", {
    "--color-bg-canvas": "var(--primitive-premium-canvas)",
    "--color-bg-surface": "var(--primitive-premium-surface)",
    "--color-bg-raised": "var(--primitive-premium-surface)",
    "--color-text-primary": "var(--primitive-premium-ink)",
    "--color-text-secondary": "var(--primitive-premium-secondary)",
    "--color-text-on-action": "var(--primitive-surface)",
    "--color-text-link": "var(--primitive-premium-accent)",
    "--color-border-default": "var(--primitive-premium-border)",
    "--color-border-strong": "var(--primitive-premium-border-strong)",
    "--color-action-primary": "var(--primitive-premium-ink)",
    "--color-action-primary-hover": "var(--primitive-ink)",
    "--color-action-primary-pressed": "var(--primitive-ink)",
    "--color-focus-ring": "var(--primitive-premium-ink)",
    "--color-accent": "var(--primitive-premium-accent)",
    ...lightModeRoles,
  }),
  partner: theme("partner", {
    "--color-bg-canvas": "var(--primitive-partner-canvas)",
    "--color-bg-surface": "var(--primitive-partner-surface)",
    "--color-bg-raised": "var(--primitive-partner-surface)",
    "--color-text-primary": "var(--primitive-partner-ink)",
    "--color-text-secondary": "var(--primitive-partner-secondary)",
    "--color-text-on-action": "var(--primitive-surface)",
    "--color-text-link": "var(--primitive-partner-action)",
    "--color-border-default": "var(--primitive-partner-border)",
    "--color-border-strong": "var(--primitive-partner-border-strong)",
    "--color-action-primary": "var(--primitive-partner-action)",
    "--color-action-primary-hover": "var(--primitive-partner-action-hover)",
    "--color-action-primary-pressed": "var(--primitive-partner-action-hover)",
    "--color-focus-ring": "var(--primitive-partner-action)",
    "--color-accent": "var(--primitive-partner-action)",
    ...lightModeRoles,
  }),
} as const;
