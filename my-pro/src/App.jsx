import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import WorldNews from "./pages/WorldNews";
import NationalNews from "./pages/NationalNews";
import OdishaNews from "./pages/OdishaNews";
import TechNews from "./pages/TechNews";
import ScienceNews from "./pages/ScienceNews";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/world" element={<WorldNews />} />
          <Route path="/national" element={<NationalNews />} />
          <Route path="/odisha" element={<OdishaNews />} />
          <Route path="/tech" element={<TechNews />} />
          <Route path="/science" element={<ScienceNews />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;