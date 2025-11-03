// To get rid of the ':' used by the figma.json file

export function sanitizeClassName(id: string) {
  return id.replace(/[:\s]/g, "_");
}
