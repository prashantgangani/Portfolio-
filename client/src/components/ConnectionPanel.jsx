import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ChevronRight, Fingerprint, ArrowLeft } from 'lucide-react';

const INTENT_OPTIONS = [
  { id: 'hire', label: 'Build Together' },
  { id: 'collab', label: 'Collaborate' },
  { id: 'ask', label: 'Ask Something' }
];

export function ConnectionPanel({ isInteracting, setIsInteracting }) {
  const [step, setStep] = useState(0); // 0: intent, 1: message, 2: connecting, 3: success
  const [selectedIntent, setSelectedIntent] = useState('');
  const [message, setMessage] = useState('');

  const handleIntentSelect = (id) => {
    setSelectedIntent(id);
    setIsInteracting(true);
    setTimeout(() => setStep(1), 400); // Small delay for animation
  };

  const handleInitiate = () => {
    if (!message.trim()) return;
    setStep(2); // Connecting...
    
    // Simulate system response
    setTimeout(() => {
      setStep(3); // Success
      setIsInteracting(false);
    }, 2500);
  };

  const handleBack = () => {
    setStep(0);
    setMessage('');
    setIsInteracting(false);
  };

  // Keyboard support for going back
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && step === 1) {
        handleBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step]);

  return (
    <div className="relative w-full max-w-xl mx-auto z-40 perspective-distant">
      <motion.div
        className="relative w-full rounded-3xl p-8 border hover:border-white/20 border-white/5 bg-[#080410]/80 backdrop-blur-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden"
        animate={{
          rotateX: isInteracting ? 0 : 5,
          scale: isInteracting ? 1.02 : 1,
          borderColor: isInteracting ? 'rgba(168, 85, 247, 0.4)' : 'rgba(255,255,255,0.05)',
          boxShadow: isInteracting ? '0 0 80px rgba(168, 85, 247, 0.15), inset 0 0 30px rgba(59, 130, 246, 0.1)' : '0 30px 60px -15px rgba(0,0,0,0.8), inset 0 0 0 transparent'
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Glow behind the grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent opacity-50" />

        {/* Subtle grid background inside panel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] opacity-30 pointer-events-none" />

        {/* Ambient Top Light */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-linear-to-r from-transparent via-purple-500/50 to-transparent" />

        <div className="relative z-10 min-h-[220px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* STEP 0: Select Intent */}
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                <p className="text-sm tracking-widest text-neutral-400 font-mono mb-2 uppercase flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-blue-400" />
                  Select Connection Protocol
                </p>
                <div className="grid grid-cols-1 gap-3">
                  {INTENT_OPTIONS.map((intent) => (
                    <button
                      key={intent.id}
                      onClick={() => handleIntentSelect(intent.id)}
                      className="group relative flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-blue-500/30 transition-all duration-300 overflow-hidden text-left"
                    >
                       <div className="absolute inset-0 w-0 bg-linear-to-r from-blue-500/20 to-transparent group-hover:w-full transition-all duration-500 ease-out" />
                       <span className="relative z-10 text-white font-medium tracking-wide">{intent.label}</span>
                       <ChevronRight className="relative z-10 w-4 h-4 text-neutral-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 1: Enter Message */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 text-xs font-mono text-blue-400 tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    Link established. Transmit payload.
                  </div>
                  <button 
                    onClick={handleBack}
                    className="text-neutral-500 hover:text-white transition-colors p-1 flex items-center justify-center rounded-md hover:bg-white/10"
                    title="Go Back (Esc)"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
                
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setIsInteracting(true)}
                  onBlur={() => setIsInteracting(false)}
                  placeholder="Type your message..."
                  className="flex-1 w-full bg-black/20 border border-white/10 rounded-xl p-4 text-white placeholder-neutral-600 focus:outline-hidden focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all resize-none min-h-[140px] font-light leading-relaxed"
                />
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleInitiate}
                  className="mt-6 w-full relative group overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold tracking-widest py-4 flex items-center justify-center gap-2"
                >
                  <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-white/20 mix-blend-overlay" />
                  <span>Initiate Connection</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </motion.div>
            )}

            {/* STEP 2: Processing / Connecting */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-10 font-mono"
              >
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                   className="w-12 h-12 border-2 border-blue-500/30 border-t-blue-500 rounded-full mb-6"
                 />
                 <TypingText text="Encrypting payload..." delay={0} />
                 <TypingText text="Routing through secure proxies..." delay={800} />
                 <TypingText text="Establishing final link..." delay={1600} />
              </motion.div>
            )}

            {/* STEP 3: Success */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 10, 0] }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className="rounded-full bg-green-500/10 p-4 mb-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Received.</h3>
                <p className="text-neutral-400 font-light">The system will alert me. I'll respond shortly.</p>
                
                <button 
                  onClick={() => { setStep(0); setMessage(''); }}
                  className="mt-8 text-sm font-mono text-neutral-500 hover:text-white transition-colors"
                >
                  [ Initialize new sequence ]
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function TypingText({ text, delay }) {
  const [visibleText, setVisibleText] = useState('');

  React.useEffect(() => {
    let timeout;
    let i = 0;
    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setVisibleText(text.substring(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, delay]);

  return (
    <div className="h-6 text-sm text-blue-400/80 mb-1 flex items-center">
      <span className="mr-2 text-neutral-600">{'>'}</span>
      {visibleText}
      <motion.span 
        animate={{ opacity: [1, 0] }} 
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-2 h-4 bg-blue-400 ml-1 translate-y-[2px]"
      />
    </div>
  );
}