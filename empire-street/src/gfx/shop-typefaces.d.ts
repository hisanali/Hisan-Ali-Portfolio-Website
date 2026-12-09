declare module 'virtual:shop-typefaces' {
  interface Glyph {
    advance: number;
    /** Interleaved x/y in the plane of the board, with the baseline at zero. */
    points: number[];
    /** Number of points in each outer or inner contour. */
    rings: number[];
    triangles: number[];
  }
  export const sans: Record<string, Glyph>;
  export const serif: Record<string, Glyph>;
}
