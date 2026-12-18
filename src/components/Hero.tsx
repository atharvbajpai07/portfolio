import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const techTags = ["REACT", "REACT NATIVE", "NEXT.JS", "TYPESCRIPT", "PYTHON"];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center z-10"
      >
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-sm tracking-[0.3em] text-primary mb-4 uppercase"
        >
          React · React Native · Next.js
        </motion.h2>

        <motion.h1 
          className="font-display text-5xl md:text-[96px] text-on-surface font-bold tracking-tighter luminous-text mb-4"
        >
          ATHARV BAJPAI
        </motion.h1>

        <motion.p 
          className="font-display text-lg md:text-2xl text-on-surface-variant font-medium tracking-[0.2em] mb-8 uppercase"
        >
          Lead Frontend Engineer
        </motion.p>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {techTags.map((tag, index) => (
            <motion.span 
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="tech-tag"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <motion.a 
          href="#experience"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary animate-pulse-glow flex items-center gap-2 group mx-auto w-fit no-underline"
        >
          View My Experience
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </motion.a>
      </motion.div>

      {/* Background Decorative Rings (CSS Fallback for WebGL) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-20">
        <div className="absolute inset-0 border border-dashed border-primary/20 rounded-full animate-spin-slow" />
        <div className="absolute inset-[10%] border border-primary/10 rounded-full rotate-45" />
        <div className="absolute inset-[20%] border border-primary/5 rounded-full -rotate-12" />
      </div>
    </section>
  );
};

export default Hero;
