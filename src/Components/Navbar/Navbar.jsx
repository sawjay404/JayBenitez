import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useBrain } from '../Theme/Theme';

// --- Mobile Navigation ---
const MobileNav = ({ isDarkMode, onLinkClick }) => (
  <nav 
    className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center space-y-8 backdrop-blur-xl transition-all duration-500 ${
      isDarkMode ? 'bg-black/95 text-white' : 'bg-white/95 text-black'
    }`} 
  >
    {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
      <a 
        key={item}
        href={`#${item.toLowerCase()}`} 
        // ADDED font-editorial AND tracking-tighter TO MATCH HERO
        className="text-5xl font-black italic uppercase font-editorial tracking-tighter hover:text-emerald-500 transition-colors"
        onClick={(e) => onLinkClick(e, item.toLowerCase())}
      >
        {item}
      </a>
    ))}
  </nav>
);

const Navbar = () => {
  const { isDarkMode, toggleDarkMode } = useBrain();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleNavToggle = () => {
    setIsNavOpen(!isNavOpen);
  };

  // --- FIXED SCROLL LOGIC ---
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    
    if (element) {
      setIsNavOpen(false); // Close mobile menu

      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset;
      const finalOffset = offsetPosition - 120;

      window.scrollTo({
        top: finalOffset,
        behavior: 'smooth'
      });

      window.history.pushState(null, '', `#${id}`);
    }
  };

  useEffect(() => {
    const body = document.body;
    body.classList.toggle('dark-mode', isDarkMode);
    body.classList.toggle('light-mode', !isDarkMode);

    if (isNavOpen) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = 'unset';
    }
  }, [isNavOpen, isDarkMode]);

  return (
    <>
      <header className={`p-4 w-full transition-all duration-500 z-[1001] fixed top-0 left-0 border-b ${
        isDarkMode 
          ? 'bg-[#050505]/80 border-white/5 text-white backdrop-blur-md' 
          : 'bg-[#f3f4f6]/80 border-black/5 text-black backdrop-blur-md'
      }`}>
        <div className="flex justify-between items-center w-full mb-2">
          <div className="text-xl font-bold italic uppercase tracking-tight">Hi, I'm Jay 👋</div>
          
          <div className="flex items-center space-x-4">
            <div 
              role="switch"
              className={`toggle-switch ${isDarkMode ? 'toggle-switch-active' : ''}`} 
              onClick={toggleDarkMode}
            >
              <div className={`toggle-knob transition-transform duration-300 ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </div>
            
            <button onClick={handleNavToggle} className="z-[1002] relative p-2 focus:outline-none">
              {isNavOpen ? (
                <X className="w-8 h-8 text-emerald-500 transition-all rotate-90" />
              ) : (
                <Menu className={`w-8 h-8 transition-all ${isDarkMode ? 'text-white' : 'text-black'}`} />
              )}
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <h2 className={`text-sm md:text-base font-medium opacity-70 tracking-wide transition-colors duration-500`}>
            VA | Automation | Web Development | Philippines
          </h2>
        </div>
      </header>

      {isNavOpen && (
        <MobileNav 
          isDarkMode={isDarkMode} 
          onLinkClick={handleScroll} 
        />
      )}
      
      <div className="h-24 sm:h-28"></div>
    </>
  );
};

export default Navbar;