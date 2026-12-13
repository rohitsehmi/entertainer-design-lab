export type Bezier = [number, number, number, number];

export function readMotionTokens() {
  const style = getComputedStyle(document.documentElement);
  return {
    raw(name: string) {
      return style.getPropertyValue(name).trim();
    },
    seconds(name: string) {
      const raw = style.getPropertyValue(name).trim();
      const value = Number.parseFloat(raw);
      if (!Number.isFinite(value)) return 0;
      return raw.endsWith("ms") ? value / 1000 : value;
    },
    px(name: string) {
      const value = Number.parseFloat(style.getPropertyValue(name));
      return Number.isFinite(value) ? value : 0;
    },
    bezier(name: string): Bezier {
      const raw = style.getPropertyValue(name);
      const match = raw.match(/([\d.]+)\s*,\s*([-.\d]+)\s*,\s*([-.\d]+)\s*,\s*([-.\d]+)/);
      if (!match) return [0.2, 0, 0, 1];
      return [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])];
    },
  };
}
