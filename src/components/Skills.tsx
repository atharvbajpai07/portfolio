import React from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const skills = [
  {
    name: "REACT",
    fullName: "React",
    description: "Component-based UI architecture. High-performance rendering.",
    level: 90,
    color: "text-primary",
    borderColor: "border-primary/30",
    top: "30%",
    left: "20%",
    parallaxSpeed: 0.05
  },
  {
    name: "TS",
    fullName: "TypeScript",
    description: "Static typing for enterprise-scale JavaScript applications.",
    level: 85,
    color: "text-tertiary",
    borderColor: "border-tertiary/30",
    top: "70%",
    left: "30%",
    parallaxSpeed: -0.03
  },
  {
    name: "NEXT",
    fullName: "Next.js",
    description: "Server-side rendering, static site generation, API routes.",
    level: 80,
    color: "text-primary",
    borderColor: "border-primary/40",
    top: "20%",
    left: "60%",
    parallaxSpeed: 0.08
  },
  {
    name: "NODE",
    fullName: "Node.js",
    description: "Asynchronous event-driven JavaScript runtime.",
    level: 75,
    color: "text-secondary",
    borderColor: "border-secondary/40",
    top: "65%",
    left: "75%",
    parallaxSpeed: -0.06
  },
  {
    name: "FIRE",
    fullName: "Firebase",
    description: "Backend-as-a-Service, real-time databases.",
    level: 70,
    color: "text-error",
    borderColor: "border-error/40",
    top: "45%",
    left: "10%",
    parallaxSpeed: 0.02
  },
  {
    name: "RN",
    fullName: "React Native",
    description: "Cross-platform iOS and Android apps, shipped to both stores.",
    level: 85,
    color: "text-tertiary",
    borderColor: "border-tertiary/30",
    top: "45%",
    left: "88%",
    parallaxSpeed: 0.04
  },
  {
    name: "PY",
    fullName: "Python",
    description: "Data pipelines and APIs: DLT, Dagster, RabbitMQ, FastAPI.",
    level: 65,
    color: "text-secondary",
    borderColor: "border-secondary/40",
    top: "85%",
    left: "55%",
    parallaxSpeed: -0.04
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-10 overflow-hidden flex flex-col items-center justify-center min-h-screen">
      <div className="text-center z-10 mb-12 md:absolute md:top-24 md:left-1/2 md:-translate-x-1/2 md:mb-0">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          className="font-display text-4xl md:text-6xl text-primary tracking-widest uppercase mix-blend-screen"
        >
          Skills
        </motion.h2>
        <p className="font-mono text-xs text-on-surface-variant mt-4 uppercase tracking-[0.3em]">
          [ Hover a planet ]
        </p>
      </div>

      {/* Galaxy Layout for Desktop */}
      <div className="hidden md:block relative w-full max-w-[1200px] h-[800px]">
        {/* Central Core */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 80px rgba(207,188,255,0.2)", "0 0 120px rgba(207,188,255,0.4)", "0 0 80px rgba(207,188,255,0.2)"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center z-0 backdrop-blur-md"
        >
          <Terminal className="text-primary w-10 h-10" />
        </motion.div>

        {/* Skill Planets */}
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            style={{ top: skill.top, left: skill.left }}
            className="absolute group cursor-pointer z-10"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}
              className={`w-16 h-16 rounded-full bg-surface-bright/20 border ${skill.borderColor} flex items-center justify-center planet-glow relative group-hover:border-primary transition-all duration-300`}
            >
              <div className="absolute inset-[-10px] border border-primary/10 rounded-full group-hover:border-primary/30 transition-all duration-500" />
              <span className={`font-display text-xs font-bold ${skill.color}`}>{skill.name}</span>

              {/* Detail Card */}
              <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 rounded-lg glass-panel opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                <h3 className={`font-display text-lg ${skill.color} mb-2`}>{skill.fullName}</h3>
                <p className="font-mono text-xs text-on-surface-variant mb-3">{skill.description}</p>
                <div className="w-full bg-surface h-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    className="bg-primary h-full"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Grid Layout for Mobile */}
      <div className="grid grid-cols-2 gap-6 md:hidden w-full px-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 rounded-lg flex flex-col items-center text-center gap-4"
          >
            <div className={`w-12 h-12 rounded-full bg-surface-bright/20 border ${skill.borderColor} flex items-center justify-center`}>
              <span className={`font-display text-[10px] font-bold ${skill.color}`}>{skill.name}</span>
            </div>
            <div>
              <h3 className={`font-display text-sm ${skill.color} mb-1`}>{skill.fullName}</h3>
              <p className="font-mono text-[10px] text-on-surface-variant line-clamp-2">{skill.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
