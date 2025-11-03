import { FigmaColor } from "../types.js";

export function rgba(color?: FigmaColor, opacity?: number) {
  if (!color) return "rgba(0,0,0,0)";

  return `rgba(${color.r * 255}, ${color.g * 255}, ${color.b * 255}, ${
    (color.a ?? 1) * (opacity ?? 1)
  })`;
}
