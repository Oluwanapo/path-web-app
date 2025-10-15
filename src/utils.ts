// src/utils.ts
import { Point } from "./types";

export function bfs(
  rows: number,
  cols: number,
  start: Point,
  end: Point
): Point[] | null {
  const directions = [
    { row: -1, col: 0 },
    { row: 1, col: 0 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
  ];

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev: (Point | null)[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(null)
  );

  const queue: Point[] = [start];
  visited[start.row][start.col] = true;

  while (queue.length) {
    const current = queue.shift()!;
    if (current.row === end.row && current.col === end.col) break;

    for (const dir of directions) {
      const nextRow = current.row + dir.row;
      const nextCol = current.col + dir.col;

      if (
        nextRow >= 0 &&
        nextRow < rows &&
        nextCol >= 0 &&
        nextCol < cols &&
        !visited[nextRow][nextCol]
      ) {
        queue.push({ row: nextRow, col: nextCol });
        visited[nextRow][nextCol] = true;
        prev[nextRow][nextCol] = current;
      }
    }
  }

  if (!visited[end.row][end.col]) return null;

  const path: Point[] = [];
  let at: Point | null = end;
  while (at) {
    path.push(at);
    at = prev[at.row][at.col];
  }

  return path.reverse();
}
