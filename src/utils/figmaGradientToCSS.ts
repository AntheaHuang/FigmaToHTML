import { FigmaGradient } from "../types.js";
import { rgba } from "./rgba.js";

export function figmaGradientToCSS(fill: FigmaGradient): string | undefined {
  // Current Figma file is using linear-gradient, so only use the first two as start and end
  const p0 = fill.gradientHandlePositions?.[0];
  const p1 = fill.gradientHandlePositions?.[1];

  if (p0 && p1) {
    // difference
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    // Angle in radians
    const angleRad = Math.atan2(dy, dx);
    // Radians to degree
    const angleDeg = (angleRad * 180) / Math.PI;

    // Convert stops
    const stops = fill.gradientStops
      .map((stop) => `${rgba(stop.color)} ${(stop.position * 100).toFixed(2)}%`)
      .join(", ");

    return `linear-gradient(${angleDeg.toFixed(2)}deg, ${stops})`;
  }
}
