# Figma to HTML/CSS

This repo converts a specific Figma design into HTML and CSS .

## Steps for generating the corresponding HTML/CSS

#### 1. Get the Figma File Key and your own Figma API Key

#### 2. After cloning this repo, run:

```
cd FigmaToHTML
```

```
tsc
```

```
node dist/index.js
```

## Limitations

- For the linear-gradient background, the current code can produce visually identical CSS, but it doesn't match the CSS shown in Figma.
- After applying the "HUG" property, the width of the text doesn't completely match those shown in Figma, the difference is about 1px.
- For text with font-weight: 500, the Google Fonts downloaded and displayed doesn't match what's shown in Figma - the font seemed to be bolder. After comparison, I believe they appeared more similar to Figma file in the font-weight of 400 instead of 500. Since the requirement is to make the generated files look visually identical, I decided to keep the font-weight as 500 but not imported the corresponding Google Fonts so they would appear as having the font-weight of 400, which makes the font more alike.
