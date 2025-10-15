import React, { useState } from "react";
import { Point } from "../types";

interface ControlsProps {
  onStartPathfinding: (rows: number, cols: number, start: Point, end: Point) => void;
}

const Controls: React.FC<ControlsProps> = ({ onStartPathfinding }) => {
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(5);
  const [startRow, setStartRow] = useState(0);
  const [startCol, setStartCol] = useState(0);
  const [endRow, setEndRow] = useState(4);
  const [endCol, setEndCol] = useState(4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartPathfinding(
      rows,
      cols,
      { row: startRow, col: startCol },
      { row: endRow, col: endCol }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mb-4">
      <div>
        Rows: <input type="number" value={rows} onChange={e => setRows(+e.target.value)} min={1} />
        Columns: <input type="number" value={cols} onChange={e => setCols(+e.target.value)} min={1} />
      </div>
      <div>
        Start Point: Row <input type="number" value={startRow} onChange={e => setStartRow(+e.target.value)} min={0} />  
        Col <input type="number" value={startCol} onChange={e => setStartCol(+e.target.value)} min={0} />
      </div>
      <div>
        End Point: Row <input type="number" value={endRow} onChange={e => setEndRow(+e.target.value)} min={0} />  
        Col <input type="number" value={endCol} onChange={e => setEndCol(+e.target.value)} min={0} />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Find Path</button>
    </form>
  );
};

export default Controls;
