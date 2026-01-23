import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="selection:bg-zinc-800 selection:text-zinc-100 bg-zinc-950 min-h-screen text-zinc-100">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </main>

        <footer className="py-20 border-t border-zinc-900 border-dashed">
          <div className="max-container flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-medium">
            <p>© 2026 FelixKey. Elshaddai</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
