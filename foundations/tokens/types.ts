export type EvidenceStatus =
  | "verified"
  | "observed"
  | "inferred"
  | "proposed"
  | "unvalidated";

export type TokenOrigin = "brief" | "observed" | "derived" | "proposal";

export type TokenLayer = "primitive" | "semantic" | "component";

export type ColorMode = "light" | "dark" | "consumer" | "premium" | "partner";

export type TokenDefinition = {
  /** CSS custom property, including the leading dashes. */
  css: string;
  /** Raw CSS value or a var() reference. */
  value: string;
  layer: TokenLayer;
  group: string;
  description: string;
  origin: TokenOrigin;
  status: EvidenceStatus;
};

export type ContrastKind = "text" | "ui";

export type ContrastExpectation = {
  id: string;
  fg: string;
  bg: string;
  mode: ColorMode;
  kind: ContrastKind;
  expect: "pass" | "fail";
  note: string;
};
