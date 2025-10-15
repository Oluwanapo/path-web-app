// src/types.ts

// A point in the grid
export interface Point {
  row: number;
  col: number;
}

// Each cell in the grid can be one of these
export type GridCell = "empty" | "start" | "end" | "path";
