import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import type { Bezier } from "./read-tokens";

let registered = false;
const ready = new Set<string>();

export function tokenEase(id: string, curve: Bezier) {
  if (!registered) {
    gsap.registerPlugin(CustomEase);
    registered = true;
  }
  const name = `lab-${id}`;
  if (!ready.has(name)) {
    CustomEase.create(name, curve.join(","));
    ready.add(name);
  }
  return name;
}
