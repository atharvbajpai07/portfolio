import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Smartphone, Brain, Stethoscope, Landmark, Wallet, ExternalLink } from 'lucide-react';

type Link = { label: string; href: string };
type Project = {
  title: string;
  role: string;
  stack: string;
  impact: string;
  image?: string;
  icon: React.ReactNode;
  links: Link[];
};

const iconCls = "w-4 h-4";

const projects: Project[] = [
  {
    title: "ALMAARI",
    role: "Lead Frontend Engineer (Equity) · 2026 – Present",
    stack: "Flutter, React, TypeScript, Capacitor, React Native",
    impact: "AI wardrobe and stylist app: catalogues clothes from photos, suggests outfits and offers virtual try-on. Android demo APK available.",
    icon: <Brain className={iconCls} />,
    links: [
      { label: "Download APK", href: "https://github.com/atharvbajpai07/portfolio/releases/download/almaari-demo/almaari-927f6e5.apk" },
      { label: "AI prototype", href: "https://github.com/atharvbajpai07/ClothingAIApp" },
    ],
  },
  {
    title: "BRUISED PASSPORTS",
    role: "Lead Frontend + APIs · team of 6",
    stack: "React Native, Strapi, Next.js",
    impact: "Travel app, live on the App Store and Google Play.",
    image: "/projects/bruised.jpg",
    icon: <Smartphone className={iconCls} />,
    links: [
      { label: "Website", href: "https://www.bruisedpassports.com/" },
      { label: "App Store", href: "https://apps.apple.com/in/app/bruised-passports/id1544040695" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.bruisedpassports" },
    ],
  },
  {
    title: "BORN TO CREATE",
    role: "Lead Developer",
    stack: "Next.js, Django",
    impact: "Creator platform with 500,000+ monthly interactions (Google Analytics).",
    image: "/projects/borntocreate.jpg",
    icon: <Globe className={iconCls} />,
    links: [{ label: "Live site", href: "https://borntocreate.bigbang.social/" }],
  },
  {
    title: "COLLECTIVE ARTISTS NETWORK",
    role: "Website · 30+ pages",
    stack: "WordPress",
    impact: "Built more than 30 pages of the company website.",
    image: "/projects/collective.jpg",
    icon: <Code className={iconCls} />,
    links: [{ label: "Live site", href: "https://collectiveartists.com/" }],
  },
  {
    title: "GRUHAS COLLECTIVE FUND",
    role: "Built from scratch",
    stack: "Webflow",
    impact: "Site for an India consumer-focused venture fund, designed and built end to end.",
    image: "/projects/gruhas.jpg",
    icon: <Landmark className={iconCls} />,
    links: [{ label: "Live site", href: "https://www.gruhascollectivefund.com/" }],
  },
  {
    title: "GOIT360",
    role: "Freelance · Website + SEO",
    stack: "React, SEO",
    impact: "Built the agency site in React and handled its SEO.",
    image: "/projects/goit360.jpg",
    icon: <Globe className={iconCls} />,
    links: [{ label: "Live site", href: "https://goit360.in/" }],
  },
  {
    title: "DR. ARYUSHI BHARDWAJ",
    role: "Freelance · Doctor's portfolio",
    stack: "React, TypeScript",
    impact: "Personal practice website for a physician in Kangra, Himachal Pradesh.",
    icon: <Stethoscope className={iconCls} />,
    links: [{ label: "Live site", href: "https://aryushi-portfolio.vercel.app/" }],
  },
  {
    title: "MUVIN · FINMANIA",
    role: "Frontend Engineer · 2022 – 2023",
    stack: "React, TypeScript, micro-frontends",
    impact: "Youth neobank app (UPI, KYC) and the Finmania olympiad platform with 1,00,000+ users. muvin has since shut down.",
    icon: <Wallet className={iconCls} />,
    links: [],
  },
];

const Work: React.FC = () => {
  return (
    <section id="work" className="relative py-0 overflow-hidden">
      <div className="container mx-auto px-6 md:px-24">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-display text-4xl md:text-6xl text-primary luminous-text mb-4 uppercase tracking-tighter"
          >
            Projects
          </motion.h2>
          <p className="font-mono text-on-surface-variant max-w-2xl mx-auto">
            Apps and websites I have built or shipped. Most are live: open them.
          </p>
        </div>

        <div className="flex flex-col gap-24">
          {projects.map((project, index) => {
            const right = index % 2 === 1;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: right ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row gap-12 items-center ${right ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 group">
                  <div className="relative aspect-video rounded-lg overflow-hidden glass-panel border-primary/20 hover:border-primary/50 transition-all duration-500 shadow-2xl flex items-center justify-center">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} website`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                      />
                    ) : (
                      <div className="text-primary/40 scale-[4]">{project.icon}</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full glass-panel flex items-center justify-center text-primary">
                      {project.icon}
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-1/2 space-y-6">
                  <h3 className="font-display text-3xl md:text-4xl text-primary">{project.title}</h3>
                  <p className="font-mono text-sm text-on-surface-variant uppercase tracking-widest">{project.role}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="glass-panel p-4 rounded border-l-2 border-l-primary">
                      <span className="block font-display text-[10px] text-outline mb-1 uppercase tracking-widest">Stack</span>
                      <span className="font-mono text-xs text-on-surface">{project.stack}</span>
                    </div>
                    <div className="glass-panel p-4 rounded border-l-2 border-l-tertiary">
                      <span className="block font-display text-[10px] text-outline mb-1 uppercase tracking-widest">Outcome</span>
                      <span className="font-mono text-xs text-on-surface">{project.impact}</span>
                    </div>
                  </div>

                  {project.links.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 border border-primary/30 text-primary font-display text-xs tracking-[0.2em] uppercase hover:bg-primary/10 transition-all flex items-center gap-2 no-underline"
                        >
                          {l.label}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Work;
