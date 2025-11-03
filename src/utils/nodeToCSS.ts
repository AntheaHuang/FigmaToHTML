import { FigmaFill, FigmaGradient, FigmaNode } from "../types.js";
import { addBorderWithCollapse } from "./addBorderWithCollapse.js";
import { figmaGradientToCSS } from "./figmaGradientToCSS.js";
import { rgba } from "./rgba.js";
import { sanitizeClassName } from "./sanitizeClassName.js";

export function nodeToCSS(
  node: FigmaNode,
  parent: FigmaNode | undefined,
  previousSibling: FigmaNode | null = null
): string {
  const className = `node-${sanitizeClassName(node.id)}`;
  const styles: string[] = [];

  // Position & size
  if (node.absoluteBoundingBox) {
    const bb = node.absoluteBoundingBox;
    let left = bb.x;
    let top = bb.y;
    if (parent?.absoluteBoundingBox) {
      left = bb.x - parent.absoluteBoundingBox.x;
      top = bb.y - parent.absoluteBoundingBox.y;
    }

    // Flex
    const isVertical = node.layoutMode === "VERTICAL";
    styles.push(`display: flex;`);
    styles.push(`flex-direction: ${isVertical ? "column" : "row"};`);

    if (node.primaryAxisAlignItems === "CENTER") {
      styles.push("justify-content: center;");
    }

    if (node.counterAxisAlignItems === "CENTER") {
      styles.push("align-items: center;");
    }

    // Padding
    const paddingLeft = node.paddingLeft ?? 0;
    const paddingRight = node.paddingRight ?? 0;
    const paddingTop = node.paddingTop ?? 0;
    const paddingBottom = node.paddingBottom ?? 0;

    const gap = node.itemSpacing ?? 0;

    styles.push(`padding: ${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px;
  gap: ${gap}px;`);

    styles.push(`box-sizing: border-box;`);

    let width: string;
    let height: string;

    if (node.layoutSizingHorizontal === "HUG") {
      width = "fit-content";
    } else if (node.layoutSizingHorizontal === "FILL") {
      width = "100%";
    } else {
      width = `${bb.width}px`;
    }

    if (node.layoutSizingVertical === "HUG") {
      height = "fit-content";
    } else if (node.layoutSizingVertical === "FILL") {
      height = "100%";
    } else {
      height = `${bb.height}px`;
    }

    // The height in absoluteBoundingBox includes innerbox + padding, but not borders
    // Since border-box is used, to guarantee the fixed widht/height of the innerbox, add borders to the total size
    const borderWeight = node.strokeWeight ?? 0;
    if (node.primaryAxisSizingMode === "FIXED") {
      if (isVertical) {
        height = `${bb.height + borderWeight * 2}px`;
      } else if (!isVertical) {
        width = `${bb.width + borderWeight * 2}px`;
      }
    }

    if (node.counterAxisSizingMode === "FIXED") {
      if (isVertical) {
        width = `${bb.width + borderWeight * 2}px`;
      } else if (!isVertical) {
        height = `${bb.height + borderWeight * 2}px`;
      }
    }

    addBorderWithCollapse(node, previousSibling, styles);

    // If stacked, only need to add one border to the total
    if (node.removeTopBorder) {
      height = `${bb.height + borderWeight}px`;
    }

    const parentIsFlex = parent?.type !== "TEXT" && parent?.layoutMode;
    if (!parentIsFlex) {
      styles.push(
        `position: absolute; left: ${left}px; top: ${top}px; width: ${width}; height: ${height};`
      );
    } else {
      // Let the parent flex handle centering
      styles.push(`width: ${width}; height: ${height};`);
    }
  }

  // Background
  if (node.type !== "TEXT" && node.fills && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill?.type === "SOLID" && (fill as FigmaFill).color) {
      styles.push(`background-color: ${rgba((fill as FigmaFill).color)};`);
    } else if (fill?.type === "GRADIENT_LINEAR") {
      const gradientCSS = figmaGradientToCSS(fill as FigmaGradient);
      if (gradientCSS) styles.push(`background: ${gradientCSS};`);
    }
  }

  // Border radius
  if (node.rectangleCornerRadii) {
    // top-left, top-right, bottom-right, bottom-left
    const [tl, tr, br, bl] = node.rectangleCornerRadii;
    styles.push(`border-radius: ${tl}px ${tr}px ${br}px ${bl}px;`);
  } else if (node.cornerRadius) {
    styles.push(`border-radius: ${node.cornerRadius}px;`);
  }

  // Overflow
  if (node.clipsContent !== undefined) {
    const overflowValue = node.clipsContent ? "hidden" : "visible";
    styles.push(`overflow: ${overflowValue};`);
  }

  // Text
  if (node.type === "TEXT" && node.style) {
    const s = node.style;
    if (s.fontFamily) styles.push(`font-family: '${s.fontFamily}';`);
    if (s.fontSize) styles.push(`font-size: ${s.fontSize}px;`);
    if (s.fontWeight) styles.push(`font-weight: ${s.fontWeight};`);
    if (
      node.fills &&
      node.fills.length > 0 &&
      (node.fills[0] as FigmaFill)?.color
    ) {
      styles.push(
        `color: ${rgba(
          (node.fills[0] as FigmaFill).color,
          (node.fills[0] as FigmaFill).opacity
        )};`
      );
    }

    let needsFlex = false;
    if (s.textAlignVertical === "CENTER") {
      needsFlex = true;
      styles.push(`display: flex; align-items: center;`);
    }

    // Simply text-align:center won't work if flexbox is used
    if (s.textAlignHorizontal === "CENTER") {
      if (needsFlex) {
        styles.push(`justify-content: center;`);
      } else {
        styles.push(`text-align: center;`);
      }
    } else if (s.textAlignHorizontal === "LEFT") {
      if (needsFlex) {
        styles.push(`justify-content: flex-start;`);
      } else {
        styles.push(`text-align: left;`);
      }
      // No situation of textAlignHorizontal === "RIGHT"
    }
    if (s.lineHeightPx) styles.push(`line-height: ${s.lineHeightPx}px;`);
    if (s.letterSpacing) styles.push(`letter-spacing: ${s.letterSpacing}px;`);
    if (s.textAutoResize === "WIDTH_AND_HEIGHT") {
      styles.push(`white-space: nowrap;`);
    }
    if (s.textAutoResize === "HEIGHT") {
      styles.push(`white-space: normal;`); // allow wrapping
      styles.push(`width: ${node.absoluteBoundingBox?.width}px;`); // keep fixed width
      styles.push(`height: auto;`); // let height expand
    }
    styles.push(`margin: 0;`);
  }

  return `.${className} { ${styles.join(" ")} }`;
}
