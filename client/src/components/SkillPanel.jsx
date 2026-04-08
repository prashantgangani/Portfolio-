import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function SkillPanel({ 
  title, 
  icon, 
  tools, 
  description, 
  colorTheme, 
  isHovered, 
  onHover, 
  onLeave, 
  isFaded, 
  positionContainerClasses,
  style 
}) {
  return (
    <motion.div
      className={`${positionContainerClasses} flex flex-col items-center justify-center z-10 transition-all duration-300`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      animate={{ 
        opacity: isFaded ? 0.3 : 1,
        filter: isFaded ? 'blur(4px)' : 'blur(0px)',
        scale: isHovered ? 1.05 : 1,
        y: isHovered ? -5 : 0
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        ...style,
        zIndex: isHovered ? 50 : 10
      }}
    >
      <motion.div 
        className="relative group p-5 lg:p-6 rounded-2xl cursor-default border border-white/10 bg-[#06020D] transition-all duration-500 overflow-hidden w-full lg:w-[280px]"
        style={{
          boxShadow: isHovered ? `0 15px 40px -10px ${colorTheme}60, inset 0 0 20px ${colorTheme}20` : '0 10px 30px -15px rgba(0,0,0,0.5)',
          borderColor: isHovered ? `${colorTheme}80` : 'rgba(255,255,255,0.08)'
        }}
      >
        {/* Glow Background inside panel */}
        <div 
          className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: `radial-gradient(circle at center, ${colorTheme}15, transparent 70%)` }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div 
            className="mb-3 p-3 rounded-full border transition-all duration-500"
            style={{ 
              color: isHovered ? colorTheme : '#a3a3a3', 
              borderColor: isHovered ? `${colorTheme}50` : 'transparent',
              backgroundColor: isHovered ? `${colorTheme}10` : 'rgba(255,255,255,0.05)'
            }}
          >
            {icon}
          </div>
          
          <h3 className="text-lg lg:text-xl font-bold tracking-wide text-white mb-1 transition-all duration-300" style={{ textShadow: isHovered ? `0 0 15px ${colorTheme}80` : 'none' }}>
            {title}
          </h3>

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, height: 0, mt: 0 }}
                animate={{ opacity: 1, height: 'auto', mt: 12 }}
                exit={{ opacity: 0, height: 0, mt: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center overflow-hidden"
              >
                <div 
                   className="text-xs font-semibold tracking-wider px-3 py-1 rounded-full mb-3"
                   style={{ color: colorTheme, backgroundColor: `${colorTheme}20`, border: `1px solid ${colorTheme}40` }}
                >
                  {tools}
                </div>
                <p className="text-xs lg:text-sm text-neutral-300 font-light leading-relaxed">{description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
