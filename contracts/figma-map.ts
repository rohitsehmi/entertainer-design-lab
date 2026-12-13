/**
 * What the Figma file must contain for the lab contract to stay one-to-one.
 * The live file is checked against this list. The unit test checks that the
 * list still names the parts in the component contract.
 */
export const figmaComponentMap = [
  {
    name: "Marquee Card",
    slot: "Children",
    variants: {
      Appearance: ["Neutral", "Positive", "Warning", "Critical"],
      Disabled: ["False", "True"],
      State: ["Rest", "Hover", "Focus", "Active"],
    },
  },
  {
    name: "Marquee Button",
    slot: null,
    variants: {
      Appearance: ["Primary", "Secondary", "Tertiary"],
      Size: ["M", "S"],
      Disabled: ["False", "True"],
      State: ["Rest", "Hover", "Active"],
    },
  },
  {
    name: "Marquee Status",
    slot: null,
    variants: {
      Appearance: ["Neutral", "Positive", "Warning", "Critical"],
    },
  },
  {
    name: "Marquee Chip",
    slot: null,
    variants: {
      Selected: ["False", "True"],
      Disabled: ["False", "True"],
      State: ["Rest", "Hover", "Focus"],
    },
  },
  {
    name: "Marquee Text",
    slot: null,
    variants: {
      Color: ["On surface variant"],
      Size: ["400", "300", "200"],
      Weight: ["Regular", "Medium"],
    },
  },
  {
    name: "Marquee Heading",
    slot: null,
    variants: {
      Appearance: ["Headline XL", "Headline L", "Headline M", "Headline S"],
      Color: ["On surface"],
    },
  },
  {
    name: "Marquee Image",
    slot: null,
    variants: {
      Ratio: ["16:9", "4:3", "3:2", "1:1"],
      Radius: ["None", "XL", "Max"],
    },
  },
  {
    name: "Marquee Filter",
    slot: "Chips",
    variants: {},
  },
  {
    name: "Marquee Dialog",
    slot: null,
    variants: {
      Presentation: ["Dialog", "Sheet"],
      Status: ["Idle", "Loading", "Error"],
    },
  },
] as const;

export function marqueeNamesIn(component: string): string[] {
  return component.match(/Marquee [A-Z][A-Za-z]*/g) ?? [];
}
