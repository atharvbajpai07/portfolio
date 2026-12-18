import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Route, Network, Wallet, Shield, Briefcase, CheckCircle } from 'lucide-react';

const experiences = [
  {
    role: "Lead Frontend Engineer (Equity)",
    company: "ALMAARI · JUL 2026 – PRESENT",
    status: "CURRENT_NODE",
    icon: <Route className="w-12 h-12 text-primary/40" />,
    color: "text-tertiary",
    borderColor: "border-tertiary/30",
    bgColor: "bg-tertiary/5",
    achievements: [
      "Lead frontend for an AI wardrobe and stylist app: catalogues clothes from photos, suggests outfits, virtual try-on.",
      "Built the React + Capacitor Android app (about 50 API integrations), then the Flutter rebuild with a team."
    ],
    tech: ["Flutter", "React", "TypeScript", "Capacitor"]
  },
  {
    role: "Freelance Frontend Developer",
    company: "FREELANCE · JUL 2026 – PRESENT",
    status: "CURRENT_NODE",
    icon: <Briefcase className="w-12 h-12 text-primary/40" />,
    color: "text-tertiary",
    borderColor: "border-tertiary/30",
    bgColor: "bg-tertiary/5",
    achievements: [
      "Built the GOIT360 agency website in React and handled its SEO.",
      "Built a React + TypeScript portfolio site for a physician (Dr. Aryushi Bhardwaj)."
    ],
    tech: ["React", "TypeScript", "SEO", "Vercel"]
  },
  {
    role: "Senior Software Engineer",
    company: "COLLECTIVE ARTISTS NETWORK · SEP 2024 – JUN 2026",
    status: "PREV_NODE",
    icon: <Network className="w-12 h-12 text-primary/40" />,
    color: "text-outline",
    borderColor: "border-outline/30",
    bgColor: "bg-surface/30",
    achievements: [
      "Led frontend and APIs for the Bruised Passports app (team of 6), live on the App Store and Google Play.",
      "Built the Collective Artists Network website in WordPress (30+ pages) and the Gruhas Collective Fund site from scratch in Webflow.",
      "Built a React analytics dashboard used by leadership and the board across the group's acquired companies.",
      "Built data pipelines and table schemas (Python, DLT, Dagster, RabbitMQ) for a creator-analytics platform covering 1.4 million influencers.",
      "Architected Born to Create platform scaling to 500k+ interactions."
    ],
    tech: ["React Native", "Next.js", "Django", "Dagster"]
  },
  {
    role: "Freelance Frontend Developer",
    company: "GUARDIANS OF IT · SEP 2023 – AUG 2024",
    status: "INIT_NODE",
    icon: <Shield className="w-12 h-12 text-primary/40" />,
    color: "text-outline",
    borderColor: "border-outline/30",
    bgColor: "bg-surface/30",
    achievements: [
      "Shiv Exports: Vue.js website and iOS/Android apps, with Java and FastAPI APIs (~60% client conversion).",
      "Achieved 95+ Lighthouse scores via code splitting and lazy loading."
    ],
    tech: ["React", "TypeScript", "Tailwind CSS"]
  },
  {
    role: "Frontend Software Engineer",
    company: "MUVIN · JUL 2022 – AUG 2023",
    status: "PREV_NODE",
    icon: <Wallet className="w-12 h-12 text-primary/40" />,
    color: "text-outline",
    borderColor: "border-outline/30",
    bgColor: "bg-surface/30",
    achievements: [
      "Built UPI payment flows (~40% more efficient), SIM binding and a QR scanner for the muvin app.",
      "Finmania olympiad platform with 1,00,000+ users and 99.9% uptime.",
      "Built the back-office CMS solo in Material UI and led 4 interns."
    ],
    tech: ["React", "TypeScript", "Redux", "Micro-frontends"]
  }
];

const Experience: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Scroll distance = track width minus viewport, measured so any number of cards fits.
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setShift(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const x = useTransform(scrollYProgress, [0.1, 0.9], [0, -shift]);

  return (
    <section id="experience" ref={targetRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Section Header */}
        <div className="px-6 md:px-24 mb-8 flex items-center gap-4 z-20">
          <Route className="text-primary w-8 h-8" />
          <h3 className="font-display text-2xl md:text-3xl text-on-surface uppercase">
            Experience // <span className="text-primary font-mono text-sm tracking-widest">SYS.LOG.03</span>
          </h3>
        </div>

        {/* Horizontal Scroll Content */}
        <div className="relative flex items-center h-[70vh]">
           {/* Center Horizon Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/20 -translate-y-1/2 z-0" />
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent -translate-y-1/2 z-0 opacity-50 blur-[2px]" />

          <motion.div ref={trackRef} style={{ x }} className="flex gap-8 px-6 md:px-24 z-10">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`flex-shrink-0 w-[85vw] md:w-[500px] glass-panel p-8 rounded-xl flex flex-col group transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(207,188,255,0.15)] ${index % 2 === 1 ? 'md:mt-12' : 'md:mb-12'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="max-w-[70%]">
                    <h4 className="font-display text-xl text-primary mb-1 leading-tight">{exp.role}</h4>
                    <p className="font-display text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">{exp.company}</p>
                  </div>
                  <span className={`font-mono text-[9px] px-2 py-0.5 border rounded-full whitespace-nowrap ${exp.color} ${exp.borderColor} ${exp.bgColor}`}>
                    {exp.status}
                  </span>
                </div>

                <div className="h-32 mb-6 w-full bg-surface-bright/20 rounded-lg flex items-center justify-center border border-outline/10 group-hover:bg-primary/5 transition-colors">
                  {exp.icon}
                </div>

                <ul className="space-y-3 mb-6 flex-grow">
                  {exp.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="text-primary w-3.5 h-3.5 mt-1 flex-shrink-0" />
                      <span className="font-mono text-[13px] leading-relaxed text-on-surface-variant">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {exp.tech.map(t => (
                    <span key={t} className="px-2 py-1 text-[9px] font-mono text-secondary border border-secondary/30 bg-secondary/5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {/* Spacer for end of scroll */}
            <div className="w-[20vw] flex-shrink-0" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-8 gap-4 items-center text-on-surface-variant/40">
           <div className="h-[1px] w-12 bg-primary/20" />
           <span className="font-display text-[10px] tracking-[0.3em] uppercase">Scroll Axis</span>
           <div className="h-[1px] w-12 bg-primary/20" />
        </div>
      </div>
    </section>
  );
};

export default Experience;
