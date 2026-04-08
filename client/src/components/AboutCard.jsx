import React from 'react';
import { motion } from 'framer-motion';

export function AboutCard({ title, description, icon, align = 'left', delay = 0, onMouseEnter, onMouseLeave }) {
  // Determine text alignment based on the side it's placed on desktop
  const isLeft = align === 'left';

  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`flex flex-col p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 
                  hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(138,43,226,0.15)] 
                  hover:border-purple-500/30 transition-all duration-300 group
                  ${isLeft ? 'lg:items-end lg:text-right items-start text-left' : 'items-start text-left'}`}
    >
      <div className="text-purple-400 mb-3 group-hover:text-purple-300 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-1 tracking-wide">{title}</h3>
      <p className="text-sm text-neutral-400 font-light">{description}</p>
    </motion.div>
  );
}
