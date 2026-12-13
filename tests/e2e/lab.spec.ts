import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
}

test("proposed journey can be walked", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("radio", { name: "Activities" }).click();
  await expect(page.getByRole("link", { name: /Low Tide/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /North Room/ })).toHaveCount(0);
  await page.getByRole("radio", { name: "All offers" }).click();
  await page.getByRole("link", { name: /North Room/ }).click();
  await expect(page.getByRole("heading", { name: "North Room" })).toBeVisible();
  await page.getByRole("link", { name: /Two main courses/ }).click();
  await page.getByRole("button", { name: "Redeem", exact: true }).click();
  await expect(page.locator(".redemption")).toContainText("No transaction was sent");
});

test("an empty sample clears the list", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("radio", { name: "Empty sample" }).click();
  await expect(page.locator(".journey-empty")).toContainText("Nothing in this sample");
  await expect(page.getByRole("link", { name: /North Room/ })).toHaveCount(0);
  await page.getByRole("radio", { name: "All offers" }).click();
  await expect(page.getByRole("link", { name: /North Room/ })).toBeVisible();
});

test("feedback can show a failed attempt", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("link", { name: /North Room/ }).click();
  await page.getByRole("link", { name: /Two main courses/ }).click();
  await page.getByRole("button", { name: "Redeem", exact: true }).click();
  await expect(page.locator(".redemption")).toContainText("No transaction was sent");
  await page.getByRole("button", { name: "Failed attempt" }).click();
  await expect(page.locator(".redemption")).toContainText("No transaction was sent");
  await expect(page.locator(".redemption")).toHaveAttribute("data-state", "error");
  await page.getByRole("button", { name: "Offline" }).click();
  await expect(page.locator(".redemption")).toHaveAttribute("data-state", "offline");
  await expect(page.locator(".redemption")).toContainText("simulated offline");
});

test("the inspector reads the live canvas token", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  const canvas = page.locator("[data-token='canvas']");
  await expect(canvas).toContainText("--color-bg-canvas");
  await expect(canvas).toHaveAttribute("data-resolved", /rgb\(247,\s*248,\s*246\)/);
});

test("the top bar stays usable while the inspector overlays", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await open(page, "/");
  await page.getByRole("button", { name: "Inspector", exact: true }).click();
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Use light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the spec names the parts and the native controls", async ({ page }) => {
  await open(page, "/components");
  const spec = page.getByRole("region", { name: "Spec" });
  await expect(spec.getByText("Marquee Image", { exact: false })).toBeVisible();
  await expect(spec).toContainText("Custom. This part does not use a UIKit or SwiftUI component.");
  await expect(spec).toContainText("Custom. This part does not use a Material or Compose component.");
  await page.getByRole("button", { name: "Dialog and bottom sheet" }).click();
  await expect(spec).toContainText("confirmationDialog");
  await expect(spec).toContainText("UIAlertController");
  await expect(spec).toContainText("AlertDialog");
  await expect(spec).toContainText("TextButton");
  await page.getByRole("button", { name: "Filter chip and group" }).click();
  await expect(spec).toContainText("Marquee Chip");
  await expect(spec).toContainText("Custom. This part does not use a UIKit or SwiftUI component.");
});

test("the offer contract is on the page", async ({ page }) => {
  await open(page, "/components");
  await expect(page.getByRole("region", { name: "Contract" })).toContainText("When the card can open");
  await page.getByRole("button", { name: "Filter chip and group" }).click();
  await expect(page.getByRole("region", { name: "Contract" })).toContainText("Arrow keys move the selection");
});

test("the component contract can be read as a file", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/components");
  const contract = page.getByRole("region", { name: "Contract" });
  await expect(contract.getByText("Media", { exact: true })).toBeVisible();
  await expect(contract.getByText("--color-bg-surface", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Pressed", exact: true }).click();
  await expect(page.locator(".offer-card")).toHaveAttribute("data-state", "pressed");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.getByRole("button", { name: "Copy this contract" }).click();
  await expect(page.locator(".lab-status")).toHaveText("Copied contract");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('"id": "offer-card"');
  expect(copied).toContain('"pressed"');
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download the contract file" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("entertainer-lab-components.json");
  const path = await download.path();
  expect(path).toBeTruthy();
  const raw = readFileSync(path ?? "", "utf8");
  expect(raw).toContain("not a Figma file");
  expect(raw).toContain("filter-chip");
});

test("a long offer name stays inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/components");
  await page.getByRole("button", { name: "Long name" }).click();
  await expect(page.getByRole("heading", { name: /second line that has to wrap/ })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("compact density tightens space and keeps the touch target", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  await page.getByRole("button", { name: "Compact, use compact density" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-density", "compact");
  await expect(page.locator(".lab-status")).toHaveText("Compact density");
  const compact = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const wordmark = document.querySelector(".wordmark");
    return {
      space: styles.getPropertyValue("--space-24").trim(),
      target: wordmark ? getComputedStyle(wordmark).minHeight : "",
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
  expect(compact.space).toBe("16px");
  expect(compact.target).toBe("44px");
  expect(compact.overflow).toBeLessThanOrEqual(1);
  await page.getByRole("button", { name: "Comfortable, use comfortable density" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-density", "comfortable");
});

test("the offer card can show pressed", async ({ page }) => {
  await open(page, "/components");
  await page.getByRole("button", { name: "Pressed", exact: true }).click();
  const card = page.locator(".offer-card");
  await expect(card).toHaveAttribute("data-state", "pressed");
  await expect(card).toHaveCSS("background-color", "rgb(247, 248, 246)");
  await expect(card).toHaveCSS("box-shadow", "none");
});

test("the approach page links the path", async ({ page }) => {
  await open(page, "/approach");
  await expect(page.getByRole("link", { name: "Open the audit" })).toHaveAttribute("href", "/audit");
  await expect(page.getByRole("link", { name: "Open the foundations" })).toHaveAttribute("href", "/foundations");
  await expect(page.getByRole("link", { name: "Open the components" })).toHaveAttribute("href", "/components");
  await expect(page.getByRole("link", { name: "Open the journey" })).toHaveAttribute("href", "/journey");
});

test("theme switch sets the document attribute", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Use light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("offer card can show redeemed", async ({ page }) => {
  await open(page, "/components");
  await page.getByRole("button", { name: "Redeemed" }).click();
  await expect(page.locator(".offer-card")).toHaveAttribute("data-state", "redeemed");
  await expect(page.locator(".offer-status")).toHaveText("Redeemed");
});

test("tab lands on a visible focus ring", async ({ page }) => {
  await open(page, "/journey");
  await page.keyboard.press("Tab");
  const ring = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return { width: "0px", style: "none" };
    const style = getComputedStyle(el);
    return { width: style.outlineWidth, style: style.outlineStyle };
  });
  expect(ring.style).not.toBe("none");
  expect(ring.width).not.toBe("0px");
});

test("a loading decision can be dismissed", async ({ page }) => {
  await open(page, "/platform");
  await page.getByRole("button", { name: "Branded custom" }).click();
  await page.getByRole("button", { name: "Loading" }).click();
  await page.getByRole("button", { name: "Show the decision" }).click();
  const dialog = page.locator("dialog");
  await expect(dialog).toHaveJSProperty("open", true);
  await expect(page.getByRole("button", { name: "Redeeming" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Not now" })).toBeEnabled();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveJSProperty("open", false);
  await expect(page.getByRole("button", { name: "Show the decision" })).toBeFocused();
});

test("closing a decision returns focus", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("link", { name: /North Room/ }).click();
  const offer = page.getByRole("link", { name: /Two main courses/ });
  await offer.click();
  await page.getByRole("button", { name: "Not now" }).click();
  await expect(offer).toBeFocused();
});

test("arrow keys move a single filter", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("radio", { name: "All offers" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Dining" })).toBeChecked();
  await expect(page.getByRole("link", { name: /North Room/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Low Tide/ })).toHaveCount(0);
});

test("a long Arabic offer name stays inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/components");
  await page.getByRole("button", { name: "عربي, Switch to Arabic layout" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("#component-stage")).toHaveAttribute("dir", "rtl");
  await page.getByRole("button", { name: "Long name" }).click();
  await expect(page.getByRole("heading", { name: "طبقان رئيسيان مع سطر ثانٍ يجب أن يلتف داخل البطاقة" })).toBeVisible();
  await expect(page.locator(".offer-distance")).toHaveAttribute("dir", "ltr");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("the timer does not turn the presentation", async ({ page }) => {
  await open(page, "/present");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Audit" })).toBeVisible();
  await page.waitForTimeout(1200);
  await expect(page.getByRole("heading", { name: "Audit" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Open the audit" })).toHaveCount(0);
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Foundations" })).toBeVisible();
});

test("skip to content moves focus to the page", async ({ page }) => {
  await open(page, "/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  const box = await skip.boundingBox();
  expect(box?.y ?? -1).toBeGreaterThanOrEqual(0);
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("the sample count follows the filter", async ({ page }) => {
  await open(page, "/journey");
  await expect(page.getByText("4 places in this sample")).toBeVisible();
  await page.getByRole("radio", { name: "Dining" }).click();
  await expect(page.getByText("1 place in this sample")).toBeVisible();
  await page.getByRole("radio", { name: "Empty sample" }).click();
  await expect(page.getByText("0 places in this sample")).toBeVisible();
});

test("reduced motion finishes the redemption without a wait", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/journey");
  await page.getByRole("link", { name: /North Room/ }).click();
  await page.getByRole("link", { name: /Two main courses/ }).click();
  const started = Date.now();
  await page.getByRole("button", { name: "Redeem", exact: true }).click();
  await expect(page.locator(".redemption")).toContainText("No transaction was sent");
  expect(Date.now() - started).toBeLessThan(1000);
});

test("a journey step takes focus", async ({ page }) => {
  await open(page, "/journey");
  await page.getByRole("link", { name: /North Room/ }).click();
  const merchant = page.locator(".journey-rail li", { hasText: "Merchant" });
  await expect(merchant).toBeFocused();
  await expect(merchant).toHaveCSS("outline-style", "solid");
  await page.getByRole("button", { name: "Back to discovery" }).click();
  await expect(page.locator(".journey-rail li", { hasText: "Discovery" })).toBeFocused();
  await page.getByRole("link", { name: /North Room/ }).click();
  await page.getByRole("link", { name: /Two main courses/ }).click();
  await page.getByRole("button", { name: "Redeem", exact: true }).click();
  await expect(page.locator(".journey-rail li", { hasText: "Feedback" })).toBeFocused();
});

test("escape closes the section menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const foundations = page.locator(".nav-link", { hasText: "Foundations" });
  await page.getByRole("button", { name: "Show sections" }).click();
  await expect(foundations).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Show sections" })).toBeFocused();
  await expect(foundations).toBeHidden();
});

test("presentation keys move the story", async ({ page }) => {
  await open(page, "/present");
  await expect(page.locator(".present[data-keys='on']")).toBeVisible();
  await expect(page.getByRole("button", { name: "The product" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { name: "Audit" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("heading", { name: "Foundations" })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("heading", { name: "Audit" })).toBeVisible();
});

test("copying a token is visible", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await open(page, "/foundations");
  const swatch = page.locator(".swatch").first();
  const name = (await swatch.locator(".mono").first().textContent())?.trim() ?? "";
  await swatch.click();
  await expect(page.locator(".lab-status")).toContainText(`Copied ${name}`);
});

test("the token index count follows the search", async ({ page }) => {
  await open(page, "/foundations");
  await expect(page.getByLabel("Search tokens")).toBeVisible();
  await page.getByLabel("Search tokens").fill("zzzz-not-a-token");
  await expect(page.getByText("0 tokens in this index")).toBeVisible();
  await expect(page.getByText("Nothing matches this search.")).toBeVisible();
});

test("the outcome controls meet the touch target", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/journey");
  await page.getByRole("link", { name: /North Room/ }).click();
  await page.getByRole("link", { name: /Two main courses/ }).click();
  await page.getByRole("button", { name: "Redeem", exact: true }).click();
  const failed = page.getByRole("button", { name: "Failed attempt" });
  await expect(failed).toBeVisible();
  const box = await failed.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("reduced motion is acknowledged", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/motion");
  await expect(page.getByText("The browser is asking for reduced motion.")).toBeVisible();
});

for (const path of ["/", "/audit", "/foundations", "/components", "/platform", "/motion", "/journey", "/approach", "/present"]) {
  test(`axe finds no serious issues on ${path}`, async ({ page }) => {
    await open(page, path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((item) => item.impact === "serious" || item.impact === "critical");
    expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
  });
}
