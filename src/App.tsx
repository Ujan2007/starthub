import Navbar from "./components/layout/Navbar";
import RealityCheck from "./pages/RealityCheck";
import ReviewIdea from "./pages/ReviewIdea";
import AIValidation from "./pages/aivalidation";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-[#08090c]">
      <Navbar />

      <Routes>
        <Route path="/" element={<RealityCheck />} />
        <Route path="/review/:id" element={<ReviewIdea />} />
        <Route path="/ai-validation" element={<AIValidation />} />
      </Routes>
    </div>
  );
}

export default App;
