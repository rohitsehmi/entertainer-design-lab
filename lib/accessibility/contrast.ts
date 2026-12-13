export type Rgb = { r: number; g: number; b: number };

function channel(value: number): number {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function hexToRgb(input: string): Rgb {
  const hex = input.trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    throw new Error(`Expected a 6-digit hex colour, received ${input}`);
  }
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2 contrast ratio. Order of the colours does not matter. */
export function contrastRatio(foreground: string, background: string): number {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

export function contrastThreshold(kind: "text" | "ui"): number {
  return kind === "text" ? 4.5 : 3;
}

export function formatRatio(ratio: number): string {
  return `${ratio.toFixed(2)}:1`;
}

export function parseCssColor(input: string): Rgb | null {
  const hex = input.trim().match(/^#([0-9a-f]{6})$/i);
  if (hex) return hexToRgb(`#${hex[1]}`);
  const rgb = input.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (!rgb) return null;
  return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
}

export function sameColor(a: string, b: string): boolean {
  const left = parseCssColor(a);
  const right = parseCssColor(b);
  if (!left || !right) return false;
  return left.r === right.r && left.g === right.g && left.b === right.b;
}
