import { componentTokens } from "./component";
import {
  borderPrimitives,
  colorPrimitives,
  elevationColorPrimitives,
  elevationPrimitives,
  fontStacks,
  layoutPrimitives,
  motionPrimitives,
  opacityPrimitives,
  radiusPrimitives,
  sizePrimitives,
  spaceAliases,
  spacePrimitives,
  typePrimitives,
  zPrimitives,
} from "./primitives";
import type { TokenDefinition } from "./types";
import { darkTheme, lightTheme } from "../themes/microsite";
import { productThemes } from "../themes/product";

type DtcgNode = {
  $type?: string;
  $value: string | number | number[];
  $description: string;
  $extensions: {
    lab: {
      css: string;
      origin: string;
      status: string;
      layer: string;
    };
  };
};

function typeFor(token: TokenDefinition): string | undefined {
  const { value, css, group } = token;
  if (value.startsWith("cubic-bezier")) return "cubicBezier";
  if (value.endsWith("ms")) return "duration";
  if (group === "colour" || group === "product" || value.startsWith("#") || value.startsWith("rgb")) return "color";
  if (value.endsWith("px") || value.endsWith("ch")) return "dimension";
  if (css.includes("font-weight")) return "fontWeight";
  if (css.includes("font-") && css.endsWith("-stack")) return "fontFamily";
  if (group === "opacity" || group === "z" || css === "--grid-columns" || css.includes("font-weight")) return "number";
  return undefined;
}

function aliasPath(cssName: string): string | undefined {
  const bare = cssName.replace(/^--/, "");
  if (cssName.startsWith("--primitive-")) return `color.primitive.${cssName.slice("--primitive-".length)}`;
  if (cssName.startsWith("--space-")) return `space.${bare}`;
  if (cssName.startsWith("--radius-")) return `radius.${bare}`;
  if (cssName.startsWith("--border-width-")) return `border.${bare}`;
  if (cssName.startsWith("--elevation-")) return `elevation.${bare}`;
  if (cssName.startsWith("--size-")) return `size.${bare}`;
  if (cssName.startsWith("--font-")) return `type.${bare}`;
  if (cssName.startsWith("--duration-") || cssName.startsWith("--ease-") || cssName.startsWith("--motion-")) {
    return `motion.${bare}`;
  }
  if (cssName.startsWith("--color-")) return `color.semantic.light.${bare}`;
  return undefined;
}

function valueFor(token: TokenDefinition): string | number | number[] {
  const bezier = token.value.match(
    /^cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)$/,
  );
  if (bezier) return bezier.slice(1).map(Number);
  const variable = token.value.match(/^var\((--[\w-]+)\)$/);
  if (variable) {
    const path = aliasPath(variable[1]);
    return path ? `{${path}}` : token.value;
  }
  if ((typeFor(token) === "number" || typeFor(token) === "fontWeight") && /^-?\d+(\.\d+)?$/.test(token.value)) {
    return Number(token.value);
  }
  return token.value;
}

function node(token: TokenDefinition): DtcgNode {
  const kind = typeFor(token);
  return {
    ...(kind ? { $type: kind } : {}),
    $value: valueFor(token),
    $description: token.description,
    $extensions: {
      lab: {
        css: token.css,
        origin: token.origin,
        status: token.status,
        layer: token.layer,
      },
    },
  };
}

function nest(tokens: TokenDefinition[], key: (token: TokenDefinition) => string): Record<string, DtcgNode> {
  return Object.fromEntries(tokens.map((token) => [key(token), node(token)]));
}

const bare = (token: TokenDefinition) => token.css.replace(/^--/, "");
const primitiveId = (token: TokenDefinition) => token.css.replace(/^--primitive-/, "");

export function buildDtcgDocument() {
  return {
    $description:
      "Proposed tokens for an independent ENTERTAINER design lab. These are not production design-system values.",
    color: {
      primitive: nest(colorPrimitives, primitiveId),
      semantic: {
        light: nest(lightTheme, bare),
        dark: nest(darkTheme, bare),
      },
      product: {
        consumer: nest(productThemes.consumer, bare),
        premium: nest(productThemes.premium, bare),
        partner: nest(productThemes.partner, bare),
      },
    },
    space: nest([...spacePrimitives, ...spaceAliases], bare),
    radius: nest(radiusPrimitives, bare),
    border: nest(borderPrimitives, bare),
    elevation: nest([...elevationColorPrimitives, ...elevationPrimitives], bare),
    opacity: nest(opacityPrimitives, bare),
    size: nest(sizePrimitives, bare),
    zIndex: nest(zPrimitives, bare),
    motion: nest(motionPrimitives, bare),
    type: nest([...typePrimitives, ...fontStacks], bare),
    grid: nest(layoutPrimitives, bare),
    component: nest(componentTokens, bare),
  };
}
