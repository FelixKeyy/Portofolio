import { useRef, useEffect } from "react";
import gsap from "gsap";
import CircularText from "../ui/CircularText";

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 2, ease: "expo.out", delay: 1 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-100 flex justify-between items-center px-6 md:px-12 py-6 mix-blend-difference pointer-events-none"
    >
      <div className="pointer-events-auto">
        <a href="#" className="block hover:opacity-70 transition-opacity">
          <CircularText
            text="KEY*KEY*KEY*"
            size="60px"
            fontSize="10px"
            spinDuration={15}
          />
        </a>
      </div>

      <div className="flex gap-10 pointer-events-auto">
        <NavLink href="#projects">Work</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </div>
    </nav>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="relative text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-300 hover:text-white transition-colors group overflow-hidden"
    >
      <span className="block group-hover:-translate-y-full transition-transform duration-500 ease-expo">
        {children}
      </span>
      <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-500 ease-expo">
        {children}
      </span>
    </a>
  );
}
