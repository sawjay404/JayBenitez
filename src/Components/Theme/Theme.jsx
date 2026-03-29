import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // This ensures the 'dark' class is also on the <html> tag for Tailwind dark: modifiers
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ 
      isDarkMode, toggleDarkMode, 
      isModalOpen, openModal, closeModal 
    }}>
      {/* IMPORTANT: Remove the <div> here if it's causing layout issues, 
         or keep it as the main wrapper. 
      */}
      <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-[#050505] text-white' : 'bg-white text-black'}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useBrain = () => useContext(ThemeContext);