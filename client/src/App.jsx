import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useImagePreloader } from './hooks/useImagePreloader';

import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';

const HERO_IMAGES = Array.from({ length: 34 }, (_, i) => 
  `/herox/s (${i + 6}).png`
);

function CustomScrollbar() {
  const { scrollYProgress, scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > window.innerHeight * 0.5) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollY]);

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 90,
    restDelta: 0.001
  });

  return (
    <motion.div 
      className="fixed right-6 bottom-6 md:right-10 md:bottom-10 z-[100] flex items-center justify-center cursor-pointer group"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0.5,
        pointerEvents: isVisible ? 'auto' : 'none'
      }}
      transition={{ duration: 0.4 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full group-hover:bg-purple-500/40 transition-colors duration-300" />
      
      {/* Animated SVG Circle */}
      <svg className="relative w-16 h-16 -rotate-90 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
        <circle
          cx="32"
          cy="32"
          r="28"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
          fill="none"
        />
        <motion.circle
          cx="32"
          cy="32"
          r="28"
          stroke="url(#gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" /> {/* blue-400 */}
            <stop offset="100%" stopColor="#A855F7" /> {/* purple-500 */}
          </linearGradient>
        </defs>
      </svg>
      
      {/* Inner Button & Icon */}
      <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
         <ArrowUp className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}

function ThinScrollbar() {
  const { scrollYProgress, scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > window.innerHeight * 0.5) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollY]);

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 90,
    restDelta: 0.001
  });

  const handlePointerDown = (e) => {
    const startDrag = (moveEvent) => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = documentHeight - windowHeight;
      
      const pointerY = moveEvent.clientY;
      const progress = Math.max(0, Math.min(1, pointerY / windowHeight));
      
      window.scrollTo({
        top: progress * maxScroll,
        behavior: 'auto'
      });
    };

    const stopDrag = () => {
      window.removeEventListener('pointermove', startDrag);
      window.removeEventListener('pointerup', stopDrag);
    };

    window.addEventListener('pointermove', startDrag);
    window.addEventListener('pointerup', stopDrag);
    
    // Jump to the clicked position immediately
    startDrag(e);
  };

  return (
    // Wider hit area (w-4) for easier clicking/dragging, but visually keeping it thin
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
      className="fixed right-0 top-0 w-4 h-full z-[100] hidden md:block cursor-pointer touch-none group"
      onPointerDown={handlePointerDown}
    >
      <div className="absolute right-0 top-0 w-1 h-full bg-white/5 transition-all duration-300 group-hover:w-2 group-hover:bg-white/10">
        <motion.div
          className="w-full bg-linear-to-b from-blue-400 to-purple-600 origin-top absolute top-0 right-0 shadow-[0_0_15px_rgba(168,85,247,0.7)]"
          style={{ 
            scaleY,
            height: '100%',
            borderTopLeftRadius: '4px',
            borderBottomLeftRadius: '4px'
          }}
        />
      </div>
    </motion.div>
  );
}

function SectionWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const { loaded, progress } = useImagePreloader(HERO_IMAGES);

  return (
    <div className="bg-black min-h-[200vh] text-white font-sans selection:bg-white selection:text-black">
      <CustomScrollbar />
      <ThinScrollbar />
      <AnimatePresence>
        {!loaded && <Loader progress={progress} />}
      </AnimatePresence>

      <Navbar />
      
      <main>
        <Hero loaded={loaded} imageUrls={HERO_IMAGES} />
        
        <SectionWrapper>
          <About />
        </SectionWrapper>
        
        <SectionWrapper>
          <Skills />
        </SectionWrapper>
        
        <SectionWrapper>
          <Projects />
        </SectionWrapper>
        
        <SectionWrapper>
          <Contact />
        </SectionWrapper>
      </main>
    </div>
  );
}

export default App;
