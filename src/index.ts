import { extractHtml } from "./extractHtml.js";
import { extractCSS } from "./extractCSS.js";
import * as fs from "fs";
import { collectFonts, generateFontLinks } from "./utils/fontImport.js";
import { fetchFigma } from "./fetchFigma.js";

async function main() {
  try {
    const figmaJson = await fetchFigma();
    const rootNode = figmaJson.document;

    const fontSet = new Set<string>();
    collectFonts(rootNode, fontSet);
    const fontLinks = generateFontLinks(fontSet);

    const htmlBody = extractHtml(rootNode);
    extractCSS("figma.json", "output.css");

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Figma Export</title>
${fontLinks} 
<link rel="stylesheet" href="output.css">
<style>body { margin:0; position:relative; background-color:black}</style>
</head>
<body>
${htmlBody}
</body>
</html>`;

    fs.writeFileSync("output.html", htmlContent);

    console.log("HTML/CSS files are generated based on given Figma file");
  } catch (err) {
    console.error(err);
  }
}

main();
