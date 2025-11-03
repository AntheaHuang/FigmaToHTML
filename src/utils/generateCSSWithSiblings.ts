import { FigmaNode } from "../types.js";
import { nodeToCSS } from "./nodeToCSS.js";

// Needed to add the sibling for the stacked and border-collapsed
export function generateCSSWithSiblings(
  node: FigmaNode,
  parent: FigmaNode | undefined = undefined,
  cssRules: string[] = [],
  previousSibling: FigmaNode | null = null
) {
  cssRules.push(nodeToCSS(node, parent, previousSibling));

  if (node.children && node.children.length > 0) {
    let prevChild: FigmaNode | null = null;
    for (const child of node.children) {
      // Pass the previous sibling to the next child
      generateCSSWithSiblings(child, node, cssRules, prevChild);
      prevChild = child;
    }
  }

  return cssRules;
}
