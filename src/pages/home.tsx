// src/pages/Home.tsx
import React, { useState, useEffect } from "react";
import Grid from "../components/grid"
import { Point } from "../types";
import { bfs } from "../utils";

const Home: React.FC = () => {
  const [rows, setRows] = useState(6);
  const [cols, setCols] = useState(6);
  const [start, setStart] = useState<Point | null>(null);
  const [end, setEnd] = useState<Point | null>(null);
  const [path, setPath] = useState<Point[]>([]);
  const [clickCount, setClickCount] = useState(0);

  const resetGrid = () => {
    setStart(null);
    setEnd(null);
    setPath([]);
    setClickCount(0);
  };

  const handleCellClick = (row: number, col: number) => {
    const point: Point = { row, col };
    if (clickCount === 0) {
      setStart(point);
      setClickCount(1);
    } else if (clickCount === 1) {
      setEnd(point);
      setClickCount(2);
    }
  };

  useEffect(() => {
    if (start && end) {
      const result = bfs(rows, cols, start, end);
      if (!result) alert("No path found!");
      setPath(result || []);
    }
  }, [start, end, rows, cols]);

  return (
    <div className="p-4 font-sans">
      <h1 className="text-2xl mb-4">Shortest Path Visualizer</h1>

      <div className="mb-4 flex gap-4">
        <div>
          Rows:{" "}
          <input
            type="number"
            min={1}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            className="border px-2 py-1"
          />
        </div>
        <div>
          Columns:{" "}
          <input
            type="number"
            min={1}
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            className="border px-2 py-1"
          />
        </div>
        <button
          onClick={resetGrid}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Reset
        </button>
      </div>

      <Grid
        rows={rows}
        cols={cols}
        start={start}
        end={end}
        path={path}
        onCellClick={handleCellClick}
      />

      <p className="mt-4">
        Click a cell to set <strong>Start</strong> (blue), then click another
        cell to set <strong>End</strong> (red). Green shows the shortest path.
      </p>
    </div>
  );
};

export default Home;
