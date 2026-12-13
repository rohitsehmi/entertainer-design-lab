import { colorPrimitives } from "./primitives";
import type { ColorMode, TokenDefinition } from "./types";
import { darkTheme, lightTheme } from "../themes/microsite";
import { productThemes } from "../themes/product";

const themeTokens: Record<ColorMode, TokenDefinition[]> = {
  light: lightTheme,
  dark: darkTheme,
  consumer: productThemes.consumer,
  premium: productThemes.premium,
  partner: productThemes.partner,
};

export function colorMap(mode: ColorMode): Map<string, string> {
  const map = new Map<string, string>();
  for (const token of colorPrimitives) map.set(token.css, token.value);
  for (const token of themeTokens[mode]) map.set(token.css, token.value);
  return map;
}

export function resolveValue(map: Map<string, string>, value: string): string {
  let current = value.trim();
  const seen = new Set<string>();
  while (current.startsWith("var(") && current.endsWith(")")) {
    const name = current.slice(4, -1).trim();
    if (seen.has(name)) throw new Error(`Token cycle at ${name}`);
    seen.add(name);
    const next = map.get(name);
    if (!next) throw new Error(`Missing token ${name}`);
    current = next.trim();
  }
  return current;
}

export function resolveToken(mode: ColorMode, cssName: string): string {
  const map = colorMap(mode);
  const value = map.get(cssName);
  if (!value) throw new Error(`Missing token ${cssName} in ${mode}`);
  return resolveValue(map, value);
}
