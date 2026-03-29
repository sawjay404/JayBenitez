import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useBrain } from '../Theme/Theme';
import Navbar from '../Navbar/Navbar'; 

// 1. ANIMATION VARIANTS
const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  },
};

// Updated GoogleReviews Component
const GoogleReviews = () => {
  const reviews = [
    { 
      id: 1, 
      name: 'Michael Ross', 
      role: 'Business Owner', 
      text: 'The automation Jayvee built for our CRM saved us 20+ hours a week. Truly a game changer.',
      img: 'https://i.pravatar.cc/150?u=mike',
      date: '1 week ago'
    },
    { 
      id: 2, 
      name: 'Sarah Jenkins', 
      role: 'Aurora Studios', 
      text: 'Incredible attention to detail. Our salon booking system is now 100% automated.',
      img: 'https://i.pravatar.cc/150?u=sarah',
      date: '9 days ago'
    },
    { 
      id: 3, 
      name: 'David Chen', 
      role: 'Tech Consultant', 
      text: 'Precise execution and smooth workflow. If you need Apps Script work, Jayvee is the guy.',
      img: 'https://i.pravatar.cc/150?u=david',
      date: '3 days ago'
    },
    { 
      id: 4, 
      name: 'FixitPro Team', 
      role: 'Home Services', 
      text: 'Smooth lead capture and calendar sync. Our conversion rate jumped by 40%.',
      img: 'https://i.pravatar.cc/150?u=fixit',
      date: '12 days ago'
    }
  ];

  return (
    <div className="flex flex-row items-center space-x-6 p-8"> 
      {[...reviews, ...reviews].map((review, index) => (
        <div 
          key={index}
          className="flex-shrink-0 p-6 rounded-2xl w-[320px] bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.1)] transition-all duration-500 hover:scale-[1.03] hover:shadow-emerald-500/10"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full border border-gray-100" />
              <div>
                <h4 className="text-sm font-bold tracking-tight text-slate-900">{review.name}</h4>
                <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{review.role}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-0.5 mb-3 text-[#fbbc05]">
            {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
          </div>

          <p className="text-[13px] leading-relaxed font-medium text-slate-600">
            "{review.text}"
          </p>
          
          <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
            <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">Verified Review</span>
            <span className="text-[9px] text-gray-400 font-semibold">{review.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const MainContent = ({ isDarkMode, onHireClick }) => (
  <main className={`flex-1 flex flex-col lg:grid lg:grid-cols-[1.1fr_0.9fr] max-w-[1600px] mx-auto w-full relative z-10 transition-colors duration-700 ${
    isDarkMode ? 'text-white' : 'text-black'
  }`}>
    
    <div className="relative flex flex-col justify-center items-center lg:items-start px-6 pt-12 pb-6 sm:px-12 md:px-16 lg:pl-20 lg:pr-0 z-20 text-center lg:text-left">
      <motion.div variants={staggerContainer} initial="initial" animate="animate" className="flex flex-col w-full">
        <motion.h1 variants={fadeInUp} className="text-[13vw] sm:text-[9vw] lg:text-[5.5rem] xl:text-[7.5rem] font-black leading-[0.85] tracking-tighter uppercase italic font-editorial">
          Automated <br />
          <span className="text-emerald-500">Systems</span>
        </motion.h1>
        
        <motion.div variants={fadeInUp} className="mt-4 sm:mt-6">
           <h2 className={`text-xs sm:text-lg md:text-xl font-black uppercase italic tracking-tighter font-editorial ${
             isDarkMode ? 'text-gray-400' : 'text-gray-500'
           }`}>
            Web Dev <span className="text-emerald-500">/</span> Workflow Automation
          </h2>
        </motion.div>


<motion.p 
  variants={fadeInUp} 
  className={`text-sm sm:text-base md:text-lg font-medium max-w-md mx-auto lg:mx-0 mt-6 leading-relaxed ${
    isDarkMode ? 'text-gray-400' : 'text-gray-600'
  }`}
>
  I build <span className={`font-extrabold ${isDarkMode ? 'text-white' : 'text-black'}`}>smart digital tools</span> that sync your business to Google Sheets—built to run while you sleep.
</motion.p>

        <motion.div variants={fadeInUp} className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 items-center">
          <button 
            className="group w-full sm:w-56 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] bg-emerald-500 text-black shadow-xl shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-emerald-500/40 active:scale-95" 
            onClick={onHireClick}
          >
            Start Project
          </button>

          <button 
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className={`w-full sm:w-56 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] border transition-all duration-300 active:scale-95 ${
              isDarkMode 
                ? 'border-white/10 text-white hover:bg-white hover:text-black hover:border-white' 
                : 'border-black/10 text-black hover:bg-black hover:text-white hover:border-black'
            }`}
          >
            Explore Work
          </button>
        </motion.div>
      </motion.div>
    </div>

    <div className="relative flex items-center lg:items-end justify-center min-h-[50vh] lg:min-h-0 lg:h-full z-10">
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-full h-full flex items-end justify-center lg:justify-start"
      >
        <img src="/Dp.png" alt="Jayvee Benitez" className="w-auto h-[55vh] lg:h-[85%] object-contain object-bottom drop-shadow-[-20px_20px_50px_rgba(0,0,0,0.5)] lg:-ml-[15%]" />
      </motion.div>
      <div className={`absolute bottom-0 left-[-100%] right-[-100%] h-40 z-20 pointer-events-none bg-gradient-to-t ${isDarkMode ? 'from-[#0a0a0a] via-[#0a0a0a]/90' : 'from-[#f8f9fa] via-[#f8f9fa]/90'} to-transparent`} />
    </div>
  </main>
);

export default function HeroSection() {
  const { isDarkMode, openModal } = useBrain();

  return (
    <div id="home" className={`min-h-screen flex flex-col relative overflow-hidden transition-colors duration-700 ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-[#f8f9fa]'}`}>
      
      {/* BACKGROUND TEXT - Kept at z-0 to stay behind everything */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className={`absolute inset-0 flex justify-center items-center opacity-[0.03] select-none font-black text-[12vh] lg:text-[15vw] uppercase italic leading-none whitespace-nowrap mask-vertical-fade font-editorial ${isDarkMode ? 'text-white' : 'text-black'}`}>
          <div className="flex flex-col animate-vertical-ticker text-center space-y-12">
            <span>CRM • SaaS • APPS SCRIPT • AUTOMATION •</span>
            <span>CRM • SaaS • APPS SCRIPT • AUTOMATION •</span>
          </div>
        </div>
      </div>

      {/* FIXED NAVBAR WRAPPER - Highest layer for accessibility */}
      <div className="relative z-[100]">
        <Navbar />
      </div>
      
      {/* CONTENT WRAPPER - Mid-layer */}
      <div className="relative z-10 flex flex-col w-full">
        <MainContent isDarkMode={isDarkMode} onHireClick={openModal} />
        
        {/* REVIEWS FOOTER */}
        <footer className={`border-t transition-colors duration-700 w-full mt-auto ${isDarkMode ? 'bg-white/[0.02] border-white/5' : 'bg-gray-50 border-black/5'}`}>
          <div className="w-full overflow-hidden">
            <div className="flex w-max animate-ticker-slow hover:pause-on-hover">
              <GoogleReviews />
            </div>
          </div>
        </footer>

        {/* BOTTOM MARQUEE */}
        <section className="relative w-full py-12 overflow-hidden border-t pointer-events-none">
          <div className={`flex animate-ticker-slow whitespace-nowrap font-black uppercase italic text-[10vw] transition-colors duration-700 font-editorial ${isDarkMode ? 'text-white opacity-[0.01]' : 'text-black opacity-[0.02]'}`}>
            {[...Array(4)].map((_, i) => (
              <span key={i} className="mx-24">DEVELOPMENT • AUTOMATION •</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}