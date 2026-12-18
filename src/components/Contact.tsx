import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar, Send, Link, Mail, Smartphone, MapPin, Download, RotateCcw } from 'lucide-react';

const Contact: React.FC = () => {
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k: 'name' | 'email' | 'message') => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);
    
    // No backend: open the visitor's mail app with the message filled in.
    const body = `${form.message}\n\n${form.name} <${form.email}>`;
    window.location.href = `mailto:atharvbajpai07@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + form.name)}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      setShowFinale(true);
    }, 2000);
  };

  const resetView = () => {
    setShowFinale(false);
    setIsTransmitting(false);
  };

  return (
    <section id="contact" className="relative pt-28 pb-20 min-h-screen">
      <AnimatePresence>
        {!showFinale && (
          <motion.div 
            exit={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
            transition={{ duration: 1 }}
            className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-12 mb-12">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="font-display text-4xl md:text-7xl text-primary drop-shadow-[0_0_15px_rgba(207,188,255,0.3)] leading-tight"
              >
                Let's Build Something <br/> Extraordinary.
              </motion.h1>
              <p className="font-mono text-lg text-on-surface-variant mt-4 max-w-2xl">
                Open to Lead / Senior Frontend and React Native roles. Immediate joiner. Send a message and it opens in your email app.
              </p>
            </div>

            {/* Left: Sidebar Links */}
            <div className="lg:col-span-4 flex flex-col gap-6 glass-panel p-8 rounded-xl h-full">
              <h2 className="font-display text-xs text-primary tracking-[0.3em] border-b border-primary/20 pb-4 mb-2 uppercase">Comm_Links</h2>
              
              <div className="space-y-4">
                <a href="https://linkedin.com/in/atharv-bajpai" target="_blank" className="flex items-center gap-4 text-sm hover:text-primary transition-colors group">
                  <Link className="w-4 h-4 text-primary/70 group-hover:scale-110 transition-transform" />
                  linkedin.com/in/atharv-bajpai
                </a>
                <a href="https://github.com/atharvbajpai07" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-sm hover:text-primary transition-colors group">
                  <Link className="w-4 h-4 text-primary/70 group-hover:scale-110 transition-transform" />
                  github.com/atharvbajpai07
                </a>
                <a href="mailto:atharvbajpai07@gmail.com" className="flex items-center gap-4 text-sm hover:text-primary transition-colors group">
                  <Mail className="w-4 h-4 text-primary/70 group-hover:scale-110 transition-transform" />
                  atharvbajpai07@gmail.com
                </a>
                <div className="flex items-center gap-4 text-sm">
                  <Smartphone className="w-4 h-4 text-primary/70" />
                  +91 6306682367
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <MapPin className="w-4 h-4 text-primary/70" />
                  Bengaluru, India
                </div>
              </div>

              <a href="/Atharv_Bajpai_Resume.pdf" target="_blank" className="mt-6 btn-primary flex items-center justify-center gap-2 py-3">
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <div className="mt-auto pt-8 border-t border-primary/20">
                <div className="font-mono text-[10px] text-on-surface-variant/50 uppercase">Sys_Status: Online</div>
                <div className="font-mono text-[10px] text-primary/70 flex items-center gap-2 mt-2 uppercase">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  Awaiting Input
                </div>
              </div>
            </div>

            {/* Right: Central Interactive Panel */}
            <div className="lg:col-span-8 glass-panel p-8 md:p-12 rounded-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(207,188,255,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-20"></div>
              
              <h2 className="font-display text-xl text-primary mb-8 flex items-center gap-3 uppercase">
                <Radar className="w-6 h-6" />
                Direct_Transmission
              </h2>

              <form onSubmit={handleTransmit} className="flex flex-col gap-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2 group">
                    <label className="font-display text-[10px] text-on-surface-variant uppercase tracking-widest">Identifier [Name]</label>
                    <input 
                      type="text" 
                      placeholder="Your name" value={form.name} onChange={set('name')}
                      className="bg-transparent border-b border-primary/30 py-2 focus:outline-none focus:border-primary transition-all font-mono"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2 group">
                    <label className="font-display text-[10px] text-on-surface-variant uppercase tracking-widest">Routing_Address [Email]</label>
                    <input 
                      type="email" 
                      placeholder="you@company.com" value={form.email} onChange={set('email')}
                      className="bg-transparent border-b border-primary/30 py-2 focus:outline-none focus:border-primary transition-all font-mono"
                      required
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 group">
                  <label className="font-display text-[10px] text-on-surface-variant uppercase tracking-widest">Payload [Message]</label>
                  <textarea 
                    placeholder="Tell me about the role or project..." value={form.message} onChange={set('message')}
                    rows={4}
                    className="bg-transparent border-b border-primary/30 py-2 focus:outline-none focus:border-primary transition-all font-mono resize-none"
                    required
                  />
                </div>

                <div className="flex justify-end mt-4">
                  <button 
                    disabled={isTransmitting}
                    className="btn-primary px-8 py-4 relative group overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isTransmitting ? 'Opening email...' : 'Send Message'}
                      <Send className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isTransmitting ? 'animate-pulse' : ''}`} />
                    </span>
                    {isTransmitting && (
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-full bg-primary/20"
                      />
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Finale Overlay */}
      <AnimatePresence>
        {showFinale && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden"
          >
            {/* Background 3D City Illusion Overlay */}
            <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsi0DW1LHsKsmOrnx4XRx-lMLOeeNIB1rcYH6wWdeV6f2fjaN5DswnlRiddmqJaWvAabyEzMtJR9Gt-JOL8ylgotqTRy6YEjKb66Xno3GsDvqLhRYZT-lWgIwqjWwHOsx88gfnzd0-G5SrH8TZHCuMYkwOiCx-0fkIKLY2PmvCtQHVxTzKfZzHvTFX8I-67TZfTenvdRei6-VhpyPe9B5iD8sbKUERgdKUKqv7hyvs9Y_tOiojG52uPwcvUbNjG0vJQ3vuZh5bQeA')] bg-cover bg-center opacity-30 mix-blend-screen" />
            
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_80%)]" />

            <div className="relative z-10 text-center flex flex-col items-center gap-6 p-8">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="font-display text-4xl md:text-6xl text-primary drop-shadow-[0_0_20px_rgba(207,188,255,0.5)]"
              >
                Thank you for exploring <br/> my journey.
              </motion.h2>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 128 }}
                transition={{ delay: 1, duration: 1 }}
                className="h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" 
              />
              <motion.h3 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="font-display text-2xl text-on-surface font-bold tracking-[0.3em] uppercase"
              >
                Atharv Bajpai
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="font-mono text-primary/70"
              >
                Building the future, one experience at a time.
              </motion.p>
              
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                onClick={resetView}
                className="mt-12 text-on-surface-variant hover:text-primary flex items-center gap-2 transition-colors font-display text-xs tracking-widest uppercase"
              >
                <RotateCcw className="w-4 h-4" />
                Reboot Sequence
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
