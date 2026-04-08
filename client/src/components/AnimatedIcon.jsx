import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function AnimatedIcon({ icon: Icon, href, label }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center group cursor-pointer"
    >
      {/* Outer Glow */}
      <motion.div
        animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1.5 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full"
      />
      
      {/* Container */}
      <motion.div 
        animate={{ 
          rotate: isHovered ? [0, -10, 10, 0] : 0,
          scale: isHovered ? 1.1 : 1 
        }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:bg-white/10 group-hover:border-purple-500/50 transition-colors shadow-[0_0_20px_rgba(0,0,0,0.5)]"
      >
        <Icon className="w-8 h-8 text-neutral-400 group-hover:text-white transition-colors" />
      </motion.div>

      {/* Label Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute top-0 -translate-y-full px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/10 text-xs font-medium tracking-widest uppercase shadow-xl whitespace-nowrap pointer-events-none"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.a>
  );
}