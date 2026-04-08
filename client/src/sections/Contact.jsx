import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Code2, Briefcase, Mail, Globe } from 'lucide-react';
import { ConnectionPanel } from '../components/ConnectionPanel';
import { AnimatedIcon } from '../components/AnimatedIcon';

export function Contact() {
  const containerRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  // Parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  
  // Custom cursor light follow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <section 
      id="contact" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#02000A] text-white flex flex-col justify-between overflow-hidden"
    >
      {/* Dynamic Background System */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-[#0f0826]/30 to-[#02000A] opacity-60" />
        
        {/* Floating Particles/Stars */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-20 transition-opacity duration-1000" />
      </motion.div>

      {/* Mouse Follow Light */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none z-0 opacity-30 mix-blend-screen"
        style={{ 
          background: 'radial-gradient(circle at center, rgba(168,85,247,0.15) 0%, rgba(59,130,246,0.05) 40%, transparent 70%)',
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col justify-center items-center px-4 md:px-10 pb-32 pt-24 min-h-[80vh]">
        
        {/* Cinematic Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16 max-w-4xl"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(0)", willChange: "transform" }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-300 to-pink-400 drop-shadow-[0_0_25px_rgba(168,85,247,0.4)] pb-2">
              Let's create something extraordinary.
            </h2>
          </motion.div>
          <p className="text-lg md:text-2xl text-neutral-400 font-light tracking-wide max-w-2xl mx-auto">
            I'm open to building impactful ideas, systems, and experiences.
          </p>
        </motion.div>

        {/* Central Interaction Zone */}
        <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 lg:gap-24 relative mt-4">
          
          {/* Character Integration (Left Node) */}
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
             className="relative z-30 pointer-events-none hidden lg:block"
          >
            {/* Soft glow behind character */}
            <div className="absolute inset-0 bg-linear-to-t from-purple-600/30 via-blue-600/10 to-transparent blur-[80px] rounded-full" />
            <motion.img 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              src="/project/contact.png" 
              alt="System Observer" 
              className="w-[350px] lg:w-[450px] xl:w-[500px] object-contain filter drop-shadow-[0_-5px_30px_rgba(59,130,246,0.3)] brightness-90 relative z-10"
            />
          </motion.div>

          {/* Connection Panel (Right Node) */}
          <div className="flex flex-col items-center w-full lg:w-auto relative z-20 flex-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
              className="w-full relative"
            >
              <ConnectionPanel isInteracting={isInteracting} setIsInteracting={setIsInteracting} />
            </motion.div>

            {/* Social Connect Modes */}
            <motion.div 
              className="flex items-center justify-center gap-8 mt-12 w-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <AnimatedIcon icon={Code2} label="GitHub" href="https://github.com" />
              <AnimatedIcon icon={Briefcase} label="LinkedIn" href="https://linkedin.com" />
              <AnimatedIcon icon={Mail} label="Email" href="mailto:hello@example.com" />
              <AnimatedIcon icon={Globe} label="Twitter / X" href="https://twitter.com" />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-40 w-full border-t border-white/5 bg-black/40 backdrop-blur-md py-6 px-4 md:px-12 flex flex-col md:flex-row items-center justify-between font-mono text-xs text-neutral-500 uppercase tracking-widest gap-4">
        <div className="flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
           <span>System Online // Tokyo, JP</span>
        </div>
        <p className="flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-default">
           <span>Designed & Built by JOYBOY</span>
           <span className="text-purple-500 mx-1">/</span>
           <span>React · Framer · Vite</span>
        </p>
        <p>© {new Date().getFullYear()} ALL RIGHTS RESERVED.</p>
      </footer>
    </section>
  );
}
