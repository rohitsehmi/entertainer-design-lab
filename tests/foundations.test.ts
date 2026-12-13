import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { membershipStates, offerCardStates, redemptionStates } from "../components/product/types";
import { buildComponentSpecDocument, specProblems } from "../contracts/component-spec";
import { marqueeAsset, marqueeBindings, figmaFileKey, buildMarqueeDocument } from "../contracts/marquee";
import { marqueeNamesIn, figmaComponentMap } from "../contracts/figma-map";
import { buildComponentContract } from "../contracts/document";
import { contrastRatio, contrastThreshold } from "../lib/accessibility/contrast";
import { contrastExpectations } from "../lib/accessibility/pairs";
import { renderTokensCss } from "../foundations/tokens/css";
import { buildPlatformDocument, platformName, renderAndroidColors, renderIosTokens } from "../foundations/tokens/platform";
import { buildDtcgDocument } from "../foundations/tokens/dtcg";
import { resolveToken } from "../foundations/tokens/resolve";

test("required contrast pairs meet the recorded expectation", () => {
  for (const pair of contrastExpectations) {
    const foreground = resolveToken(pair.mode, pair.fg);
    const background = resolveToken(pair.mode, pair.bg);
    assert.match(foreground, /^#[0-9A-Fa-f]{6}$/, `${pair.id} foreground did not resolve to hex`);
    assert.match(background, /^#[0-9A-Fa-f]{6}$/, `${pair.id} background did not resolve to hex`);
    const ratio = contrastRatio(foreground, background);
    const threshold = contrastThreshold(pair.kind);
    if (pair.expect === "pass") {
      assert.ok(ratio >= threshold, `${pair.id} ${pair.note} ${ratio.toFixed(2)} < ${threshold}`);
    } else {
      assert.ok(ratio < threshold, `${pair.id} was expected to fail and measured ${ratio.toFixed(2)}`);
    }
  }
});

test("generated CSS is what the repository file contains", () => {
  const committed = readFileSync(new URL("../foundations/tokens/generated/tokens.css", import.meta.url), "utf8");
  assert.equal(committed, renderTokensCss());
});

test("DTCG export uses typed values and keeps the accent out of small light text", () => {
  const document = buildDtcgDocument();
  assert.equal(document.color.primitive.canvas.$value, "#FFFFFF");
  assert.equal(document.color.primitive.accent.$value, "#FFA400");
  assert.equal(document.color.semantic.light["color-text-link"].$value, "{color.primitive.ink}");
  assert.match(document.$description, /not production/i);
});

test("the component contract file matches the source and names real tokens", () => {
  const document = buildComponentContract();
  const committed = readFileSync(new URL("../contracts/generated/components.json", import.meta.url), "utf8");
  assert.equal(committed, `${JSON.stringify(document, null, 2)}\n`);
  assert.match(document.$description, /not a Figma file/i);
  assert.match(document.$description, /not The ENTERTAINER/i);
  const css = renderTokensCss();
  const offer = document.components.find((item) => item.id === "offer-card");
  const membership = document.components.find((item) => item.id === "membership-card");
  const redemption = document.components.find((item) => item.id === "redemption-feedback");
  assert.ok(offer && membership && redemption);
  assert.deepEqual(offer.states, [...offerCardStates]);
  assert.deepEqual(membership.states, [...membershipStates]);
  assert.deepEqual(redemption.states, [...redemptionStates]);
  assert.ok(offer.states.includes("pressed"));
  for (const component of document.components) {
    assert.ok(component.parts.length > 0, `${component.id} has no parts`);
    for (const token of component.tokens) {
      assert.match(css, new RegExp(`${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:`), `${component.id} names ${token}, which is not a token`);
    }
    for (const part of component.anatomy) {
      for (const name of marqueeNamesIn(part.component)) {
        assert.ok(
          figmaComponentMap.some((item) => item.name === name),
          `${component.id} anatomy names ${name}, which is not in the Figma map`,
        );
      }
    }
  }
  const card = figmaComponentMap.find((item) => item.name === "Marquee Card");
  assert.equal(card?.slot, "Children");
});

test("platform names match the generated files and the Figma syntax", () => {
  const document = buildPlatformDocument();
  const directory = new URL("../foundations/tokens/generated/", import.meta.url);
  assert.equal(readFileSync(new URL("tokens.platform.json", directory), "utf8"), `${JSON.stringify(document, null, 2)}\n`);
  assert.equal(readFileSync(new URL("tokens.ios.swift", directory), "utf8"), renderIosTokens());
  assert.equal(readFileSync(new URL("tokens.android.xml", directory), "utf8"), renderAndroidColors("light"));
  assert.equal(readFileSync(new URL("tokens.android-night.xml", directory), "utf8"), renderAndroidColors("dark"));
  assert.match(document.$description, /Uncompiled/);
  assert.match(document.$description, /not The ENTERTAINER/);
  const canvas = document.color.light.find((item) => item.css === "--color-bg-canvas");
  assert.deepEqual(platformName("--color-bg-canvas"), { android: "colorBgCanvas", ios: "Marquee.color.bg.canvas" });
  assert.equal(canvas?.android, "colorBgCanvas");
  assert.equal(canvas?.value, "#FFFFFF");
  const dark = document.color.dark.find((item) => item.css === "--color-bg-canvas");
  assert.equal(dark?.value, "#161616");
  assert.match(renderIosTokens(), /static let colorBgCanvas = "#FFFFFF"/);
  assert.match(renderAndroidColors("light"), /<color name="colorBgCanvas">#FFFFFF<\/color>/);
  assert.equal(platformName("--color-elevation-1").android, "colorElevation1");
  assert.equal(platformName("--color-elevation-1").ios, "Marquee.color.elevation.1");
  const css = renderTokensCss();
  assert.match(css, /--color-elevation-1: rgb\(40 40 40 \/ 0\.06\);/);
  assert.match(css, /--color-elevation-1: rgb\(0 0 0 \/ 0\.4\);/);
  assert.match(css, /--elevation-1: 0 1px 2px var\(--color-elevation-1\);/);
});

test("the Figma read matches the Marquee map", () => {
  const document = buildMarqueeDocument();
  const committed = readFileSync(new URL("../contracts/generated/marquee.json", import.meta.url), "utf8");
  assert.equal(committed, `${JSON.stringify(document, null, 2)}\n`);
  const snapshot = JSON.parse(readFileSync(new URL("../contracts/generated/figma.json", import.meta.url), "utf8")) as {
    fileKey: string;
    components: { name: string; imageHash: string | null; properties: { name: string; type: string; values?: string[] }[] }[];
    variables: { name: string; web: string; android: string; ios: string }[];
  };
  assert.equal(snapshot.fileKey, figmaFileKey);
  assert.equal(document.codeConnect.status, "blocked");
  const css = renderTokensCss();
  for (const item of figmaComponentMap) {
    const live = snapshot.components.find((component) => component.name === item.name);
    assert.ok(live, `${item.name} is missing from the Figma read`);
    const a11y = live.properties.find((property) => property.name === "A11y label");
    assert.equal(a11y?.type, "TEXT", `${item.name} has no A11y label`);
    if (item.slot) {
      const slot = live.properties.find((property) => property.name === item.slot);
      assert.equal(slot?.type, "SLOT", `${item.name} slot ${item.slot}`);
    }
    for (const [axis, values] of Object.entries(item.variants) as [string, readonly string[]][]) {
      const property: { name: string; type: string; values?: string[] } | undefined = live.properties.find((entry) => entry.name === axis);
      assert.equal(property?.type, "VARIANT", `${item.name} ${axis}`);
      assert.deepEqual([...(property?.values ?? [])].sort(), [...values].sort(), `${item.name} ${axis}`);
    }
    for (const property of live.properties) {
      if (property.type !== "VARIANT") continue;
      assert.ok(axisNames(item.variants).includes(property.name), `${item.name} has an unmapped axis ${property.name}`);
    }
    const binding = marqueeBindings.find((entry) => entry.figma === item.name);
    assert.ok(binding, `${item.name} has no React binding`);
    for (const [axis, values] of Object.entries(item.variants) as [string, readonly string[]][]) {
      const mapped: { figma: string; react: string | null; values: { figma: string; react: string }[]; note?: string } | undefined = binding.axes.find(
        (entry) => entry.figma === axis,
      );
      assert.ok(mapped, `${item.name} ${axis} is not in the binding`);
      assert.deepEqual(mapped.values.map((value) => value.figma).sort(), [...values].sort());
      if (mapped.react === null) assert.ok(mapped.note, `${item.name} ${axis} needs a note`);
    }
    for (const extra of binding.codeOnly ?? []) assert.ok(extra.note, `${item.name} ${extra.react}`);
  }
  assert.equal(snapshot.components.find((component) => component.name === "Marquee Image")?.imageHash, marqueeAsset.figmaHash);
  for (const variable of snapshot.variables) {
    const match = /^var\((--[a-z0-9-]+)\)$/.exec(variable.web);
    assert.ok(match, `${variable.name} has no CSS variable`);
    const cssName = match[1];
    assert.match(css, new RegExp(`${cssName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:`), cssName);
    const names = platformName(cssName);
    assert.equal(variable.android, names.android, variable.name);
    assert.equal(variable.ios, names.ios, variable.name);
  }
  assert.ok(snapshot.variables.some((variable) => variable.name === "color/elevation/1"));
  const button = readFileSync(new URL("../components/ui/Button.tsx", import.meta.url), "utf8");
  const parts = readFileSync(new URL("../components/product/parts.tsx", import.meta.url), "utf8");
  assert.match(button, /a11yLabel/);
  assert.match(parts, /a11yLabel/);
  assert.match(parts, /marqueeAsset/);
});

test("the variant spec names only tokens, styles, or listed numbers", () => {
  const document = buildComponentSpecDocument();
  const committed = readFileSync(new URL("../contracts/generated/component-spec.json", import.meta.url), "utf8");
  assert.equal(committed, `${JSON.stringify(document, null, 2)}\n`);
  const snapshot = JSON.parse(readFileSync(new URL("../contracts/generated/figma.json", import.meta.url), "utf8")) as {
    variables: { name: string; web: string }[];
  };
  const problems = specProblems(renderTokensCss(), snapshot.variables);
  assert.deepEqual(problems, []);
});

function axisNames(variants: object): string[] {
  return Object.keys(variants);
}
