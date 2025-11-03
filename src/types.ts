export interface FigmaColor {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export interface FigmaFill {
  type: string;
  color?: FigmaColor;
  opacity?: number;
}

export interface FigmaStroke {
  type: string;
  color?: FigmaColor;
}

export interface FigmaGradientStop {
  color: FigmaColor;
  position: number;
}
export interface FigmaGradient {
  blendMode: string;
  type: string;
  gradientHandlePositions: { x: number; y: number }[];
  gradientStops: FigmaGradientStop[];
}

interface FigmaStyle {
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  textAlignHorizontal?: string;
  textAlignVertical?: string;
  letterSpacing?: number;
  lineHeightPx?: number;
  textAutoResize?: string;
}

export interface FigmaNode {
  id: string;
  type: string;
  children?: FigmaNode[];
  absoluteBoundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  absoluteRenderBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  fills?: FigmaFill[] | FigmaGradient[];
  strokes?: FigmaStroke[];
  strokeWeight?: number;
  strokeAlign?: string;
  rectangleCornerRadii?: number[];
  cornerRadius?: number;
  style?: FigmaStyle;
  characters?: string;
  clipsContent?: boolean;
  constraints?: {
    vertical: string;
    horizontal: string;
  };
  layoutSizingHorizontal?: string;
  layoutSizingVertical?: string;
  layoutMode?: string;
  layoutAlign?: string;
  primaryAxisAlignItems?: string;
  counterAxisAlignItems?: string;
  primaryAxisSizingMode?: string;
  counterAxisSizingMode?: string;
  paddingLeft?: number;
  paddingRight?: number;
  paddingTop?: number;
  paddingBottom?: number;
  itemSpacing?: number;
  removeTopBorder?: boolean;
}
