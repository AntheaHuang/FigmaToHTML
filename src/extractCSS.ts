import { readFileSync, writeFileSync } from "fs";
import { generateCSSWithSiblings } from "./utils/generateCSSWithSiblings.js";

export function extractCSS(figmaJsonPath: string, outputPath: string) {
  const raw = readFileSync(figmaJsonPath, "utf-8");
  const figmaData = JSON.parse(raw);

  const cssRules = generateCSSWithSiblings(figmaData.document).join("\n");

  writeFileSync(outputPath, cssRules);
}
