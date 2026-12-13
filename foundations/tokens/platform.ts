import { lightTheme } from "../themes/microsite";
import { productThemes } from "../themes/product";
import { borderPrimitives, darkElevation, elevationColorPrimitives, radiusPrimitives, sizePrimitives, spacePrimitives, typePrimitives } from "./primitives";
import { resolveToken } from "./resolve";
import type { ColorMode, TokenDefinition } from "./types";

export type PlatformName = {
  android: string;
  ios: string;
};

export type PlatformEntry = PlatformName & {
  css: string;
  value: string;
};

const description =
  "Uncompiled platform names for the lab tokens. Android and iOS names match the Figma code syntax. Nothing here was compiled, and these are not The ENTERTAINER’s production tokens. Consumer, premium and partner colours are proposals. Space is the comfortable scale.";

export function platformName(css: string): PlatformName {
  const parts = css.replace(/^--/, "").split("-").filter(Boolean);
  const android = parts.map((part, index) => (index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1))).join("");
  return { android, ios: `Marquee.${parts.join(".")}` };
}

function entry(css: string, value: string): PlatformEntry {
  return { css, value, ...platformName(css) };
}

function colors(mode: ColorMode, tokens: TokenDefinition[]): PlatformEntry[] {
  return tokens.map((token) => entry(token.css, resolveToken(mode, token.css)));
}

function raw(tokens: TokenDefinition[]): PlatformEntry[] {
  return tokens.map((token) => entry(token.css, token.value));
}

export function buildPlatformDocument() {
  return {
    $description: description,
    color: {
      light: [...colors("light", lightTheme), ...elevationColorPrimitives.map((token) => entry(token.css, token.value))],
      dark: [
        ...colors("dark", lightTheme),
        ...elevationColorPrimitives.map((token) => entry(token.css, darkElevation[token.css] ?? token.value)),
      ],
      consumer: colors("consumer", productThemes.consumer),
      premium: colors("premium", productThemes.premium),
      partner: colors("partner", productThemes.partner),
    },
    space: raw(spacePrimitives),
    radius: raw(radiusPrimitives),
    border: raw(borderPrimitives),
    size: raw(sizePrimitives),
    type: raw(typePrimitives),
  };
}

function swiftEnum(name: string, entries: PlatformEntry[]): string {
  const lines = entries.map((item) => `  static let ${item.android} = "${item.value}" // ${item.ios}`);
  return `enum ${name} {\n${lines.join("\n")}\n}`;
}

export function renderIosTokens(): string {
  const document = buildPlatformDocument();
  return [
    "// Uncompiled. Generated from the lab tokens. Not an iOS build, and not The ENTERTAINER’s production tokens.",
    swiftEnum("MarqueeColorLight", document.color.light),
    swiftEnum("MarqueeColorDark", document.color.dark),
    swiftEnum("MarqueeSpace", document.space),
    swiftEnum("MarqueeRadius", document.radius),
    "",
  ].join("\n\n");
}

function androidColors(entries: PlatformEntry[]): string {
  const lines = entries.map((item) => `  <color name="${item.android}">${item.value}</color>`);
  return ["<resources>", ...lines, "</resources>", ""].join("\n");
}

export function renderAndroidColors(mode: "light" | "dark"): string {
  const document = buildPlatformDocument();
  return [
    `<!-- Uncompiled. ${mode} lab colours. Not an Android resource build, and not The ENTERTAINER’s production tokens. -->`,
    androidColors(document.color[mode]),
  ].join("\n");
}
