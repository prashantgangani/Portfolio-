import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const TOTAL_FRAMES = 34;

export function Hero({ loaded, imageUrls }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const requestRef = useRef();
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(TOTAL_FRAMES - 1);
  const isHoveringRef = useRef(false);
  const isIntroFinishedRef = useRef(false);

  // Animation Loop Update
  function updateAnimation() {
    if (!isIntroFinishedRef.current) {
      // Intro Animation: smoothly transition backwards from frame 38 to 0 (s(1).png)
      currentFrameRef.current -= 0.08; // Slowed down from 0.6 to 0.15 for a longer duration
      if (currentFrameRef.current <= 0) {
        currentFrameRef.current = 0;
        targetFrameRef.current = 0;
        isIntroFinishedRef.current = true;
      }
    } else {
      // Normal Mouse Tracking Animation
      if (!isHoveringRef.current) {
        targetFrameRef.current = 0;
      }

      // Smoothly interpolate current frame to target frame ONLY when hovering
      const diff = targetFrameRef.current - currentFrameRef.current;

      currentFrameRef.current += diff * 0.1;
      
      // Normalize current frame just in case
      if (currentFrameRef.current < 0) currentFrameRef.current = 0;
      else if (currentFrameRef.current >= TOTAL_FRAMES - 1) currentFrameRef.current = TOTAL_FRAMES - 1;
    }

    const frameIndex = Math.floor(currentFrameRef.current);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const images = imagesRef.current;

    if (canvas && ctx && images[frameIndex]) {
      // Clear and draw image
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const img = images[frameIndex];
      
      const imgRatio = img.width / img.height;
      const canvasRatio = canvas.width / canvas.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgRatio > canvasRatio) {
        drawHeight = canvas.height;
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }

    requestRef.current = requestAnimationFrame(updateAnimation);
  }

  // Load images into memory
  useEffect(() => {
    if (!loaded) return;
    
    const loadedImages = imageUrls.map(url => {
      const img = new Image();
      img.src = url;
      return img;
    });
    imagesRef.current = loadedImages;
    
    if (loadedImages.length === TOTAL_FRAMES) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      requestRef.current = requestAnimationFrame(updateAnimation);
    }
    
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, imageUrls]);

  // Handle Resize & Global Mouse Tracking
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && containerRef.current) {
        canvasRef.current.width = containerRef.current.clientWidth;
        canvasRef.current.height = containerRef.current.clientHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleGlobalMouseLeave = (e) => {
      // If moving out to the window chrome (url bar) or completely off screen
      if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= window.innerWidth || e.clientY >= window.innerHeight) {
        isHoveringRef.current = false;
      }
    };
    document.addEventListener('mouseleave', handleGlobalMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mouseleave', handleGlobalMouseLeave);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    // If mouse moves inside, ensure we are tracking hover state 
    // even if the initial onMouseEnter was missed on page load
    isHoveringRef.current = true;

    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = x / rect.width;
    
    targetFrameRef.current = percentage * (TOTAL_FRAMES - 1);
  };

  const handleMouseEnter = () => {
    isHoveringRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden flex items-center bg-black"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Image Sequence Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none w-full h-full object-cover opacity-60"
      />

      {/* Soft gradient overlay specifically for text readability */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-black/90 via-black/40 to-transparent" />

      {/* Content Overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2">
        {/* Left Side (Text content) */}
        <div className="flex flex-col justify-center max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl">
              Engineering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">the future.</span>
            </h1>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-white mb-10 leading-relaxed font-normal drop-shadow-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            I build highly interactive, performant, and premium digital experiences that feel alive.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <a href="#projects" className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-neutral-200 transition-colors">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-4 bg-transparent border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right side is intentionally empty to let the character show through */}
        <div className="hidden md:block pointer-events-none" />
      </div>

      {/* Subtle bottom gradient to blend with next section */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
    </section>
  );
}
