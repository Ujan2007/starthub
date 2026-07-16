import Navbar from "./components/layout/Navbar";
import RealityCheck from "./pages/RealityCheck";
import ReviewIdea from "./pages/ReviewIdea";
import AIReport from "./pages/AIReport";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-[#08090c]">
      <Navbar />

      <Routes>
        <Route path="/" element={<RealityCheck />} />
        <Route path="/review/:id" element={<ReviewIdea />} />
        <Route path="/report" element={<AIReport />} />
      </Routes>
    </div>
  );
}

export default App;
