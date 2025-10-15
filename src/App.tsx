// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";

const App: React.FC = () => {
  return (
    <Router>
      <nav className="bg-black text-white p-4 flex gap-4">
        <Link to="/" className="hover:text-green-500">Home</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
