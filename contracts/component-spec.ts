import { figmaComponentMap } from "./figma-map";

/**
 * Saved read of every Marquee variant, taken from the Figma file on 10 December 2026.
 * A field is a variable ($color/...), a text style, an effect style, hug or fill, an instance, or a listed number.
 * Colour variables are semantic roles. Light, Dark, Consumer, Premium and Partner each resolve them.
 */

export type SpecGroup = { variants: string[]; fields: string[] };
export type SpecComponent = {
  name: string;
  configurations: { name: string; type: string; values?: string[] }[];
  groups: SpecGroup[];
};

export const specExceptions = [
  { component: "Marquee Card", value: "360", reason: "Card specimen width. No token." },
  { component: "Marquee Image", value: "360", reason: "Specimen width, and the 1:1 height at that width." },
  { component: "Marquee Image", value: "203", reason: "16:9 of 360, rounded. No ratio token." },
  { component: "Marquee Image", value: "240", reason: "3:2 of 360." },
  { component: "Marquee Image", value: "270", reason: "4:3 of 360." },
  { component: "Marquee Dialog", value: "420", reason: "Frame width. Inner rows fill it. No token." },
] as const;

const textStyles = new Set([
  "Label/Button",
  "Label/Button S",
  "Body/Body",
  "Body/Small",
  "Caption/Caption",
  "Heading/H1",
  "Heading/H2",
  "Heading/H3",
  "Heading/H4",
]);

const effectStyles = new Set(["Elevation/1", "Elevation/2", "Elevation/3"]);

const fieldKeys = new Set([
  "width",
  "height",
  "minHeight",
  "itemSpacing",
  "padding",
  "padTop",
  "padRight",
  "padBottom",
  "padLeft",
  "radius",
  "radiusTop",
  "radiusBottom",
  "fill",
  "stroke",
  "strokeWeight",
  "textStyle",
  "effect",
  "instance",
  "specimen",
]);

export const componentSpecs: SpecComponent[] = [
  {
    name: "Marquee Button",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Appearance", type: "VARIANT", values: ["Primary", "Secondary", "Tertiary"] },
      { name: "Disabled", type: "VARIANT", values: ["False", "True"] },
      { name: "Label", type: "TEXT" },
      { name: "Size", type: "VARIANT", values: ["M", "S"] },
      { name: "State", type: "VARIANT", values: ["Rest", "Hover", "Active"] },
    ],
    groups: [
      { variants: ["Appearance=Primary, Size=M, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 fill:$color/action/primary"] },
      { variants: ["Appearance=Primary, Size=M, Disabled=False, State=Hover"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 fill:$color/action/primary-hover"] },
      { variants: ["Appearance=Primary, Size=M, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 fill:$color/action/primary-pressed"] },
      { variants: ["Appearance=Primary, Size=M, Disabled=True, State=Rest", "Appearance=Secondary, Size=M, Disabled=True, State=Rest", "Appearance=Tertiary, Size=M, Disabled=True, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/disabled textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/disabled/border strokeWeight:$border/width/1 fill:$color/disabled/bg"] },
      { variants: ["Appearance=Primary, Size=S, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 fill:$color/action/primary"] },
      { variants: ["Appearance=Primary, Size=S, Disabled=False, State=Hover"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 fill:$color/action/primary-hover"] },
      { variants: ["Appearance=Primary, Size=S, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 fill:$color/action/primary-pressed"] },
      { variants: ["Appearance=Primary, Size=S, Disabled=True, State=Rest", "Appearance=Secondary, Size=S, Disabled=True, State=Rest", "Appearance=Tertiary, Size=S, Disabled=True, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/disabled textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 stroke:$color/disabled/border strokeWeight:$border/width/1 fill:$color/disabled/bg"] },
      { variants: ["Appearance=Secondary, Size=M, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1"] },
      { variants: ["Appearance=Secondary, Size=M, Disabled=False, State=Hover", "Appearance=Secondary, Size=M, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/raised"] },
      { variants: ["Appearance=Secondary, Size=S, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1"] },
      { variants: ["Appearance=Secondary, Size=S, Disabled=False, State=Hover", "Appearance=Secondary, Size=S, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/raised"] },
      { variants: ["Appearance=Tertiary, Size=M, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8"] },
      { variants: ["Appearance=Tertiary, Size=M, Disabled=False, State=Hover", "Appearance=Tertiary, Size=M, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 fill:$color/bg/raised"] },
      { variants: ["Appearance=Tertiary, Size=S, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8"] },
      { variants: ["Appearance=Tertiary, Size=S, Disabled=False, State=Hover", "Appearance=Tertiary, Size=S, Disabled=False, State=Active"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button S", "root width:hug height:$size/control-sm padTop:$space/0 padRight:$space/12 padBottom:$space/0 padLeft:$space/12 radius:$radius/8 fill:$color/bg/raised"] },
    ],
  },
  {
    name: "Marquee Status",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Appearance", type: "VARIANT", values: ["Neutral", "Positive", "Warning", "Critical"] },
      { name: "Label", type: "TEXT" },
    ],
    groups: [
      { variants: ["Appearance=Neutral"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Body/Small", "root width:hug height:hug padTop:$space/8 padRight:$space/12 padBottom:$space/8 padLeft:$space/12 radius:$radius/8 fill:$color/bg/raised"] },
      { variants: ["Appearance=Positive"], fields: ["Label width:hug height:hug fill:$color/status/success textStyle:Body/Small", "root width:hug height:hug padTop:$space/8 padRight:$space/12 padBottom:$space/8 padLeft:$space/12 radius:$radius/8 fill:$color/status/success-surface"] },
      { variants: ["Appearance=Warning"], fields: ["Label width:hug height:hug fill:$color/status/warning textStyle:Body/Small", "root width:hug height:hug padTop:$space/8 padRight:$space/12 padBottom:$space/8 padLeft:$space/12 radius:$radius/8 fill:$color/status/warning-surface"] },
      { variants: ["Appearance=Critical"], fields: ["Label width:hug height:hug fill:$color/status/error textStyle:Body/Small", "root width:hug height:hug padTop:$space/8 padRight:$space/12 padBottom:$space/8 padLeft:$space/12 radius:$radius/8 fill:$color/status/error-surface"] },
    ],
  },
  {
    name: "Marquee Chip",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Disabled", type: "VARIANT", values: ["False", "True"] },
      { name: "Label", type: "TEXT" },
      { name: "Selected", type: "VARIANT", values: ["False", "True"] },
      { name: "State", type: "VARIANT", values: ["Rest", "Hover", "Focus"] },
    ],
    groups: [
      { variants: ["Selected=False, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/surface"] },
      { variants: ["Selected=False, Disabled=False, State=Hover"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/raised"] },
      { variants: ["Selected=False, Disabled=False, State=Focus"], fields: ["Label width:hug height:hug fill:$color/text/primary textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/focus/ring strokeWeight:$border/width/2 fill:$color/bg/surface"] },
      { variants: ["Selected=True, Disabled=False, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/on-action textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 fill:$color/action/primary"] },
      { variants: ["Selected=False, Disabled=True, State=Rest"], fields: ["Label width:hug height:hug fill:$color/text/disabled textStyle:Label/Button", "root width:hug height:$size/target padTop:$space/0 padRight:$space/16 padBottom:$space/0 padLeft:$space/16 radius:$radius/8 stroke:$color/disabled/border strokeWeight:$border/width/1 fill:$color/disabled/bg"] },
    ],
  },
  {
    name: "Marquee Card",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Appearance", type: "VARIANT", values: ["Neutral", "Positive", "Warning", "Critical"] },
      { name: "Children", type: "SLOT" },
      { name: "Disabled", type: "VARIANT", values: ["False", "True"] },
      { name: "State", type: "VARIANT", values: ["Rest", "Hover", "Focus", "Active"] },
    ],
    groups: [
      { variants: ["Appearance=Neutral, Disabled=False, State=Rest"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/bg/surface effect:Elevation/1"] },
      { variants: ["Appearance=Neutral, Disabled=False, State=Hover"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/bg/raised effect:Elevation/2"] },
      { variants: ["Appearance=Neutral, Disabled=False, State=Focus"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/2 fill:$color/bg/surface effect:Elevation/1"] },
      { variants: ["Appearance=Neutral, Disabled=False, State=Active", "Appearance=Positive, Disabled=False, State=Active", "Appearance=Warning, Disabled=False, State=Active", "Appearance=Critical, Disabled=False, State=Active"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/bg/canvas"] },
      { variants: ["Appearance=Neutral, Disabled=True, State=Rest", "Appearance=Positive, Disabled=True, State=Rest", "Appearance=Warning, Disabled=True, State=Rest", "Appearance=Critical, Disabled=True, State=Rest"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/disabled/border strokeWeight:$border/width/1 fill:$color/disabled/bg"] },
      { variants: ["Appearance=Positive, Disabled=False, State=Rest"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/success-surface effect:Elevation/1"] },
      { variants: ["Appearance=Positive, Disabled=False, State=Hover"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/success-surface effect:Elevation/2"] },
      { variants: ["Appearance=Positive, Disabled=False, State=Focus"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/2 fill:$color/status/success-surface effect:Elevation/1"] },
      { variants: ["Appearance=Warning, Disabled=False, State=Rest"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/warning-surface effect:Elevation/1"] },
      { variants: ["Appearance=Warning, Disabled=False, State=Hover"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/warning-surface effect:Elevation/2"] },
      { variants: ["Appearance=Warning, Disabled=False, State=Focus"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/2 fill:$color/status/warning-surface effect:Elevation/1"] },
      { variants: ["Appearance=Critical, Disabled=False, State=Rest"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/error-surface effect:Elevation/1"] },
      { variants: ["Appearance=Critical, Disabled=False, State=Hover"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/default strokeWeight:$border/width/1 fill:$color/status/error-surface effect:Elevation/2"] },
      { variants: ["Appearance=Critical, Disabled=False, State=Focus"], fields: ["Children width:fill height:hug minHeight:$space/64", "root width:360 height:hug radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/2 fill:$color/status/error-surface effect:Elevation/1"] },
    ],
  },
  {
    name: "Marquee Heading",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Appearance", type: "VARIANT", values: ["Headline S", "Headline XL", "Headline L", "Headline M"] },
      { name: "Color", type: "VARIANT", values: ["On surface"] },
      { name: "Text", type: "TEXT" },
    ],
    groups: [
      { variants: ["Appearance=Headline S, Color=On surface"], fields: ["Heading width:hug height:hug fill:$color/text/primary textStyle:Heading/H4", "root width:hug height:hug"] },
      { variants: ["Appearance=Headline XL, Color=On surface"], fields: ["Heading width:hug height:hug fill:$color/text/primary textStyle:Heading/H1", "root width:hug height:hug"] },
      { variants: ["Appearance=Headline L, Color=On surface"], fields: ["Heading width:hug height:hug fill:$color/text/primary textStyle:Heading/H2", "root width:hug height:hug"] },
      { variants: ["Appearance=Headline M, Color=On surface"], fields: ["Heading width:hug height:hug fill:$color/text/primary textStyle:Heading/H3", "root width:hug height:hug"] },
    ],
  },
  {
    name: "Marquee Text",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Color", type: "VARIANT", values: ["On surface variant"] },
      { name: "Size", type: "VARIANT", values: ["400", "300", "200"] },
      { name: "Weight", type: "VARIANT", values: ["Regular", "Medium"] },
    ],
    groups: [
      { variants: ["Color=On surface variant, Size=400, Weight=Regular"], fields: ["Text width:hug height:hug fill:$color/text/secondary textStyle:Body/Body", "root width:hug height:hug"] },
      { variants: ["Color=On surface variant, Size=300, Weight=Regular"], fields: ["Text width:hug height:hug fill:$color/text/secondary textStyle:Body/Small", "root width:hug height:hug"] },
      { variants: ["Color=On surface variant, Size=200, Weight=Medium"], fields: ["Text width:hug height:hug fill:$color/text/secondary textStyle:Caption/Caption", "root width:hug height:hug"] },
    ],
  },
  {
    name: "Marquee Image",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Radius", type: "VARIANT", values: ["None", "XL", "Max"] },
      { name: "Ratio", type: "VARIANT", values: ["16:9", "4:3", "3:2", "1:1"] },
    ],
    groups: [
      { variants: ["Ratio=16:9, Radius=None"], fields: ["root width:360 height:203 itemSpacing:$space/8 radius:$radius/0"] },
      { variants: ["Ratio=16:9, Radius=XL"], fields: ["root width:360 height:203 itemSpacing:$space/8 radius:$radius/16"] },
      { variants: ["Ratio=16:9, Radius=Max"], fields: ["root width:360 height:203 itemSpacing:$space/8 radius:$radius/full"] },
      { variants: ["Ratio=4:3, Radius=None"], fields: ["root width:360 height:270 itemSpacing:$space/8 radius:$radius/0"] },
      { variants: ["Ratio=4:3, Radius=XL"], fields: ["root width:360 height:270 itemSpacing:$space/8 radius:$radius/16"] },
      { variants: ["Ratio=4:3, Radius=Max"], fields: ["root width:360 height:270 itemSpacing:$space/8 radius:$radius/full"] },
      { variants: ["Ratio=3:2, Radius=None"], fields: ["root width:360 height:240 itemSpacing:$space/8 radius:$radius/0"] },
      { variants: ["Ratio=3:2, Radius=XL"], fields: ["root width:360 height:240 itemSpacing:$space/8 radius:$radius/16"] },
      { variants: ["Ratio=3:2, Radius=Max"], fields: ["root width:360 height:240 itemSpacing:$space/8 radius:$radius/full"] },
      { variants: ["Ratio=1:1, Radius=None"], fields: ["root width:360 height:360 itemSpacing:$space/8 radius:$radius/0"] },
      { variants: ["Ratio=1:1, Radius=XL"], fields: ["root width:360 height:360 itemSpacing:$space/8 radius:$radius/16"] },
      { variants: ["Ratio=1:1, Radius=Max"], fields: ["root width:360 height:360 itemSpacing:$space/8 radius:$radius/full"] },
    ],
  },
  {
    name: "Marquee Filter",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Chips", type: "SLOT" },
      { name: "Label", type: "TEXT" },
    ],
    groups: [
      { variants: ["Marquee Filter"], fields: ["Chips width:hug height:hug itemSpacing:$space/8", "Chips specimen:Marquee Chip x5", "Label width:hug height:hug fill:$color/text/secondary textStyle:Caption/Caption", "root width:hug height:hug itemSpacing:$space/12"] },
    ],
  },
  {
    name: "Marquee Dialog",
    configurations: [
      { name: "A11y label", type: "TEXT" },
      { name: "Body", type: "TEXT" },
      { name: "Error", type: "TEXT" },
      { name: "Presentation", type: "VARIANT", values: ["Dialog", "Sheet"] },
      { name: "Status", type: "VARIANT", values: ["Idle", "Loading", "Error"] },
      { name: "Title", type: "TEXT" },
    ],
    groups: [
      { variants: ["Presentation=Dialog, Status=Idle", "Presentation=Dialog, Status=Loading"], fields: ["Actions width:fill height:hug itemSpacing:$space/8", "Body width:fill height:hug fill:$color/text/secondary textStyle:Body/Small", "Cancel instance:Marquee Button", "Confirm instance:Marquee Button", "Title width:hug height:hug fill:$color/text/primary textStyle:Heading/H4", "root width:420 height:hug itemSpacing:$space/16 padding:$space/24 radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/surface effect:Elevation/3"] },
      { variants: ["Presentation=Dialog, Status=Error"], fields: ["Actions width:fill height:hug itemSpacing:$space/8", "Body width:fill height:hug fill:$color/text/secondary textStyle:Body/Small", "Cancel instance:Marquee Button", "Confirm instance:Marquee Button", "Error width:fill height:hug padding:$space/12 radius:$radius/8 fill:$color/status/error-surface", "Error width:hug height:hug fill:$color/status/error textStyle:Body/Small", "Title width:hug height:hug fill:$color/text/primary textStyle:Heading/H4", "root width:420 height:hug itemSpacing:$space/16 padding:$space/24 radius:$radius/16 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/surface effect:Elevation/3"] },
      { variants: ["Presentation=Sheet, Status=Idle", "Presentation=Sheet, Status=Loading"], fields: ["Actions width:fill height:hug itemSpacing:$space/8", "Bar width:$space/32 height:$space/4 radius:$radius/full fill:$color/border/strong", "Body width:fill height:hug fill:$color/text/secondary textStyle:Body/Small", "Cancel instance:Marquee Button", "Confirm instance:Marquee Button", "Handle width:fill height:hug", "Title width:hug height:hug fill:$color/text/primary textStyle:Heading/H4", "root width:420 height:hug itemSpacing:$space/16 padding:$space/24 radiusTop:$radius/24 radiusBottom:$radius/0 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/surface effect:Elevation/3"] },
      { variants: ["Presentation=Sheet, Status=Error"], fields: ["Actions width:fill height:hug itemSpacing:$space/8", "Bar width:$space/32 height:$space/4 radius:$radius/full fill:$color/border/strong", "Body width:fill height:hug fill:$color/text/secondary textStyle:Body/Small", "Cancel instance:Marquee Button", "Confirm instance:Marquee Button", "Error width:fill height:hug padding:$space/12 radius:$radius/8 fill:$color/status/error-surface", "Error width:hug height:hug fill:$color/status/error textStyle:Body/Small", "Handle width:fill height:hug", "Title width:hug height:hug fill:$color/text/primary textStyle:Heading/H4", "root width:420 height:hug itemSpacing:$space/16 padding:$space/24 radiusTop:$radius/24 radiusBottom:$radius/0 stroke:$color/border/strong strokeWeight:$border/width/1 fill:$color/bg/surface effect:Elevation/3"] },
    ],
  },
];

export function buildComponentSpecDocument() {
  return {
    $description:
      "Variant spec for the Marquee components, read from the Figma file on 10 December 2026. It is not The ENTERTAINER’s design system. A value is a variable, a text style, an effect style, hug, fill, an instance, or a number in exceptions. Colour variables are semantic roles with Light, Dark, Consumer, Premium and Partner values.",
    colour:
      "A binding that starts with color/ follows the mode on the layer. Dark mode uses the dark value of that role. It does not use a primitive.",
    exceptions: specExceptions,
    components: componentSpecs,
  };
}

export function renderComponentSpec(component: SpecComponent): string {
  const lines = [
    "## Component spec",
    `component: ${component.name}`,
    "colour: semantic. A color/ binding follows Light, Dark, Consumer, Premium and Partner.",
    "configurations:",
  ];
  for (const config of [...component.configurations].sort((a, b) => a.name.localeCompare(b.name))) {
    lines.push(config.values ? `  ${config.name}: ${config.values.join(" | ")}` : `  ${config.name}: ${config.type.toLowerCase()}`);
  }
  lines.push("## Variant spec");
  for (const group of component.groups) {
    lines.push(group.variants.join(" + "));
    for (const field of group.fields) {
      const parsed = parseField(field);
      lines.push(`  ${parsed.element}`);
      for (const item of parsed.items) lines.push(`    ${item.key}: ${item.value}`);
    }
  }
  const numbers = new Set<string>();
  for (const group of component.groups) {
    for (const field of group.fields) {
      for (const item of parseField(field).items) {
        if (/^\d+$/.test(item.value)) numbers.add(item.value);
      }
    }
  }
  if (numbers.size) {
    lines.push("exceptions:");
    for (const value of [...numbers].sort()) {
      const reason = specExceptions.find((item) => item.component === component.name && item.value === value);
      lines.push(`  ${value}: ${reason?.reason ?? "Unlisted number."}`);
    }
  }
  return lines.join("\n");
}

function parseField(field: string): { element: string; items: { key: string; value: string }[] } {
  const keys = [...fieldKeys].sort((a, b) => b.length - a.length).join("|");
  const parts = field.split(new RegExp(` (?=(?:${keys}):)`));
  const items = parts.slice(1).map((token) => {
    const index = token.indexOf(":");
    return { key: token.slice(0, index), value: token.slice(index + 1) };
  });
  return { element: parts[0], items };
}

export function specProblems(
  css: string,
  variables: { name: string; web: string }[],
): string[] {
  const problems: string[] = [];
  const byName = new Map(variables.map((variable) => [variable.name, variable.web]));
  const seenNumbers = new Set<string>();
  for (const component of componentSpecs) {
    const mapped = figmaComponentMap.find((item) => item.name === component.name);
    if (!mapped) problems.push(`${component.name} is not in the Marquee map`);
    for (const config of component.configurations) {
      if (config.type !== "VARIANT" || !mapped) continue;
      const expected = (mapped.variants as Record<string, readonly string[]>)[config.name];
      if (!expected) problems.push(`${component.name} has an unmapped axis ${config.name}`);
      else if ([...config.values ?? []].sort().join() !== [...expected].sort().join()) {
        problems.push(`${component.name} ${config.name} does not match the map`);
      }
    }
    for (const group of component.groups) {
      for (const field of group.fields) {
        const parsed = parseField(field);
        for (const item of parsed.items) {
          if (!fieldKeys.has(item.key)) problems.push(`${component.name} has an unknown field ${item.key}`);
          if (item.value.startsWith("$")) {
            const name = item.value.slice(1);
            if ((item.key === "fill" || item.key === "stroke") && !name.startsWith("color/")) problems.push(`${component.name} ${item.key} ${name} is not a semantic colour`);
            if (name.startsWith("primitive/")) problems.push(`${component.name} uses primitive ${name}`);
            const web = byName.get(name);
            if (!web) problems.push(`${component.name} variable ${name} is not in the Figma read`);
            else {
              const cssName = /^var\((--[a-z0-9-]+)\)$/.exec(web)?.[1];
              if (!cssName || !css.includes(`${cssName}:`)) problems.push(`${component.name} ${name} is not in the CSS`);
            }
          } else if (/^\d+$/.test(item.value)) {
            seenNumbers.add(`${component.name}:${item.value}`);
            if (!specExceptions.some((exception) => exception.component === component.name && exception.value === item.value)) {
              problems.push(`${component.name} number ${item.value} is not an exception`);
            }
          } else if (item.value === "hug" || item.value === "fill") {
            continue;
          } else if (item.key === "textStyle" && !textStyles.has(item.value)) {
            problems.push(`${component.name} text style ${item.value} is not listed`);
          } else if (item.key === "effect" && !effectStyles.has(item.value)) {
            problems.push(`${component.name} effect ${item.value} is not listed`);
          } else if ((item.key === "instance" || item.key === "specimen") && !/^Marquee (Button|Chip)( x\d+)?$/.test(item.value)) {
            problems.push(`${component.name} instance ${item.value} is not a Marquee component`);
          }
        }
      }
    }
  }
  for (const item of figmaComponentMap) {
    if (!componentSpecs.some((component) => component.name === item.name)) problems.push(`${item.name} has no variant spec`);
  }
  for (const exception of specExceptions) {
    if (!seenNumbers.has(`${exception.component}:${exception.value}`)) problems.push(`Exception ${exception.component} ${exception.value} is unused`);
  }
  return problems;
}
