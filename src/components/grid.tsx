// src/components/Grid.tsx
import React from "react";
import { Point } from "../types";

interface GridProps {
  rows: number;
  cols: number;
  start: Point | null;
  end: Point | null;
  path: Point[];
  onCellClick?: (row: number, col: number) => void;
}

const Grid: React.FC<GridProps> = ({
  rows,
  cols,
  start,
  end,
  path,
  onCellClick,
}) => {
  const isPathCell = (r: number, c: number) =>
    path.some((p) => p.row === r && p.col === c);

  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${cols}, 40px)` }}
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          let bg = "white";
          if (start?.row === r && start?.col === c) bg = "blue";
          else if (end?.row === r && end?.col === c) bg = "red";
          else if (isPathCell(r, c)) bg = "green";

          return (
            <div
              key={`${r}-${c}`}
              onClick={() => onCellClick?.(r, c)}
              style={{
                width: 40,
                height: 40,
                border: "1px solid black",
                backgroundColor: bg,
                cursor: "pointer",
              }}
            />
          );
        })
      )}
    </div>
  );
};

export default Grid;
