import React from 'react';
import { motion } from 'framer-motion';
import { useBrain } from '../Theme/Theme'; 
import { Mail, ArrowRight, Calendar, Zap, Shield, Sparkles } from 'lucide-react';

const Contact = () => {
  const { openModal, isDarkMode } = useBrain(); 

  return (
    <section 
      id="contact" 
      className={`py-32 transition-colors duration-700 relative overflow-hidden z-0 ${
        isDarkMode ? '!bg-[#0a0a0a] !text-white' : '!bg-[#ffffff] !text-black'
      }`}
    >
      
      {/* Subtle Background Glow - Emerald soft glow for dark mode */}
      {isDarkMode && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side: The Vision */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 text-emerald-500 mb-8">
                <Sparkles size={18} />
                <span className="text-[10px] font-mono font-black tracking-[0.3em] uppercase underline underline-offset-8 decoration-emerald-500/20">
                  Available for Q2 2026
                </span>
              </div>

              {/* ADDED FONT-EDITORIAL HERE */}
              <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-10 font-editorial">
                Ready to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Scale Up?</span>
              </h2>

              <p className={`text-xl md:text-2xl font-medium leading-relaxed mb-12 max-w-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Stop fighting manual tasks. Build a system that <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>converts, automates, and scales</span> while you stay offline.
              </p>
              
              <motion.a 
                href="mailto:contact@jaybenitez.xyz"
                whileHover={{ x: 10 }}
                className={`inline-flex items-center gap-6 p-2 pr-10 rounded-full border transition-all ${
                  isDarkMode 
                    ? '!bg-[#050505] border-white/5 hover:border-emerald-500/30 shadow-2xl' 
                    : 'bg-white border-black/10 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-lg shadow-emerald-500/20">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-black tracking-widest opacity-50 mb-1">Direct Access</p>
                  <p className="text-xl font-bold tracking-tight">contact@jaybenitez.xyz</p>
                </div>
              </motion.a>
            </motion.div>

            {/* Right Side: The Premium Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true }}
              className={`p-1.5 rounded-[3.5rem] transition-all duration-500 ${
                isDarkMode ? 'bg-gradient-to-br from-white/10 to-transparent' : 'bg-gradient-to-br from-black/5 to-transparent'
              }`}
            >
              <div className={`p-10 md:p-14 rounded-[3.2rem] relative overflow-hidden transition-colors duration-500 shadow-2xl ${
                isDarkMode ? '!bg-[#050505]' : 'bg-white shadow-emerald-500/5'
              }`}>
                
                {/* Decorative Zap Background */}
                <div className={`absolute -top-10 -right-10 opacity-[0.03] transition-opacity group-hover:opacity-10 ${isDarkMode ? 'text-emerald-500' : 'text-black'}`}>
                  <Zap size={280} />
                </div>

                <div className="relative z-10 space-y-10">
                  <div>
                    {/* ADDED FONT-EDITORIAL HERE */}
                    <h3 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter mb-4 font-editorial">
                      The Strategy Session
                    </h3>
                    <p className={`text-sm md:text-base leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Zero fluff. We deep-dive into your current workflow and map out an automated infrastructure designed for your specific industry.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {[
                      { icon: <Calendar size={18}/>, text: "Instant Calendar Sync", sub: "Lock in your slot immediately" },
                      { icon: <Zap size={18}/>, text: "Automation Map", sub: "I'll outline your tech-stack live" },
                      { icon: <Shield size={18}/>, text: "Fixed Pricing", sub: "No hidden costs, ever" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-5">
                        <div className="mt-1 text-emerald-500 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/10">{item.icon}</div>
                        <div>
                          <p className={`text-xs font-black uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.text}</p>
                          <p className="text-[10px] opacity-40 font-bold uppercase mt-1 tracking-wider">{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: '#10b981', color: '#000' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openModal}
                    className={`w-full flex items-center justify-center gap-4 py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl ${
                      isDarkMode ? 'bg-white text-black hover:shadow-emerald-500/20' : 'bg-black text-white'
                    }`}
                  >
                    Build My System <ArrowRight size={20}/>
                  </motion.button>

                  
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;