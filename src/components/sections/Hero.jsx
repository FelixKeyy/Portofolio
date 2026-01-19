import { useRef, useEffect } from "react";
import gsap from "gsap";
import SplitText from "../ui/SplitText";

export default function Hero() {
  const containerRef = useRef(null);
  const subtextRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      subtextRef.current,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        delay: 1.2,
        ease: "expo.out"
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center pt-20"
    >
      <div className="max-container">
        <div className="max-w-5xl">
          <p className="meta mb-10 block opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-forwards delay-500">
            Software Developer / 2026
          </p>

          <h1 className="text-7xl md:text-[11rem] font-bold tracking-tighter leading-[0.85] mb-20 md:-ml-2">
            <SplitText
              text="CRAFTING"
              className="block"
              delay={0.2}
            />
            <SplitText
              text="DIGITAL"
              className="block text-zinc-801 opacity-20"
              delay={0.4}
            />
            <SplitText
              text="EXPERIENCES."
              className="block"
              delay={0.6}
            />
          </h1>

          <div
            ref={subtextRef}
            className="flex flex-col md:flex-row gap-12 md:gap-32 items-start"
          >
            <p className="text-zinc-400 text-lg md:text-2xl leading-relaxed max-w-lg font-medium">
              Focused on building clean, functional, and thoughtfully
              designed digital products. I specialize in turning complex
              problems into elegant, user-centric solutions.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">Currently based in</span>
              <span className="text-sm font-medium tracking-tight">Palembang, Indonesia / UTC+7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle indicator */}
      <div className="absolute bottom-16 left-6 md:left-12 overflow-hidden h-20 w-[1px]">
        <div className="h-full w-full bg-gradient-to-b from-zinc-500 to-transparent origin-top animate-pulse" />
      </div>
    </section>
  );
}
