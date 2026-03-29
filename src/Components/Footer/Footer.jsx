import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ArrowUp, Zap, Globe } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-24 pb-12 bg-[#050505] text-white border-t border-white/5">
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-emerald-500 flex items-center justify-center rounded-xl shadow-lg shadow-emerald-500/20">
                <Zap size={20} className="text-black fill-current" />
              </div>
              <span className="text-2xl font-black italic tracking-tighter uppercase">
                Jay <span className="text-emerald-500">Benitez</span>
              </span>
            </div>
            <p className="max-w-sm text-base leading-relaxed mb-8 text-gray-400">
              Web Developer & Automation Specialist based in the Philippines. Building high-performance systems that bridge the gap between design and scalable engineering.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-6">
              {[
                { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
                { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
                { icon: <Github size={20} />, href: "#", label: "GitHub" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4, color: '#10b981' }}
                  className="transition-colors text-gray-500 hover:text-emerald-400"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 opacity-40">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-tight">
              <li><a href="#Home" className="hover:text-emerald-500 transition-colors">Home</a></li>
              <li><a href="#portfolio" className="hover:text-emerald-500 transition-colors">Portfolio</a></li>
              <li><a href="#services" className="hover:text-emerald-500 transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Location & Status */}
          <div className="flex flex-col justify-between items-start md:items-end">
             <div className="text-left md:text-right">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-40">Location & Status</h4>
                <div className="flex items-center gap-2 md:justify-end mb-3">
                  
                  <span className="text-xs font-mono font-bold uppercase">Operating: Manila, PH</span>
                </div>
                <div className="flex items-center gap-2 md:justify-end text-[10px] font-mono opacity-40 uppercase">
                  <Globe size={12} />
                  <span>UTC +8 Timezone</span>
                </div>
             </div>

             <motion.button 
               onClick={scrollToTop}
               whileHover={{ scale: 1.1, backgroundColor: '#10b981', color: '#000' }}
               whileTap={{ scale: 0.9 }}
               className="mt-12 p-4 rounded-2xl border border-white/10 text-white transition-all hover:bg-white/5"
             >
               <ArrowUp size={24} />
             </motion.button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-[10px] font-mono tracking-[0.2em] opacity-30 uppercase">
            © {currentYear} // Designed & Built by Jayvee Benitez
          </div>

          <div className="flex gap-10 text-[10px] font-mono tracking-[0.2em] opacity-30 uppercase">
            <a href="#" className="hover:text-emerald-500 transition-colors underline underline-offset-4 decoration-emerald-500/20">Privacy_Policy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors underline underline-offset-4 decoration-emerald-500/20">Terms_of_Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;