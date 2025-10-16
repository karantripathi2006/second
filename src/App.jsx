import React, { useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductSection from './components/ProductSection';
import ValuesSection from './components/ValuesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App = () => {
 
  const customStyles = useMemo(() => (
    `
      /* Smooth scrolling for internal links */
      html {
        scroll-behavior: smooth;
      }

      /* Base font and color scheme */
      body {
        font-family: 'Inter', sans-serif;
        background-color: #0f172a; /* Tailwind slate-900 */
      }

      /* Hero fade-in animations */
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-fadeInUp {
        animation: fadeInUp 0.8s ease-out forwards;
      }
      .animate-delay-100 { animation-delay: 0.1s; }
      .animate-delay-200 { animation-delay: 0.2s; }
      .animate-delay-300 { animation-delay: 0.3s; }

      /* Background scrolling text animation */
      @keyframes slideBackground {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-slideBackground {
        animation: slideBackground 60s linear infinite; /* slow scroll */
      }
    `
  ), []);

  return (
    <div className="min-h-screen bg-slate-900">
      
      <style>{customStyles}</style>

     
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <ValuesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
