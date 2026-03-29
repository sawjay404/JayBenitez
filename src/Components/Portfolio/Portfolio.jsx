import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Laptop, Plus, ChevronDown } from 'lucide-react';
import { useBrain } from '../Theme/Theme'; 

const Portfolio = () => {
  const { openModal, isDarkMode } = useBrain();
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Fixitpro",
      category: "Home Services",
      description: "Bridging the gap between experts and homeowners.",
      tags: ["Lead Capture", "UI"],
      image: "/fixitpros.jpg",
      link: "https://fixitpro-five.vercel.app/"
    },
    {
      title: "Wavy",
      category: "Maintenance",
      description: "Keep your sanctuary crystal clear without the hassle.",
      tags: ["Framer", "Motion"],
      image: "/wavy.jpg",
      link: "https://wavy-ten.vercel.app/"
    },
    {
      title: "Aurora Studios",
      category: "Luxury Beauty",
      description: "A premium digital experience for a high-end salon.",
      tags: ["High-End", "Studio"],
      image: "/aurora1.jpg",
      link: "https://aurora-salon.vercel.app/"
    },
    {
      title: "Aurora V2",
      category: "Salon",
      description: "Smooth booking meets elegant design.",
      tags: ["Workflow", "API"],
      image: "/aurora2.jpg",
      link: "https://aurorasalonversion2.vercel.app/" 
    },
    {
      title: "Seasonal Pros",
      category: "Lawncare",
      description: "Taking the stress out of home maintenance.",
      tags: ["Booking", "Mobile"],
      image: "/seasonalpros.jpg",
      link: "https://seasonalpros.vercel.app/"
    },
    {
      title: "S.A.W",
      category: "Web App",
      description: "Custom-crafted tools for complex daily tasks.",
      tags: ["Automation", "Custom"],
      image: "/saw.jpg",
      link: "https://saw-pi.vercel.app/"
    },
    {
      title: "E.F.W",
      category: "Small Biz",
      description: "Helping brands go live in record time.",
      tags: ["Performance", "Minimal"],
      image: "/efw.jpg",
      link: "https://easyfastwebsites.vercel.app/"
    }
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div id="portfolio" className={`w-full transition-colors duration-1000 ${isDarkMode ? 'bg-[#050505]' : 'bg-[#f8f9fa]'}`}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVars} className={`min-h-screen w-full relative pb-32 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
        
        {/* Ambient Glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[120px] opacity-20 ${isDarkMode ? 'bg-emerald-500' : 'bg-emerald-200'}`} />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-32 relative z-10">
          <header className="flex flex-col mb-16 md:mb-24 gap-6">
            <div className="max-w-3xl">
              <motion.div variants={itemVars} className="flex items-center gap-2 mb-4 md:mb-6">
                <div className="h-[1px] w-8 md:w-12 bg-emerald-500/50" />
                <span className="text-emerald-500 font-bold text-[10px] md:text-xs tracking-[0.3em] uppercase">The Collection</span>
              </motion.div>
              <motion.h1 variants={itemVars} className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6 md:mb-8 font-editorial italic">
                Digital spaces <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">that connect.</span>
              </motion.h1>
              <motion.p variants={itemVars} className={`text-lg md:text-xl max-w-xl font-medium leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                A curated selection of websites where aesthetics meet seamless functionality.
              </motion.p>
            </div>
          </header>

          {/* --- BENTO GRID: 2 COLUMNS ON MOBILE --- */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
            <AnimatePresence>
              {visibleProjects.map((project, idx) => (
                <motion.a 
                  key={project.title}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial="hidden"
                  animate="visible"
                  variants={itemVars}
                  whileHover={{ y: -8 }}
                  className={`group relative flex flex-col rounded-[1.5rem] md:rounded-[2.5rem] border transition-all duration-500 ${
                    isDarkMode ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-white border-black/[0.03] shadow-sm hover:shadow-xl'
                  } ${idx % 3 === 0 ? 'col-span-1' : ''}`} // Logic here for bento variety
                >
                  <div className="relative aspect-square md:aspect-[16/11] overflow-hidden rounded-t-[1.5rem] md:rounded-t-[2.5rem]">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                       <span className="bg-emerald-500 text-black px-4 md:px-8 py-2 md:py-3 rounded-full font-bold text-[10px] md:text-xs tracking-tighter transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Open Project</span>
                    </div>
                  </div>

                  <div className="p-4 md:p-10 flex-1 flex flex-col">
                    <div className="flex justify-between items-center mb-2 md:mb-6">
                      <span className="text-[8px] md:text-[10px] font-black uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">{project.category}</span>
                      <Laptop size={14} className="text-emerald-500 opacity-20 hidden md:block" />
                    </div>
                    <h3 className="text-lg md:text-2xl font-black mb-2 md:mb-4 tracking-tight group-hover:text-emerald-500 transition-colors font-editorial italic">{project.title}</h3>
                    <p className={`text-[11px] md:text-sm leading-relaxed mb-4 md:mb-8 font-medium line-clamp-2 md:line-clamp-none ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{project.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1 md:gap-2">
                      {project.tags.slice(0, 2).map(tag => (
                        <span key={tag} className={`text-[7px] md:text-[9px] font-bold uppercase tracking-widest px-2 md:px-4 py-1 rounded-full border ${isDarkMode ? 'border-white/5 bg-white/5 text-white/40' : 'border-black/5 bg-slate-50 text-slate-400'}`}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>

          {!showAll && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-16 md:mt-20 flex justify-center">
              <button 
                onClick={() => setShowAll(true)}
                className={`group flex items-center gap-3 px-8 py-4 rounded-full border transition-all ${isDarkMode ? 'border-white/10 hover:border-emerald-500 text-white' : 'border-black/10 hover:border-emerald-500 text-slate-900'}`}
              >
                <span className="text-[10px] font-black uppercase tracking-widest">See More Work</span>
                <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div variants={itemVars} className="max-w-4xl mx-auto px-6 mt-40 text-center">
          <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 mb-8 md:mb-10">
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-emerald-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 md:mb-8 tracking-tighter font-editorial italic">
            Let's build your <br /> <span className="underline decoration-emerald-500/30 underline-offset-[12px]">next chapter.</span>
          </h2>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={openModal} className="bg-emerald-500 text-black px-12 md:px-16 py-5 md:py-6 rounded-full font-black text-xs uppercase tracking-widest transition-all">
            Start a Conversation
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Portfolio;