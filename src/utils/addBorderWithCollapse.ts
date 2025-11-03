import { FigmaNode } from "../types.js";
import { rgba } from "./rgba.js";

// For Figma's border-collapsed
export function addBorderWithCollapse(
  node: FigmaNode,
  previousSibling: FigmaNode | null,
  styles: string[]
) {
  if (!node.strokes || node.strokes.length === 0) return;

  const stroke = node.strokes[0];
  const color = rgba(stroke?.color);
  const weight = node.strokeWeight ?? 0;
  const align = node.strokeAlign ?? "CENTER";

  node.removeTopBorder = false;

  if (
    previousSibling &&
    previousSibling.absoluteBoundingBox &&
    node.absoluteBoundingBox
  ) {
    // Calculate the position to know if stacked
    const prevBottom =
      previousSibling.absoluteBoundingBox.y +
      previousSibling.absoluteBoundingBox.height;
    const currTop = node.absoluteBoundingBox.y;

    // If stack together, remove the top border of current node
    if (Math.abs(currTop - prevBottom) <= 1) {
      node.removeTopBorder = true;
    }
  }

  // Apply borders - nodes with borders all have align === "CENTER"
  const borders: Record<string, boolean> = {
    top: !node.removeTopBorder,
    right: true,
    bottom: true,
    left: true,
  };

  if (borders.top) styles.push(`border-top: ${weight}px solid ${color};`);
  if (borders.right) styles.push(`border-right: ${weight}px solid ${color};`);
  if (borders.bottom) styles.push(`border-bottom: ${weight}px solid ${color};`);
  if (borders.left) styles.push(`border-left: ${weight}px solid ${color};`);
}
