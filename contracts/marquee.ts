import { figmaComponentMap } from "./figma-map";

/**
 * The machine-readable join between the Marquee Figma components and the React props.
 * figma.json is a read of the file. The test fails when that read and this map disagree.
 */
export const figmaFileKey = "PoZ9KqljanQhWxm02gBrfl";

export const marqueeAsset = {
  id: "wild-wadi-hero",
  component: "Marquee Image",
  path: "public/assets/observed/wild-wadi-hero.jpg",
  src: "/assets/observed/wild-wadi-hero.jpg",
  figmaHash: "c55694632bff4d6ffe69bfb6638b50a194815411",
  source: "https://www.theentertainerme.com/outlets/wild-wadi/detail?m=1286",
  sourceDate: "2026-12-09",
  limit: "Observed photograph from the public outlet page. Not an app screenshot. Not a licence.",
} as const;

type AxisValue = { figma: string; react: string };
type Axis = { figma: string; react: string | null; values: AxisValue[]; note?: string };
type TextProp = { figma: string; react: string | null; note?: string };

export type MarqueeBinding = {
  figma: string;
  react: string;
  file: string;
  axes: Axis[];
  text: TextProp[];
  codeOnly?: { react: string; note: string }[];
};

const codeLabel: TextProp = {
  figma: "A11y label",
  react: null,
  note: "The visible text is the accessible name. Pass a11yLabel only where the React component accepts it.",
};

export const marqueeBindings: readonly MarqueeBinding[] = [
  {
    figma: "Marquee Button",
    react: "Button",
    file: "components/ui/Button.tsx",
    axes: [
      {
        figma: "Appearance",
        react: "variant",
        values: [
          { figma: "Primary", react: "primary" },
          { figma: "Secondary", react: "secondary" },
          { figma: "Tertiary", react: "ghost" },
        ],
      },
      {
        figma: "Size",
        react: "size",
        values: [
          { figma: "M", react: "md" },
          { figma: "S", react: "sm" },
        ],
      },
      {
        figma: "Disabled",
        react: "disabled",
        values: [
          { figma: "False", react: "false" },
          { figma: "True", react: "true" },
        ],
      },
      {
        figma: "State",
        react: null,
        note: "Rest is the default. Hover is :hover and Active is :active. Focus is :focus-visible and is not a Figma variant.",
        values: [
          { figma: "Rest", react: "default" },
          { figma: "Hover", react: ":hover" },
          { figma: "Active", react: ":active" },
        ],
      },
    ],
    text: [
      { figma: "Label", react: "children" },
      { figma: "A11y label", react: "a11yLabel", note: "Sets aria-label when passed. Otherwise the visible label is the name." },
    ],
  },
  {
    figma: "Marquee Status",
    react: "Status",
    file: "components/product/parts.tsx",
    axes: [
      {
        figma: "Appearance",
        react: null,
        note: "Status has no appearance prop. The parent state paints the pill.",
        values: [
          { figma: "Neutral", react: "default" },
          { figma: "Positive", react: "redeemed" },
          { figma: "Warning", react: "expired" },
          { figma: "Critical", react: "error" },
        ],
      },
    ],
    text: [{ figma: "Label", react: "children" }, codeLabel],
  },
  {
    figma: "Marquee Chip",
    react: "FilterGroup",
    file: "components/product/FilterGroup.tsx",
    axes: [
      {
        figma: "Selected",
        react: "aria-checked or aria-pressed",
        values: [
          { figma: "False", react: "false" },
          { figma: "True", react: "true" },
        ],
      },
      {
        figma: "Disabled",
        react: "disabled",
        values: [
          { figma: "False", react: "false" },
          { figma: "True", react: "true" },
        ],
      },
      {
        figma: "State",
        react: "force",
        note: "Rest is the default. Hover and Focus are the force preview.",
        values: [
          { figma: "Rest", react: "null" },
          { figma: "Hover", react: "hover" },
          { figma: "Focus", react: "focus" },
        ],
      },
    ],
    text: [{ figma: "Label", react: "option.label" }, codeLabel],
  },
  {
    figma: "Marquee Card",
    react: "OfferCard",
    file: "components/product/OfferCard.tsx",
    axes: [
      {
        figma: "Appearance",
        react: null,
        note: "The React shell stays neutral. Positive, warning and critical are the status and feedback colours.",
        values: [
          { figma: "Neutral", react: "default" },
          { figma: "Positive", react: "success" },
          { figma: "Warning", react: "warning" },
          { figma: "Critical", react: "error" },
        ],
      },
      {
        figma: "Disabled",
        react: "state",
        values: [
          { figma: "False", react: "default" },
          { figma: "True", react: "disabled" },
        ],
      },
      {
        figma: "State",
        react: "state",
        values: [
          { figma: "Rest", react: "default" },
          { figma: "Hover", react: "hover" },
          { figma: "Focus", react: "focus" },
          { figma: "Active", react: "pressed" },
        ],
      },
    ],
    text: [codeLabel],
    codeOnly: [
      { react: "loading", note: "Skeleton. Marquee Card has no loading variant." },
      { react: "redeemed", note: "The status pill uses the success colours. The shell stays neutral." },
      { react: "membership-required", note: "A status label. The shell stays neutral." },
    ],
  },
  {
    figma: "Marquee Heading",
    react: "Heading",
    file: "components/product/parts.tsx",
    axes: [
      {
        figma: "Appearance",
        react: "size",
        note: "Headline XL and Headline M are foundation styles. The React heading exposes the card title and the price.",
        values: [
          { figma: "Headline XL", react: "not in code" },
          { figma: "Headline L", react: "price" },
          { figma: "Headline M", react: "not in code" },
          { figma: "Headline S", react: "title" },
        ],
      },
      {
        figma: "Color",
        react: null,
        note: "Headings use the primary ink, which is On surface.",
        values: [{ figma: "On surface", react: "primary" }],
      },
    ],
    text: [
      { figma: "Text", react: "children" },
      codeLabel,
    ],
  },
  {
    figma: "Marquee Text",
    react: "Text",
    file: "components/product/parts.tsx",
    axes: [
      {
        figma: "Color",
        react: "tone",
        note: "tone primary uses the same ink as Heading Color On surface. Figma Text only publishes On surface variant.",
        values: [{ figma: "On surface variant", react: "secondary" }],
      },
      {
        figma: "Size",
        react: "size",
        values: [
          { figma: "400", react: "body" },
          { figma: "300", react: "small" },
          { figma: "200", react: "caption" },
        ],
      },
      {
        figma: "Weight",
        react: null,
        note: "Body and small are Regular. Caption is Medium. There is no weight prop.",
        values: [
          { figma: "Regular", react: "body and small" },
          { figma: "Medium", react: "caption" },
        ],
      },
    ],
    text: [
      { figma: "text node", react: "children", note: "The words are the text layer. Marquee Text has no Text component property." },
      codeLabel,
    ],
    codeOnly: [{ react: "tone primary", note: "Primary copy uses --color-text-primary. Figma Text has no On surface colour." }],
  },
  {
    figma: "Marquee Image",
    react: "Media",
    file: "components/product/parts.tsx",
    axes: [
      {
        figma: "Ratio",
        react: "aspect-ratio",
        note: "The card uses 16:9. The other ratios are Figma variants.",
        values: [
          { figma: "16:9", react: "16 / 9" },
          { figma: "4:3", react: "not in code" },
          { figma: "3:2", react: "not in code" },
          { figma: "1:1", react: "not in code" },
        ],
      },
      {
        figma: "Radius",
        react: null,
        note: "The image has no radius prop. The card clips it with --radius-16.",
        values: [
          { figma: "None", react: "card radius" },
          { figma: "XL", react: "not in code" },
          { figma: "Max", react: "not in code" },
        ],
      },
    ],
    text: [
      { figma: "A11y label", react: "a11yLabel", note: "When passed, it is the image alt. The picture has no visible caption." },
    ],
    codeOnly: [{ react: "label", note: "The card still passes a name for the photograph. It is not drawn on the picture." }],
  },
  {
    figma: "Marquee Filter",
    react: "FilterGroup",
    file: "components/product/FilterGroup.tsx",
    axes: [],
    text: [
      { figma: "Label", react: "label" },
      codeLabel,
    ],
  },
  {
    figma: "Marquee Dialog",
    react: "DecisionDialog",
    file: "components/product/DecisionDialog.tsx",
    axes: [
      {
        figma: "Presentation",
        react: "presentation",
        values: [
          { figma: "Dialog", react: "dialog" },
          { figma: "Sheet", react: "sheet" },
        ],
      },
      {
        figma: "Status",
        react: "status",
        values: [
          { figma: "Idle", react: "idle" },
          { figma: "Loading", react: "loading" },
          { figma: "Error", react: "error" },
        ],
      },
    ],
    text: [
      { figma: "Title", react: "title" },
      { figma: "Body", react: "body" },
      { figma: "Error", react: "error" },
      { ...codeLabel, note: "The dialog is named by aria-labelledby on the title." },
    ],
    codeOnly: [
      { react: "variant brand | ios | android", note: "A code preview of the platform chrome. Figma Dialog has no matching axis." },
    ],
  },
];

export const unboundSpecimenSizes = [
  { name: "card width", value: "360", note: "Specimen width. No token." },
  { name: "image width", value: "360", note: "Specimen width. The height follows the ratio." },
  { name: "image height 16:9", value: "203", note: "360 by 16:9, rounded. No ratio token." },
  { name: "image height 3:2", value: "240", note: "360 by 3:2." },
  { name: "image height 4:3", value: "270", note: "360 by 4:3." },
  { name: "image height 1:1", value: "360", note: "360 by 1:1." },
  { name: "dialog width", value: "420", note: "Frame width. Inner rows fill it. No token." },
  { name: "swatch width", value: "168", note: "Specimen width. No token." },
] as const;

export function buildMarqueeDocument() {
  return {
    $description:
      "Machine-readable map between the Marquee Figma components and the React props. It is not The ENTERTAINER’s design system. figma.json is a read of the Figma file. The test fails when that read and the map disagree. component-spec.json is the variant spec, and a bare number fails the test unless it is listed here.",
    fileKey: figmaFileKey,
    codeConnect: {
      status: "blocked",
      reason: "The file is published. This connection is on a Professional plan, which cannot store Code Connect mappings.",
    },
    asset: marqueeAsset,
    unbound: unboundSpecimenSizes,
    components: figmaComponentMap.map((item) => ({
      name: item.name,
      slot: item.slot,
      variants: item.variants,
    })),
    bindings: marqueeBindings,
  };
}
