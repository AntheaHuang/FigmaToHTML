import { FigmaNode } from "../types.js";

// Recursively collect font families
export function collectFonts(node: FigmaNode, fonts: Set<string>) {
  if (node.type === "TEXT" && node.style?.fontFamily) {
    fonts.add(node.style.fontFamily);
  }
  if (node.children) {
    node.children.forEach((child) => collectFonts(child, fonts));
  }
}

// Generate <link> tags for Google Fonts
export function generateFontLinks(fonts: Set<string>) {
  const links: string[] = [];
  fonts.forEach((font) => {
    // Replace whitespace with '+' to match google fonts link
    const family = font.replace(/\s+/g, "+");
    links.push(
      `<link href="https://fonts.googleapis.com/css2?family=${family}:wght@400;600;700&display=swap" rel="stylesheet">`
    );
  });
  return links.join("\n");
}
