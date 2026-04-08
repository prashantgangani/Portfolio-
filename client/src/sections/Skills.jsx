import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';
import { Server, Sparkles, Layout, Database, CloudCog, Network } from 'lucide-react';
import { SkillPanel } from '../components/SkillPanel';

const skillsData = [
  {
    id: 'backend',
    title: 'Backend',
    icon: <Server className="w-6 h-6" />,
    tools: 'Node.js, Express, Python, Go',
    description: 'Building robust, scalable APIs and resilient microservices architectures.',
    colorTheme: '#3b82f6', // Blue
    pos: { x: 50, y: 15 }
  },
  {
    id: 'ai',
    title: 'AI / ML',
    icon: <Sparkles className="w-6 h-6" />,
    tools: 'TensorFlow, OpenAI, PyTorch',
    description: 'Integrating LLMs, neural networks, and predictive models into applications.',
    colorTheme: '#a855f7', // Purple
    pos: { x: 15, y: 30 }
  },
  {
    id: 'sysdesign',
    title: 'System Design',
    icon: <Network className="w-6 h-6" />,
    tools: 'Architecture, Distributed Systems',
    description: 'Designing fault-tolerant, highly available and globally distributed workloads.',
    colorTheme: '#10b981', // Emerald
    pos: { x: 85, y: 30 }
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: <Layout className="w-6 h-6" />,
    tools: 'React, Next.js, Framer Motion',
    description: 'Crafting fluid, interactive, and spatial user interfaces with extreme polish.',
    colorTheme: '#06b6d4', // Cyan
    pos: { x: 15, y: 70 }
  },
  {
    id: 'database',
    title: 'Database',
    icon: <Database className="w-6 h-6" />,
    tools: 'PostgreSQL, MongoDB, Redis',
    description: 'Designing optimized schemas, fast caching layers, and deep data pipelines.',
    colorTheme: '#6366f1', // Indigo
    pos: { x: 85, y: 70 }
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: <CloudCog className="w-6 h-6" />,
    tools: 'Docker, CI/CD, Kubernetes, AWS',
    description: 'Automating zero-downtime deployments and infrastructure scaling.',
    colorTheme: '#ec4899', // Pink
    pos: { x: 50, y: 85 }
  }
];

// Connection lines dictionary representing connections between nodes
const connections = [
  { from: 'core', to: 'backend' },
  { from: 'core', to: 'ai' },
  { from: 'core', to: 'sysdesign' },
  { from: 'core', to: 'frontend' },
  { from: 'core', to: 'database' },
  { from: 'core', to: 'devops' },
  { from: 'ai', to: 'backend' },
  { from: 'sysdesign', to: 'backend' },
  { from: 'ai', to: 'frontend' },
  { from: 'sysdesign', to: 'database' },
  { from: 'frontend', to: 'devops' },
  { from: 'database', to: 'devops' }
];

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const containerRef = useRef(null);

  // Subtle Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    // Normalize coordinates from -1 to 1 based on center of container
    const x = ((e.clientX - left) / width - 0.5) * 2;
    const y = ((e.clientY - top) / height - 0.5) * 2;
    mouseX.set(x * 15); // max 15px shift
    mouseY.set(y * 15);
  };

  return (
    <section 
      id="skills" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[120vh] bg-[url('/project/skills.png')] bg-cover bg-center bg-no-repeat text-white flex flex-col items-center justify-center overflow-hidden py-24"
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />
        
      {/* Fade to black at top to seamlessly connect with About section */}
      <div className="absolute top-0 left-0 w-full h-40 bg-linear-to-b from-black to-transparent z-0 pointer-events-none" />

      {/* Fade to black at bottom to seamlessly connect with Projects section */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-black to-transparent z-0 pointer-events-none" />

      {/* Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative w-full max-w-4xl mx-auto text-center z-20 pt-4">
        <h2 className="text-xl md:text-3xl font-extrabold tracking-[0.2em] text-white/70 uppercase mb-4">Capability Dashboard</h2>
        <div className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent w-full max-w-lg mx-auto" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 perspective-1000 z-10 flex-1 -mt-10 lg:-mt-20">

        {/* --- DESKTOP SYSTEM LAYOUT --- */}
        <motion.div 
          className="hidden lg:block relative w-full h-[900px]"
          style={{ x: mouseX, y: mouseY, transition: "transform 0.1s ease-out" }}
        >
          
          {/* SVG Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {connections.map((conn, i) => {
              const startNode = conn.from === 'core' ? { x: 50, y: 50 } : skillsData.find(s => s.id === conn.from).pos;
              const endNode = conn.to === 'core' ? { x: 50, y: 50 } : skillsData.find(s => s.id === conn.to).pos;
              
              // Only highlight active connections
              let isActive = false;
              if (hoveredSkill) {
                isActive = conn.from === hoveredSkill || conn.to === hoveredSkill || (hoveredSkill === 'core' && (conn.from === 'core' || conn.to === 'core'));
              } else {
                // If nothing hovered, highlight all faintly
                isActive = true;
              }

              return (
                <motion.line
                  key={i}
                  x1={`${startNode.x}%`} y1={`${startNode.y}%`}
                  x2={`${endNode.x}%`} y2={`${endNode.y}%`}
                  stroke="url(#line-grad)"
                  strokeWidth={isActive && hoveredSkill ? "2" : "1"}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: isActive && hoveredSkill ? 0.8 : 0.2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.1, ease: "easeInOut" }}
                />
              );
            })}

            {/* Pulsing dots traversing the lines randomly */}
            {connections.map((conn, i) => {
              const startNode = conn.from === 'core' ? { x: 50, y: 50 } : skillsData.find(s => s.id === conn.from).pos;
              const endNode = conn.to === 'core' ? { x: 50, y: 50 } : skillsData.find(s => s.id === conn.to).pos;

              return (
                 <motion.circle
                    key={`dot-${i}`}
                    r="3"
                    fill="#3b82f6"
                    className="mix-blend-screen"
                    initial={{ cx: `${startNode.x}%`, cy: `${startNode.y}%`, opacity: 0 }}
                    animate={{ 
                       cx: [`${startNode.x}%`, `${endNode.x}%`], 
                       cy: [`${startNode.y}%`, `${endNode.y}%`],
                       opacity: [0, 0.8, 0]
                    }}
                    transition={{
                       duration: 3,
                       repeat: Infinity,
                       repeatType: "loop",
                       delay: i * 0.4,
                       ease: "easeInOut"
                    }}
                 />
              )
            })}
          </svg>

          {/* Central Core Identity Element */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center pointer-events-auto"
            onMouseEnter={() => setHoveredSkill('core')}
            onMouseLeave={() => setHoveredSkill(null)}
            animate={{
              scale: hoveredSkill === 'core' ? 1.05 : [1, 1.02, 1],
              opacity: (hoveredSkill && hoveredSkill !== 'core') ? 0.5 : 1,
              filter: (hoveredSkill && hoveredSkill !== 'core') ? 'blur(2px)' : 'blur(0px)'
            }}
            transition={{
              scale: { repeat: hoveredSkill === 'core' ? 0 : Infinity, duration: 4, ease: "easeInOut" },
              default: { duration: 0.3 }
            }}
          >
            {/* Core Orb */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <motion.div 
                className="absolute inset-0 rounded-full border border-blue-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <motion.div 
                className="absolute inset-2 rounded-full border border-purple-500/30 border-dashed"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-4 rounded-full bg-[#06020D] bg-linear-to-tr from-blue-600/20 to-purple-600/20 border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.3)] flex flex-col items-center justify-center p-6 text-center group cursor-pointer">
                <span className="text-xs font-bold tracking-[0.3em] text-blue-300 uppercase mb-1 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">Core</span>
                <Sparkles className="w-5 h-5 text-purple-300 opacity-80" />
              </div>
            </div>
            
            <div className="absolute top-[110%] w-64 text-center mt-2 pointer-events-none">
              <p className="text-sm text-neutral-300 font-light tracking-wide bg-black/40 backdrop-blur-lg px-4 py-2 border border-white/5 rounded-full inline-block">
                Building intelligent, scalable systems
              </p>
            </div>
          </motion.div>

          {/* Skill Panels */}
          {skillsData.map((skill) => (
            <SkillPanel
              key={skill.id}
              {...skill}
              isHovered={hoveredSkill === skill.id}
              isFaded={hoveredSkill !== null && hoveredSkill !== skill.id}
              onHover={() => setHoveredSkill(skill.id)}
              onLeave={() => setHoveredSkill(null)}
              positionContainerClasses="absolute"
              style={{
                left: `${skill.pos.x}%`,
                top: `${skill.pos.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            />
          ))}

        </motion.div>

        {/* --- MOBILE LIST LAYOUT --- */}
        <div className="flex flex-col gap-6 lg:hidden relative z-10 w-full mt-24">
          <div className="flex flex-col items-center mb-8 border border-blue-500/20 bg-blue-900/10 backdrop-blur-xl p-8 rounded-3xl shadow-[0_0_30px_rgba(59,130,246,0.1)]">
             <div className="w-12 h-12 rounded-full border border-purple-500/50 flex items-center justify-center mb-4 animate-pulse">
               <Sparkles className="w-5 h-5 text-purple-400" />
             </div>
             <p className="text-center text-sm tracking-widest text-blue-200 uppercase font-bold mb-2">Core Identity</p>
             <p className="text-center text-neutral-300 font-light">Building intelligent, scalable systems</p>
          </div>

          {skillsData.map((skill) => (
            <SkillPanel
              key={skill.id}
              {...skill}
              isHovered={hoveredSkill === skill.id}
              isFaded={hoveredSkill !== null && hoveredSkill !== skill.id}
              onHover={() => setHoveredSkill(skill.id)}
              onLeave={() => setHoveredSkill(null)}
              positionContainerClasses="relative w-full"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
