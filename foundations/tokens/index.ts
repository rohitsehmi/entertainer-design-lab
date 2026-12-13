export type { ColorMode, ContrastExpectation, EvidenceStatus, TokenDefinition, TokenLayer, TokenOrigin } from "./types";
export { buildDtcgDocument } from "./dtcg";
export { renderTokensCss } from "./css";
export { colorMap, resolveToken, resolveValue } from "./resolve";
export { componentTokens } from "./component";
export { lightTheme, darkTheme } from "../themes/microsite";
export { productThemes } from "../themes/product";
export {
  borderPrimitives,
  colorPrimitives,
  motionPrimitives,
  radiusPrimitives,
  spacePrimitives,
  typePrimitives,
  typeRoles,
} from "./primitives";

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

export type CatalogToken = TokenDefinition & {
  scope: string;
};

export const catalog: CatalogToken[] = [
  ...colorPrimitives.map((token) => ({ ...token, scope: token.group === "product" ? "product primitive" : "all themes" })),
  ...spacePrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...spaceAliases.map((token) => ({ ...token, scope: "all themes" })),
  ...radiusPrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...borderPrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...elevationColorPrimitives.map((token) => ({ ...token, scope: "light" })),
  ...elevationPrimitives.map((token) => ({ ...token, scope: "light" })),
  ...opacityPrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...sizePrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...zPrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...motionPrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...typePrimitives.map((token) => ({ ...token, scope: "all themes" })),
  ...fontStacks.map((token) => ({ ...token, scope: "all themes" })),
  ...layoutPrimitives.map((token) => ({ ...token, scope: "responsive" })),
  ...lightTheme.map((token) => ({ ...token, scope: "light" })),
  ...darkTheme.map((token) => ({ ...token, scope: "dark" })),
  ...productThemes.consumer.map((token) => ({ ...token, scope: "consumer" })),
  ...productThemes.premium.map((token) => ({ ...token, scope: "premium" })),
  ...productThemes.partner.map((token) => ({ ...token, scope: "partner" })),
  ...componentTokens.map((token) => ({ ...token, scope: "all themes" })),
];
