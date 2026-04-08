import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Code, ExternalLink, Code2, Cpu } from 'lucide-react';

export function ProjectScene({ title, description, techStack, accentColor, index }) {
  const containerRef = useRef(null);
  
  // Parallax and fade effect based on scroll position inside this scene
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({ 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    });
    setDimensions({
      width: rect.width,
      height: rect.height
    });
  };

  // Dynamic glow tracking cursor
  const glowStyle = {
    background: `radial-gradient(circle 800px at ${mousePosition.x}px ${mousePosition.y}px, ${accentColor}0A, transparent 50%)`
  };

  const rotateX = mousePosition.y ? (mousePosition.y - dimensions.height / 2) / -40 : 0;
  const rotateY = mousePosition.x ? (mousePosition.x - dimensions.width / 2) / 40 : 0;

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex items-center justify-center p-8 lg:p-12 rounded-3xl bg-white/4 backdrop-blur-3xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)] hover:-translate-y-2 hover:border-white/20 transition-all duration-500 overflow-hidden group"
    >
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
      />

      {/* Background Interactive Glow */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ease-out"
        style={{ 
          background: `radial-gradient(circle 600px at ${mousePosition.x}px ${mousePosition.y}px, ${accentColor}10, transparent 40%)`,
          opacity: isHovered ? 1 : 0 
        }}
      />
      
      {/* Base Project Tint - Breathing Animation */}
      <motion.div 
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none"
        style={{ background: `radial-gradient(circle at top right, ${accentColor}50, transparent 60%)` }}
      />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content Column */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            className="inline-flex items-center space-x-3 border border-white/10 bg-white/5 rounded-full px-4 py-2 text-xs tracking-widest uppercase text-neutral-400 backdrop-blur-md shadow-lg"
          >
            <span 
              className="w-2 h-2 rounded-full animate-pulse" 
              style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} 
            />
            <span>Project {String(index + 1).padStart(2, '0')}</span>
          </motion.div>
          
          <h2 
            className="text-4xl lg:text-5xl font-extrabold tracking-tight transition-all duration-500 bg-clip-text text-transparent bg-linear-to-r from-blue-100 via-purple-200 to-pink-200" 
            style={{ filter: isHovered ? `drop-shadow(0 0 20px ${accentColor}80)` : `drop-shadow(0 0 10px ${accentColor}40)` }}
          >
            {title}
          </h2>
          
          <p className="text-lg text-neutral-300 font-light leading-relaxed max-w-lg mt-2">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-2 pt-4">
            {techStack.map((tech, i) => (
              <motion.span 
                key={i}
                whileHover={{ scale: 1.05, backgroundColor: `${accentColor}30`, borderColor: `${accentColor}80`, boxShadow: `0 0 15px ${accentColor}50` }}
                className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold tracking-wide text-neutral-200 transition-all backdrop-blur-md cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
          
          <div className="flex items-center justify-start gap-4 pt-8">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${accentColor}90` }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden flex items-center gap-2 px-7 py-3.5 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold tracking-wide transition-all group/btn"
            >
              {/* Animated Shine Effect */}
              <div className="absolute inset-0 -translate-x-[150%] group-hover/btn:translate-x-[150%] bg-linear-to-r from-transparent via-white/30 to-transparent skew-x-12 transition-transform duration-1000 ease-in-out" />
              <span className="relative z-10">View Project</span>
              <ExternalLink className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.05, border: `1px solid ${accentColor}`, backgroundColor: `${accentColor}20`, boxShadow: `inset 0 0 20px ${accentColor}30` }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white transition-all text-sm font-semibold tracking-wide"
            >
              <Code className="w-4 h-4" />
              <span>Source</span>
            </motion.button>
          </div>
        </div>

        {/* Right Perspective Interactive Element */}
        <div className="relative h-75 lg:h-100 w-full flex items-center justify-center perspective-distant">
          <motion.div
            animate={{ rotateX, rotateY }}
            transition={{ type: "spring", stiffness: 75, damping: 15 }}
            className="relative w-full max-w-lg h-4/5 rounded-2xl border border-white/10 bg-white/2 backdrop-blur-3xl overflow-hidden flex flex-col transition-all duration-500"
            style={{ 
              boxShadow: isHovered ? `0 30px 60px -15px ${accentColor}40, inset 0 0 30px ${accentColor}20` : '0 20px 40px -20px rgba(0,0,0,0.8), inset 0 0 0 transparent',
              borderColor: isHovered ? `${accentColor}50` : 'rgba(255,255,255,0.1)'
            }}
          >
            {/* Header Mockup */}
            <div className="h-12 border-b border-white/10 flex items-center px-4 gap-2 bg-white/5 backdrop-blur-3xl relative z-20">
              <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
              <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
              <div className="flex-1 flex justify-center text-xs font-mono text-neutral-500 tracking-wider">~/project_execute</div>
            </div>
            
            {/* Content Body */}
            <div className="flex-1 p-6 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-white/5 to-transparent">
              <AnimatePresence mode="wait">
                {isHovered ? (
                  <motion.div
                    key="animating-code"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 p-6 flex flex-col gap-4 font-mono text-sm"
                  >
                    <div className="flex items-center gap-3 mb-4">
                       <Code2 className="w-5 h-5 animate-pulse" style={{ color: accentColor }} />
                       <span style={{ color: accentColor }}>Deploying dynamic blocks...</span>
                    </div>
                    
                    {/* Simulated Executing Steps */}
                    {[80, 50, 95, 40, 70, 60, 85].map((width, i) => (
                      <div key={`code-line-${i}`} className="flex items-center gap-3">
                        <span className="text-neutral-600 w-4">{i + 1}</span>
                        <motion.div 
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: `${width}%`, opacity: 1 }}
                          transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                          className="h-2 rounded-full"
                          style={{ backgroundColor: `${accentColor}${90 - (i*10)}` }} // Fading color tails
                        />
                      </div>
                    ))}
                    
                    {/* Scanning laser effect */}
                    <motion.div
                       animate={{ top: ["0%", "100%", "0%"] }}
                       transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                       className="absolute left-0 right-0 h-24 blur-xl pointer-events-none z-10"
                       style={{ background: `linear-gradient(to bottom, transparent, ${accentColor}30, transparent)` }}
                    />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {/* Abstract Core Element */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.05, 1],
                        rotate: [0, 180, 360]
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-40 h-40 border border-white/10 rounded-full flex items-center justify-center relative"
                    >
                      <Cpu className="w-8 h-8 text-neutral-600 absolute" />
                      <motion.div 
                        animate={{ scale: [1, 0.8, 1], rotate: [360, 180, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="w-24 h-24 border border-dashed border-white/20 rounded-full flex items-center justify-center backdrop-blur-md" 
                        style={{ borderColor: `${accentColor}50` }}
                      >
                         <div className="w-8 h-8 rounded-full" style={{ backgroundColor: `${accentColor}20`, boxShadow: `0 0 20px ${accentColor}40` }} />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
