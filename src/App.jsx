import React from 'react';
import { ThemeProvider } from './Components/Theme/Theme';
import HeroSection from './Components/HeroSection/HeroSection';
import Services from './Components/Services/Services';
import Portfolio from './Components/Portfolio/Portfolio';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import FormModal from './Components/Form/FormModal'; // Matches your 'Form' folder

const App = () => {
  return (
    <ThemeProvider>
      <HeroSection />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
      
      {/* Global Modal sits here */}
      <FormModal />
    </ThemeProvider>
  );
}

export default App;