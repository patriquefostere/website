import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import "./App.css";
import GlockSim from "./pages/GlockSim";
import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "1rem" }}>
        <Link to="/glock-sim">Glockenspiel Simulator</Link>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/glock-sim" element={<GlockSim />} />
      </Routes>
    </BrowserRouter>
  );
}
