import { useRef, useEffect } from "react";
import gsap from "gsap";
import SplitText from "../ui/SplitText";

export default function Contact() {
    const sectionRef = useRef(null);

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="py-60 border-t border-zinc-900"
        >
            <div className="max-container">
                <div className="flex flex-col md:flex-row justify-between items-start gap-20">
                    <div className="max-w-2xl">
                        <p className="meta mb-8">Get in touch</p>
                        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none mb-12">
                            <SplitText
                                text="LET'S"
                                className="block"
                            />
                            <SplitText
                                text="COLLABORATE."
                                className="block text-zinc-600"
                            />
                        </h2>

                        <p className="text-zinc-400 text-xl md:text-2xl leading-relaxed max-w-lg mb-12">
                            Currently accepting new projects and full-time opportunities.
                            Let’s build something meaningful together.
                        </p>

                        <a
                            href="mailto:Felixkeyy18@gmail.com"
                            className="text-3xl md:text-5xl font-medium tracking-tight hover:text-zinc-500 transition-colors border-b-2 border-zinc-800 pb-2 flex items-center gap-4 group"
                        >
                            Message Me
                            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-2 transition-transform">
                                <path d="M5 20H35M35 20L25 10M35 20L25 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                    </div>

                    <div className="flex flex-col gap-12 text-sm uppercase tracking-widest font-bold text-zinc-500">
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px]">Socials</span>
                            <a href="https://github.com/FelixKey" className="text-zinc-100 hover:text-zinc-500 transition-colors">GitHub</a>
                            <a href="https://www.linkedin.com/in/felixkey/" className="text-zinc-100 hover:text-zinc-500 transition-colors">LinkedIn</a>
                            <a href="https://www.instagram.com/felixkeyy/" className="text-zinc-100 hover:text-zinc-500 transition-colors">Instagram</a>
                        </div>

                        <div className="flex flex-col gap-4">
                            <span className="text-[10px]">Location</span>
                            <span className="text-zinc-100">Palembang — ID</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
