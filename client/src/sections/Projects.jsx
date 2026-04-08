import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ProjectScene } from '../components/ProjectScene';

const projectsData = [
  {
    title: "AI Chatbot",
    description: "An advanced chatbot powered by OpenAI's GPT-4, featuring real-time chat, context-aware responses, and custom AI fine-tuning.",
    techStack: ["Next.js", "OpenAI", "Tailwind CSS"],
    accentColor: "#3b82f6" // Blue
  },
  {
    title: "Quantum Interfaces",
    description: "A next-generation UI toolkit focusing on fluid interactions and abstract mathematical visualizations for spatial computing platforms.",
    techStack: ["React", "WebGL", "Framer Motion"],
    accentColor: "#a855f7" // Purple
  },
  {
    title: "Neural Engine Flow",
    description: "Visualizing complex machine learning workflows by simplifying dynamic tensor operations into scannable, beautifully rendered node-based graphs.",
    techStack: ["Python", "TensorFlow", "React Flow"],
    accentColor: "#10b981" // Emerald
  }
];

export function Projects() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  
  // Creates the horizontal scroll effect based on vertical scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section id="projects" ref={targetRef} className="relative h-[350vh] bg-black text-white">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center bg-[url('/project/bg.png')] bg-cover bg-center bg-no-repeat">
        
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50 z-0" />
        
        {/* Fade to black at top to seamlessly connect with Skills section */}
        <div className="absolute top-0 left-0 w-full h-40 bg-linear-to-b from-black to-transparent z-0 pointer-events-none" />

        {/* Ambient starry/galaxy background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full" />
        </div>

        {/* Section Title */}
        <div className="absolute top-10 w-full text-center z-20">
          <h2 className="text-4xl font-bold tracking-widest text-white">Projects</h2>
        </div>

        {/* Horizontal Scrolling Gallery */}
        <motion.div style={{ x }} className="flex w-max gap-16 md:gap-32 px-[10vw] lg:px-[20vw] z-10 items-center h-full pt-10">
          {projectsData.map((project, index) => (
            <div key={index} className="w-[85vw] md:w-[70vw] lg:w-[900px] shrink-0">
              <ProjectScene index={index} {...project} />
            </div>
          ))}
        </motion.div>

        {/* Foreground Character looking Top-Left */}
        <div className="absolute bottom-0 -right-10 md:right-0 lg:right-[5%] z-50 pointer-events-none">
          <img 
            src="/about/top-left.png" 
            alt="Character Observer" 
            className="w-[280px] md:w-[350px] lg:w-[450px] filter drop-shadow-[0_-10px_25px_rgba(168,85,247,0.3)] object-contain"
          />
        </div>

      </div>
    </section>
  );
}
