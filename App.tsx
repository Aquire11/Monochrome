
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ExternalLink, 
  ChevronRight,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence, HTMLMotionProps, Variants } from 'framer-motion';
import { getAISummary } from './geminiService';

// --- Animation Variants ---

// Fix: Use explicit cubic-bezier tuple for ease to satisfy Framer Motion's Easing type and provide type safety for motion props
const fadeInUp: HTMLMotionProps<"section"> = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }
};

const staggerContainer: Variants = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

// --- Components ---

const Section: React.FC<{ id: string; title: string; children: React.ReactNode; className?: string }> = ({ id, title, children, className }) => (
  // Fix: Explicitly pass motion props from fadeInUp instead of spreading to avoid TypeScript child-nesting inference errors
  <motion.section 
    id={id} 
    className={`border-2 border-neutral-800 m-4 md:m-8 p-8 md:p-16 bg-black relative ${className}`}
    initial={fadeInUp.initial as any}
    whileInView={fadeInUp.whileInView as any}
    viewport={fadeInUp.viewport}
    transition={fadeInUp.transition}
  >
    <motion.div 
      className="absolute top-0 left-0 bg-white text-black px-4 py-1 text-xs font-bold uppercase tracking-widest"
      initial={{ x: -20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
    >
      {title}
    </motion.div>
    {children}
  </motion.section>
);

const Card: React.FC<{ title: string; subtitle: string; content: string }> = ({ title, subtitle, content }) => (
  <motion.div 
    variants={fadeInUp as Variants}
    className="border-2 border-neutral-800 p-8 hover:border-white transition-all duration-500 group cursor-default h-full flex flex-col justify-between bg-black"
  >
    <div>
      <span className="text-xs text-neutral-500 uppercase tracking-tighter mb-2 block font-medium">{subtitle}</span>
      <h3 className="text-2xl font-bold mb-4 group-hover:tracking-wider transition-all duration-500">{title}</h3>
      <p className="text-neutral-400 leading-relaxed text-sm mb-6">{content}</p>
    </div>
    <div className="flex justify-end">
      <Plus size={16} className="text-neutral-700 group-hover:text-white transition-colors" />
    </div>
  </motion.div>
);

const Sidebar: React.FC = () => {
  const [insight, setInsight] = useState<string>("Initializing intelligence...");
  const [loading, setLoading] = useState(false);

  const fetchInsight = async () => {
    setLoading(true);
    const data = await getAISummary("Monochrome Minimalism");
    setInsight(data || "Insight lost in the void.");
    setLoading(false);
  };

  useEffect(() => {
    fetchInsight();
  }, []);

  return (
    <motion.aside 
      className="hidden lg:block w-80 border-2 border-neutral-800 m-8 ml-0 p-8 sticky top-32 h-[calc(100vh-10rem)] overflow-y-auto"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <div className="mb-12">
        <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 border-b border-neutral-800 pb-2">Status Terminal</h4>
        <div className="space-y-4 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-neutral-500">SYSTEM:</span>
            <span>ACTIVE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">LATENCY:</span>
            <span>2.4MS</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">ENV:</span>
            <span>PRODUCTION</span>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 border-b border-neutral-800 pb-2">AI Insights</h4>
        <div className="p-4 bg-neutral-900 border border-neutral-800 text-sm italic text-neutral-300 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={insight}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {loading ? "Decrypting..." : insight}
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex justify-end">
             <button onClick={fetchInsight} className="text-[10px] uppercase font-bold text-white hover:underline underline-offset-4 disabled:opacity-50" disabled={loading}>Refresh Node</button>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 border-b border-neutral-800 pb-2">Quick Navigation</h4>
        <ul className="space-y-3 text-sm text-neutral-400">
          {['Hero', 'Expertise', 'Portfolio', 'Philosophy', 'Contact'].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="hover:text-white flex items-center gap-2 group">
                <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" /> {item === 'Hero' ? 'Start' : item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.aside>
  );
};

// --- Main Application ---

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-neutral-200">
      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b-2 border-neutral-800 px-8 py-6 flex justify-between items-center"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border-2 border-white flex items-center justify-center font-bold text-xl">M</div>
          <h1 className="text-lg font-extrabold uppercase tracking-[0.4em] hidden sm:block">Monochrome</h1>
        </div>
        
        <nav className="hidden md:flex gap-12 text-xs font-bold uppercase tracking-widest">
          {['Expertise', 'Portfolio', 'Philosophy', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors relative group py-2">
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <button 
          className="md:hidden p-2 border border-neutral-800"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="fixed inset-0 z-40 bg-black pt-24 px-8 flex flex-col gap-8 text-2xl font-black uppercase"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {['Expertise', 'Portfolio', 'Philosophy', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="border-b-2 border-neutral-800 pb-4 flex justify-between items-center">
                {item}
                <ArrowRight />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layout Grid */}
      <main className="pt-28 flex flex-col lg:flex-row">
        <div className="flex-1 overflow-hidden">
          
          {/* Section 1: Hero */}
          <motion.section 
            id="hero" 
            className="border-2 border-neutral-800 m-4 md:m-8 p-12 md:p-32 flex flex-col justify-center min-h-[70vh] bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <div className="max-w-4xl">
              <motion.span 
                className="text-xs md:text-sm font-bold tracking-[0.5em] text-neutral-500 uppercase mb-8 block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                EST. MMXXIV / System.Node
              </motion.span>
              <motion.h2 
                className="text-6xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter mb-12"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 1 }}
              >
                Digital <br />
                <span className="text-neutral-600 hover:text-white transition-colors duration-1000">Minimalism</span>
              </motion.h2>
              <motion.p 
                className="text-lg md:text-2xl font-light text-neutral-400 max-w-2xl leading-relaxed mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Engineering high-fidelity web experiences through strict architectural principles and radical aesthetic restraint.
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <button className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-sm hover:invert transition-all flex items-center gap-2">
                  Initiate Project <ArrowRight size={16} />
                </button>
                <button className="px-10 py-5 border-2 border-neutral-800 font-bold uppercase tracking-widest text-sm hover:border-white transition-all">
                  Archived Logs
                </button>
              </motion.div>
            </div>
          </motion.section>

          {/* Section 2: Expertise */}
          <Section id="expertise" title="Core Expertise">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border-2 border-neutral-800 overflow-hidden"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              <Card 
                subtitle="Engine 01"
                title="Frontend Rigor"
                content="Building scalable React architectures with TypeScript. No technical debt, only precision-engineered solutions."
              />
              <Card 
                subtitle="Engine 02"
                title="Visual Silence"
                content="Design systems rooted in the Swiss style. We prioritize whitespace, typography, and functional clarity."
              />
              <Card 
                subtitle="Engine 03"
                title="Generative AI"
                content="Integrating Large Language Models into workflows to augment human creativity with machine intelligence."
              />
              <Card 
                subtitle="Engine 04"
                title="Data Sculpting"
                content="Visualizing complex datasets through custom D3.js and Recharts implementations for clear decision making."
              />
              <Card 
                subtitle="Engine 05"
                title="Performance"
                content="Optimization at the byte level. Zero-latency transitions and high-performance server-side execution."
              />
              <Card 
                subtitle="Engine 06"
                title="Identity"
                content="Conceptualizing brand experiences that thrive in high-contrast environments and maintain authority."
              />
            </motion.div>
          </Section>

          {/* Section 3: Selected Works */}
          <Section id="portfolio" title="Selected Works">
            <motion.div 
              className="space-y-16"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              {[1, 2, 3].map((item) => (
                <motion.div 
                  key={item} 
                  variants={fadeInUp as Variants}
                  className="group relative border-2 border-neutral-900 overflow-hidden bg-neutral-950 p-6 md:p-12 hover:border-neutral-500 transition-all duration-700"
                >
                  <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/2 aspect-video bg-neutral-900 border-2 border-neutral-800 grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden relative">
                       <img src={`https://picsum.photos/seed/${item+20}/800/450`} alt="Project" className="object-cover w-full h-full opacity-50 group-hover:scale-105 transition-transform duration-1000" />
                       <div className="absolute inset-0 border-[20px] border-black/50 group-hover:border-transparent transition-all"></div>
                    </div>
                    <div className="w-full md:w-1/2">
                      <div className="text-xs font-mono text-neutral-600 mb-4">LOG_00{item} / 2024</div>
                      <h3 className="text-4xl font-black uppercase mb-6 tracking-tight">Project Sigma-{item}</h3>
                      <p className="text-neutral-400 mb-8 leading-relaxed">
                        A comprehensive digital ecosystem developed for high-end boutique consultancy. Featured in several design archives for its uncompromising focus on typographic hierarchy.
                      </p>
                      <button className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs border-b-2 border-white pb-1 hover:gap-4 transition-all">
                        View Specification <ExternalLink size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Section>

          {/* Section 4: Philosophy */}
          <Section id="philosophy" title="Philosophy">
            <div className="max-w-3xl py-12">
              <motion.h3 
                className="text-5xl md:text-7xl font-black uppercase mb-12 italic leading-tight"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                "Truth in <br /> Monochrome"
              </motion.h3>
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-12 text-neutral-400 leading-relaxed text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <p>
                  We believe that color often serves as a distraction from structural flaws. By stripping away the spectrum, we force the focus onto layout, typography, and core functionality.
                </p>
                <p>
                  In a world of increasing digital noise, monochrome is a statement of confidence. It demands attention not through volume, but through clarity and contrast.
                </p>
              </motion.div>
              <div className="mt-16 h-px bg-neutral-800 w-full relative">
                <motion.div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-6 text-xs font-bold uppercase tracking-[0.5em]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  System Divider
                </motion.div>
              </div>
            </div>
          </Section>

          {/* Section 5: Contact */}
          <Section id="contact" title="Connect">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-4xl font-black uppercase mb-8">Establish a <br /> Connection</h3>
                <p className="text-neutral-500 mb-12">Secure inquiries only. Our response protocols average 24-48 hours within standard operating parameters.</p>
                
                <div className="space-y-6">
                  <div className="border-l-2 border-white pl-6">
                    <div className="text-xs text-neutral-600 uppercase font-bold tracking-widest mb-1">Satellite Link</div>
                    <div className="text-xl font-bold">hq@monochrome.node</div>
                  </div>
                  <div className="border-l-2 border-white pl-6">
                    <div className="text-xs text-neutral-600 uppercase font-bold tracking-widest mb-1">Terminal</div>
                    <div className="text-xl font-bold">+00 128 449 01</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.form 
                className="space-y-8 p-10 bg-neutral-950 border border-neutral-900" 
                onSubmit={(e) => e.preventDefault()}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-neutral-600 mb-2">Identifier</label>
                  <input type="text" className="w-full bg-black border-2 border-neutral-800 p-4 focus:border-white outline-none transition-colors" placeholder="Full Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-neutral-600 mb-2">Protocol Link</label>
                  <input type="email" className="w-full bg-black border-2 border-neutral-800 p-4 focus:border-white outline-none transition-colors" placeholder="Email Address" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-neutral-600 mb-2">Message Payload</label>
                  <textarea rows={4} className="w-full bg-black border-2 border-neutral-800 p-4 focus:border-white outline-none transition-colors" placeholder="Describe your inquiry..."></textarea>
                </div>
                <button className="w-full py-5 border-2 border-white bg-white text-black font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all">
                  Execute Transmission
                </button>
              </motion.form>
            </div>
          </Section>

        </div>

        {/* Sidebar */}
        <Sidebar />
      </main>

      {/* Footer */}
      <motion.footer 
        className="border-2 border-neutral-800 m-4 md:m-8 p-12 bg-neutral-950"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <div className="text-3xl font-black uppercase tracking-tighter mb-4 italic">Monochrome.</div>
            <p className="text-neutral-600 text-sm max-w-sm">
              Design is intelligence made visible. Logic is beauty made functional.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-24">
            <div>
              <h5 className="text-xs font-bold uppercase text-white mb-6">Resources</h5>
              <ul className="space-y-3 text-neutral-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Styleguide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Manifesto</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase text-white mb-6">Social</h5>
              <ul className="space-y-3 text-neutral-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Twitter (X)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-700">
          <div>&copy; 2024 MONOCHROME SYSTEMS. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Encryption</a>
            <a href="#" className="hover:text-white transition-colors">Usage Terms</a>
            <a href="#" className="hover:text-white transition-colors">Node Status: Good</a>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
