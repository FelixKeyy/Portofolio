import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <div className="selection:bg-zinc-800 selection:text-zinc-100 bg-zinc-950 min-h-screen text-zinc-100">
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>

      <footer className="py-20 border-t border-zinc-900 border-dashed">
        <div className="max-container flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-[10px] uppercase tracking-[0.2em] font-medium">
          <p>© 2026 FelixKey. Elshaddai</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-100 transition-colors">GitHub</a>
            <a href="#" className="hover:text-zinc-100 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
