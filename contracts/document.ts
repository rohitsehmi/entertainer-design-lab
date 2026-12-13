import { plannedComponents } from "./components";

export function buildComponentContract() {
  return {
    $description:
      "Lab component contract for a one to one check. It is not The ENTERTAINER’s design system, and it is not a Figma file. Parts, states and CSS variable names are the fields a machine can read. mapsTo says whether a prop is text, a variant, a boolean, or code a drawing does not need.",
    components: plannedComponents.map((component) => ({
      id: component.id,
      name: component.name,
      purpose: component.purpose,
      parts: [...component.parts],
      props: component.props.map((item) => ({
        name: item.name,
        type: item.type,
        required: item.required,
        mapsTo: item.mapsTo,
      })),
      states: [...component.states],
      stateNote: component.stateNote,
      tokensNote: component.tokensNote,
      tokens: [...component.tokens],
      keyboard: component.keyboard,
      motion: component.motion,
      limit: component.limit,
      anatomy: component.anatomy.map((item) => ({
        name: item.name,
        kind: item.kind,
        component: item.component,
      })),
      native: { ios: component.native.ios, android: component.native.android },
    })),
  };
}
