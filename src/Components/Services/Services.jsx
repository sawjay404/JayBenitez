import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Zap, MousePointerClick, Sparkles } from 'lucide-react';
import { useBrain } from '../Theme/Theme'; 

const Services = () => {
  const { isDarkMode, openModal } = useBrain();

  const services = [
    {
      title: "Web Design",
      category: "Aesthetics",
      subtitle: "BEAUTIFUL UI",
      description: "Clean, high-end websites built with React. Minimalist UI that makes your brand look established.",
      icon: <Layout className="w-5 h-5 md:w-6 md:h-6" />,
      tags: ["React", "UI"]
    },
    {
      title: "Lead Capture",
      category: "Conversion",
      subtitle: "FRICTIONLESS",
      description: "Custom-engineered forms that don't just collect data—they start conversations automatically.",
      icon: <MousePointerClick className="w-5 h-5 md:w-6 md:h-6" />,
      tags: ["Logic", "Flow"]
    },
    {
      title: "Automation",
      category: "Efficiency",
      subtitle: "24/7 ASSISTANT",
      description: "Leads hit, emails send, and everything syncs to Google Sheets instantly while you sleep.",
      icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />,
      tags: ["Apps Script", "Sync"]
    },
  ];

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section 
      id="services" 
      className={`relative py-20 md:py-32 overflow-hidden transition-colors duration-1000 ${
        isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#f8f9fa] text-slate-900'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full blur-[100px] md:blur-[120px] opacity-10 ${isDarkMode ? 'bg-emerald-500' : 'bg-emerald-400'}`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Section */}
        <header className="flex flex-col mb-16 md:mb-24 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <div className="h-[1px] w-8 md:w-12 bg-emerald-500/50" />
            <span className="text-emerald-500 font-bold text-[10px] tracking-[0.3em] uppercase">The Workflow</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] font-editorial italic"
          >
            Systems that <br /> 
            <span className="text-emerald-500">work for you.</span>
          </motion.h2>
        </header>

        {/* --- BENTO GRID: 2 COLUMNS ON MOBILE --- */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={itemVars}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col p-5 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] border transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-emerald-500/20' 
                  : 'bg-white border-black/[0.03] shadow-sm hover:shadow-xl'
              } ${idx === 2 ? 'col-span-2 md:col-span-1' : ''}`} // Makes the 3rd item wide on mobile to complete the bento look
            >
              <div className="flex justify-between items-start mb-6 md:mb-10">
                <div className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-xl md:rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                  {service.icon}
                </div>
                <span className="hidden xs:block text-[8px] md:text-[10px] font-black uppercase tracking-wider text-emerald-500 bg-emerald-500/5 px-2 py-1 rounded border border-emerald-500/10">
                  {service.category}
                </span>
              </div>
              
              <h3 className="text-xl md:text-3xl font-black mb-1 md:mb-2 tracking-tight font-editorial italic group-hover:text-emerald-500 transition-colors">
                {service.title}
              </h3>
              <p className="text-[8px] md:text-[10px] font-bold tracking-widest uppercase text-emerald-500/60 mb-3 md:mb-6">
                {service.subtitle}
              </p>
              
              <p className={`text-[11px] md:text-base leading-relaxed mb-6 font-medium line-clamp-3 md:line-clamp-none ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {service.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1 md:gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className={`text-[7px] md:text-[9px] font-bold uppercase tracking-widest px-2 md:px-4 py-1 rounded-full border ${
                    isDarkMode ? 'border-white/5 bg-white/5 text-white/40' : 'border-black/5 bg-slate-50 text-slate-400'
                  }`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-Impact Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 md:mt-40 text-center"
        >
          <div className="inline-flex p-3 md:p-4 rounded-2xl bg-emerald-500/10 mb-6 md:mb-10">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-emerald-500" />
          </div>
          <h2 className="text-3xl md:text-6xl font-black mb-6 md:mb-8 tracking-tighter font-editorial italic">
            Ready to <span className="text-emerald-500">automate?</span>
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.2)" }}
            whileTap={{ scale: 0.95 }}
            onClick={openModal}
            className="bg-emerald-500 text-black px-10 md:px-16 py-4 md:py-6 rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/20"
          >
            Start Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;