import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Wifi } from 'lucide-react';

const Navbar: React.FC = () => {
  const navLinks = [
    { name: "EXPERIENCE", href: "#experience" },
    { name: "PROJECTS", href: "#work" },
    { name: "SKILLS", href: "#skills" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-b from-background/80 to-transparent backdrop-blur-xl border-b border-primary/20 shadow-[0_0_30px_rgba(207,188,255,0.1)] flex justify-between items-center px-6 md:px-24 py-6 z-50">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-display text-xl font-bold tracking-widest text-primary"
      >
        AB-OS // V.1.0
      </motion.div>

      <div className="hidden md:flex gap-8 items-center">
        {navLinks.map((link, index) => (
          <motion.a 
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="font-display text-xs tracking-widest text-on-surface-variant hover:text-primary transition-all duration-300 relative group"
          >
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all group-hover:w-full" />
          </motion.a>
        ))}
      </div>

      <div className="flex gap-4">
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="text-primary cursor-pointer hover:drop-shadow-[0_0_8px_rgba(207,188,255,0.8)] transition-all"
        >
          <Terminal className="w-5 h-5" />
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.1 }}
          className="text-primary cursor-pointer hover:drop-shadow-[0_0_8px_rgba(207,188,255,0.8)] transition-all"
        >
          <Wifi className="w-5 h-5" />
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;
