import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AboutCard } from '../components/AboutCard';
import { Brain, Server, Zap, Puzzle, Network, Layers } from 'lucide-react';

const imageMap = {
  topLeft: "/about/top-left.png",
  left: "/about/left.png",
  bottomLeft: "/about/bottom-left.png",
  topRight: "/about/top-right.png",
  right: "/about/right.png",
  bottomRight: "/about/bottom-right.png",
  default: "/about/straight.png"
};

const leftCards = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI Systems",
    description: "Building intelligent solutions",
    direction: "topLeft"
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: "Backend Engineering",
    description: "Scalable APIs & systems",
    direction: "left"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Performance",
    description: "Optimized and efficient apps",
    direction: "bottomLeft"
  }
];

const rightCards = [
  {
    icon: <Puzzle className="w-8 h-8" />,
    title: "Problem Solving",
    description: "Breaking down complex logic",
    direction: "topRight"
  },
  {
    icon: <Network className="w-8 h-8" />,
    title: "Scalable Architecture",
    description: "Designing for growth",
    direction: "right"
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "System Design",
    description: "Robust infrastructure planning",
    direction: "bottomRight"
  }
];

export function About() {
  const [currentImage, setCurrentImage] = useState(imageMap.default);
  const hoverTimeoutRef = useRef(null);

  // Preload images to prevent flicker
  useEffect(() => {
    Object.values(imageMap).forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const handleMouseEnter = (direction) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setCurrentImage(imageMap[direction] || imageMap.default);
    }, 100); // 100ms delay to prevent rapid flickering
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setCurrentImage(imageMap.default);
    }, 150); // Slightly longer delay on leave for smoother interaction
  };

  return (
    <section 
      id="about" 
      className="relative min-h-screen bg-linear-to-b from-black via-[#0a0514] to-black text-white px-6 py-24 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle background deep blue/purple glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10">
        
        <div className="text-center mb-5 md:mb-1">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            About <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto font-light"
          >
            Bridging the gap between engineering and design with a focus on scalable architecture and performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-center">
          
          {/* Left Column */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {leftCards.map((card, idx) => (
              <AboutCard
                key={`left-${idx}`}
                {...card}
                align="left"
                delay={0.2 + idx * 0.15}
                onMouseEnter={() => handleMouseEnter(card.direction)}
                onMouseLeave={handleMouseLeave}
              />
            ))}
          </div>

          {/* Center Column - Image */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center items-center order-1 lg:order-2 relative px-4"
          >
            <div className="relative w-95 h-120 md:w-120 md:h-150 lg:w-137.5 lg:h-162.5">
              {/* Soft glow behind character */}
              <div className="absolute inset-0 bg-linear-to-t from-purple-500/20 to-blue-500/10 blur-3xl rounded-full" />
              
              {/* Image with smooth crossfade transition */}
              <AnimatePresence mode="popLayout">
                <motion.img 
                  key={currentImage}
                  src={currentImage}
                  alt="Profile" 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={`absolute inset-0 z-10 w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-transform duration-300 ${
                    currentImage === imageMap.default ? 'scale-110' : 'scale-100'
                  }`}
                />
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="flex flex-col gap-6 order-3 lg:order-3">
            {rightCards.map((card, idx) => (
              <AboutCard
                key={`right-${idx}`}
                {...card}
                align="right"
                delay={0.2 + idx * 0.15}
                onMouseEnter={() => handleMouseEnter(card.direction)}
                onMouseLeave={handleMouseLeave}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
