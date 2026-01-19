import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "../ui/SplitText";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "Inventory Management System",
    category: "Web Application / React",
    year: "2024",
    desc: "A web-based system for managing stock, suppliers, and sales flow. Focused on efficiency and data integrity."
  },
  {
    title: "Sound Classification AI",
    category: "Machine Learning / Mobile",
    year: "2023",
    desc: "CNN-based environmental sound classifier optimized for mobile edge devices. High accuracy with low latency."
  },
  {
    title: "Minimalist E-Commerce",
    category: "Design / Frontend",
    year: "2023",
    desc: "A clean, typography-driven shopping experience built with Next.js and Tailwind CSS."
  }
];

export default function Projects() {
  const sectionRef = useRef(null);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-40 bg-zinc-950"
    >
      <div className="max-container">
        <header className="mb-32 overflow-hidden">
          <p className="meta mb-6 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-forwards">
            Selected Work
          </p>
          <h2 className="text-6xl md:text-9xl font-bold tracking-tighter leading-none">
            <SplitText text="PROJECTS" />
          </h2>
        </header>

        <div className="flex flex-col">
          {PROJECTS.map((project, index) => (
            <ProjectItem key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, index }) {
  const itemRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const el = itemRef.current;
    const line = lineRef.current;

    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
        }
      }
    );

    gsap.fromTo(
      el.querySelectorAll(".animate-up"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        }
      }
    );
  }, []);

  return (
    <div
      ref={itemRef}
      className="group relative py-16 md:py-24 border-b border-zinc-900 last:border-b-0"
    >
      {/* Animated top border for each item */}
      <div ref={lineRef} className="absolute top-0 left-0 w-full h-[1px] bg-zinc-800 origin-left scale-x-0" />

      <div className="flex flex-col md:flex-row md:items-start gap-12 md:gap-32">
        <div className="flex flex-col gap-6 md:w-2/5">
          <span className="text-zinc-600 text-xs font-mono animate-up">0{index + 1} / {project.year}</span>
          <h3 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] transition-colors duration-500 group-hover:text-zinc-400 animate-up">
            {project.title}
          </h3>
        </div>

        <div className="flex flex-col gap-8 md:w-1/2 pt-2">
          <p className="meta animate-up !text-zinc-400">{project.category}</p>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed animate-up max-w-lg">
            {project.desc}
          </p>

          <div className="pt-6 animate-up">
            <a
              href="#"
              className="group/link inline-flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-bold border-b border-zinc-700 pb-2 hover:border-zinc-100 transition-all duration-300"
            >
              Learn More
              <svg width="12" height="12" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform">
                <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
