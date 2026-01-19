import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.05,
  trigger = null
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chars = el.querySelectorAll(".char");

    gsap.set(chars, { y: 100, opacity: 0 });

    const animation = gsap.to(chars, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: stagger,
      ease: "expo.out",
      delay: delay,
      scrollTrigger: {
        trigger: trigger || el,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      animation.kill();
    };
  }, [text, delay, stagger, trigger]);

  // Simple character split
  const characters = text.split("");

  return (
    <span
      ref={containerRef}
      className={`inline-block overflow-hidden ${className}`}
      aria-label={text}
    >
      {characters.map((char, i) => (
        <span
          key={i}
          className="char inline-block whitespace-pre"
        >
          {char}
        </span>
      ))}
    </span>
  );
}
