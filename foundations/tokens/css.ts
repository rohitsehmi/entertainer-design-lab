import { componentTokens } from "./component";
import {
  borderPrimitives,
  breakpoints,
  colorPrimitives,
  compactSpace,
  darkElevation,
  elevationColorPrimitives,
  elevationPrimitives,
  fontStacks,
  gridByBreakpoint,
  layoutPrimitives,
  motionPrimitives,
  opacityPrimitives,
  radiusPrimitives,
  reducedMotion,
  sizePrimitives,
  spaceAliases,
  spacePrimitives,
  typePrimitives,
  typeRoles,
  zPrimitives,
} from "./primitives";
import type { TokenDefinition } from "./types";
import { darkTheme, lightTheme } from "../themes/microsite";
import { productThemes } from "../themes/product";

function rule(selector: string, tokens: Array<TokenDefinition | [string, string]>, comment?: string): string {
  const body = tokens
    .map((token) => {
      const [name, value] = Array.isArray(token) ? token : [token.css, token.value];
      return `  ${name}: ${value};`;
    })
    .join("\n");
  const note = comment ? `/* ${comment} */\n` : "";
  return `${note}${selector} {\n${body}\n}\n`;
}

function typeClassCss(): string {
  const base: string[] = [];
  const tablet: string[] = [];
  const desktop: string[] = [];

  for (const role of typeRoles) {
    const tracking = role.tracking ? `  letter-spacing: var(${role.tracking});\n` : "";
    const initial = role.mobile ?? {
      size: `var(${role.desktopSize})`,
      line: `var(${role.desktopLine})`,
    };
    base.push(
      `.${role.className} {\n  font-weight: var(${role.weight});\n${tracking}  font-size: ${initial.size};\n  line-height: ${initial.line};\n}`,
    );
    if (role.tablet) {
      tablet.push(
        `  .${role.className} {\n    font-size: ${role.tablet.size};\n    line-height: ${role.tablet.line};\n  }`,
      );
    }
    if (role.mobile || role.tablet) {
      desktop.push(
        `  .${role.className} {\n    font-size: var(${role.desktopSize});\n    line-height: var(${role.desktopLine});\n  }`,
      );
    }
  }

  return [
    base.join("\n\n"),
    tablet.length
      ? `@media (min-width: ${breakpoints.tablet}px) {\n${tablet.join("\n")}\n}`
      : "",
    desktop.length
      ? `@media (min-width: ${breakpoints.desktop}px) {\n${desktop.join("\n")}\n}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

const elevationFollows: Array<[string, string]> = [
  ["--elevation-1", "0 1px 2px var(--color-elevation-1)"],
  ["--elevation-2", "0 12px 32px var(--color-elevation-2)"],
  ["--elevation-3", "0 24px 48px var(--color-elevation-3)"],
];

export function renderTokensCss(): string {
  const rootTokens: TokenDefinition[] = [
    ...colorPrimitives,
    ...spacePrimitives,
    ...spaceAliases,
    ...radiusPrimitives,
    ...borderPrimitives,
    ...elevationColorPrimitives,
    ...elevationPrimitives,
    ...opacityPrimitives,
    ...sizePrimitives,
    ...zPrimitives,
    ...motionPrimitives,
    ...typePrimitives,
    ...fontStacks,
    ...layoutPrimitives,
    ...lightTheme,
    ...componentTokens,
  ];

  return `/* Generated from foundations/tokens. Do not edit by hand. */
${rule(":root", [...rootTokens, ["color-scheme", "light"]], "Primitives, light semantics and component tokens.")}
${rule('[data-theme="dark"]', [...darkTheme, ...Object.entries(darkElevation), ...elevationFollows, ["color-scheme", "dark"]], "Dark semantics override the light roles. The shadow strings are restated so they read this mode.")}
${rule('[data-density="compact"]', Object.entries(compactSpace), "Compact density changes space, not hit targets or type.")}
${rule("[data-product-theme=\"consumer\"]", [...productThemes.consumer, ...elevationFollows], "Proposed consumer theme. Scoped to a frame, not the lab chrome. Status, disabled and elevation stay on the light paints, as in the Figma mode.")}
${rule("[data-product-theme=\"premium\"]", [...productThemes.premium, ...elevationFollows], "Proposed premium theme. Scoped to a frame, not the lab chrome. Status, disabled and elevation stay on the light paints, as in the Figma mode.")}
${rule("[data-product-theme=\"partner\"]", [...productThemes.partner, ...elevationFollows], "Proposed partner theme. Scoped to a frame, not the lab chrome. Status, disabled and elevation stay on the light paints, as in the Figma mode.")}
@media (min-width: ${breakpoints.tablet}px) {
  :root {
    --grid-columns: ${gridByBreakpoint.tablet.columns};
    --grid-gutter: ${gridByBreakpoint.tablet.gutter};
    --grid-margin: ${gridByBreakpoint.tablet.margin};
  }
}

@media (min-width: ${breakpoints.desktop}px) {
  :root {
    --grid-columns: ${gridByBreakpoint.desktop.columns};
    --grid-gutter: ${gridByBreakpoint.desktop.gutter};
    --grid-margin: ${gridByBreakpoint.desktop.margin};
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
${Object.entries(reducedMotion)
  .map(([name, value]) => `    ${name}: ${value};`)
  .join("\n")}
  }
}

${typeClassCss()}
`;
}
