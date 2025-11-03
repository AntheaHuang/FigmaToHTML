import { writeFileSync } from "fs";
import { FigmaNode } from "./types.js";
import dotenv from "dotenv";

// loads variables from .env into process.env
dotenv.config();

const FIGMA_TOKEN = process.env.FIGMA_TOKEN as string;
const FILE_KEY = process.env.FILE_KEY;

export async function fetchFigma() {
  const url = `https://api.figma.com/v1/files/${FILE_KEY}`;
  const response = await fetch(url, {
    headers: { "X-Figma-Token": FIGMA_TOKEN },
  });

  if (!response.ok)
    throw new Error(`Error fetching Figma file: ${response.statusText}`);

  const data = await response.json();
  const filePath = "figma.json";
  writeFileSync(filePath, JSON.stringify(data, null, 2));
  return data as { document: FigmaNode };
}
