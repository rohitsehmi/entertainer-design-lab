import type { LabHref } from "@/lib/nav";

export const inspectorNotes: Record<LabHref | "/present", { title: string; body: string }> = {
  "/": {
    title: "Page",
    body: "Theme, density and direction sit on the page. Product themes do not.",
  },
  "/audit": {
    title: "Evidence",
    body: "Records from the UAE homepage. Each row has a source, a date and a limit.",
  },
  "/foundations": {
    title: "Tokens",
    body: "foundations/tokens writes the CSS. The swatches use those variables.",
  },
  "/components": {
    title: "Five components",
    body: "Five components. States, a theme, and the props as JSON.",
  },
  "/platform": {
    title: "Platforms",
    body: "The web dialog runs. iOS and Android are sketches.",
  },
  "/motion": {
    title: "Motion",
    body: "Motion fades. GSAP moves. Replay and reset are on the page.",
  },
  "/journey": {
    title: "Journey",
    body: "Discovery, merchant, offer, feedback. Sample places. Still a proposal.",
  },
  "/approach": {
    title: "About",
    body: "Drafted by Cursor’s coding agent. The model was Grok. Rohit reviews it.",
  },
  "/present": {
    title: "Presentation",
    body: "Six slides. Back and Next move them. Each slide links to its page.",
  },
};
