import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter, ChevronRight, ExternalLink, Code, Smartphone, Cpu } from 'lucide-react'
import Reveal from './components/Reveal'

// Images
import project1 from './assets/project1.png'
import project2 from './assets/project2.png'
import project3 from './assets/project3.png'

const App = () => {
  const scrollRef = useRef(null)

  const projects = [
    {
      title: "Lorem Ipsum",
      category: "Dolor Sit",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      tech: ["Lorem", "Ipsum"]
    },
    {
      title: "Consectetur",
      category: "Adipiscing",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      tech: ["Dolor", "Sit"]
    },
    {
      title: "Eiusmod",
      category: "Tempor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      tech: ["Amet", "Elit"]
    },
    {
      title: "Incididunt",
      category: "Labore",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      tech: ["Sed", "Do"]
    },
    {
      title: "Magna Aliqua",
      category: "Ut Enim",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      tech: ["Ut", "Enim"]
    }
  ]

  return (
    <div className="relative min-h-screen">
      <div className="bg-glow" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center backdrop-blur-md">
        <div />
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <Reveal delay={0.1}><a href="#work" className="hover:text-white transition-colors">Work</a></Reveal>
          <Reveal delay={0.2}><a href="#about" className="hover:text-white transition-colors">About</a></Reveal>
          <Reveal delay={0.3}><a href="#contact" className="hover:text-white transition-colors">Contact</a></Reveal>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-8 max-w-7xl mx-auto text-center">
        <Reveal>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
            Building the <br />
            <span className="text-gradient-purple">Next Generation</span> <br />
            of Web Apps.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-xl text-zinc-400 max-w-2xl mb-12 mx-auto">
            I'm a Full Stack Developer focused on creating immersive digital experiences that combine high-performance code with premium design aesthetics.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all flex items-center gap-2 group">
              View My Work <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-4">
              <a href="#" className="p-3 glass-card rounded-full hover:bg-white hover:text-black hover:scale-110 transition-all"><Github size={20} /></a>
              <a href="#" className="p-3 glass-card rounded-full hover:bg-white hover:text-black hover:scale-110 transition-all"><Linkedin size={20} /></a>
              <a href="#" className="p-3 glass-card rounded-full hover:bg-white hover:text-black hover:scale-110 transition-all"><Twitter size={20} /></a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Projects Section - Ultra Compact */}
      <section id="work" className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 mb-12 text-center">
          <Reveal>
            <p className="text-[10px] font-mono text-purple-500 uppercase tracking-[0.2em] mb-3">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-bold italic tracking-tighter uppercase leading-none">THE REEL</h2>
            <div className="w-12 h-[1px] bg-zinc-800 mx-auto mt-6" />
          </Reveal>
        </div>

        <div
          ref={scrollRef}
          className="flex pb-12 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing snap-x"
          style={{ paddingLeft: '1.5rem', paddingRight: '1.5rem' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0"
              style={{ paddingRight: '1.5rem' }}
            >
              <div className="w-[300px] md:w-[380px] snap-start">
                <div className="group relative bg-zinc-900/50 border border-white/10 overflow-hidden transition-all duration-500 hover:border-white/20"
                  style={{ borderRadius: '2px' }}>
                  {/* Consistent Square Placeholder */}
                  <div className="aspect-square bg-zinc-800/40 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="text-[10px] font-mono text-zinc-600 tracking-widest uppercase opacity-20">
                      Preview
                    </div>
                  </div>

                  <div className="p-4 flex flex-col h-[140px]">
                    <div className="mb-2">
                      <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider mb-1 block">
                        {project.category}
                      </span>
                      <h3 className="text-sm font-bold tracking-tight text-white uppercase leading-tight">{project.title}</h3>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-relaxed mb-4 flex-grow">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <div className="flex gap-2">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-[8px] font-mono text-zinc-500 uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                      <ExternalLink size={12} className="text-white opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>



      {/* Footer / Connect */}
      <footer id="contact" className="pt-40 pb-20 px-8 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <Reveal>
            <div>
              <h2 className="text-5xl md:text-7xl font-bold mb-4">Let's connect.</h2>
              <p className="text-xl text-zinc-500">I'm always open to new opportunities and collaborations.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href="mailto:hello@example.com"
              className="px-12 py-6 bg-white text-black rounded-full font-bold text-xl hover:bg-zinc-200 transition-all"
            >
              Get in Touch
            </a>
          </Reveal>
        </div>
        <div className="max-w-7xl mx-auto mt-40 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-600 text-sm">
          <p>Felixkey, All Right Reserved</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
