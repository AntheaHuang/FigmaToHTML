import { FigmaNode } from "./types.js";
import { sanitizeClassName } from "./utils/sanitizeClassName.js";

export function extractHtml(node: FigmaNode): string {
  const className = `node-${sanitizeClassName(node.id)}`;

  let html = "";
  let openTag = "";

  // Main HTML element
  if (node.type === "TEXT") {
    const text = node.characters ?? "";
    html += `<p class="${className}">${text}</p>`;
    openTag = "";
  } else {
    // Default wrapper for frames/groups
    html += `<div class="${className}">`;
    openTag = "div";
  }

  // Recursively handle children
  if (node.children) {
    node.children.forEach((child) => {
      html += extractHtml(child);
    });
  }

  if (openTag === "div") {
    html += `</div>`;
  }
  return html;
}
