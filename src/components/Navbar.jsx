import React from 'react';
import Button from './Button';

const Navbar = () => (
  <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-teal-500/30">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div className="text-2xl font-extrabold text-white tracking-widest cursor-pointer">
        RR<span className="text-teal-400">Intelligence</span>
      </div>
      <nav className="hidden md:flex space-x-8">
        {['About', 'Products', 'Values', 'Contact'].map(item => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-slate-300 hover:text-teal-400 transition duration-200 font-medium"
          >
            {item}
          </a>
        ))}
      </nav>
      <div className="hidden md:block">
        <Button href="#contact" className="bg-white text-slate-900 hover:bg-slate-200">
          Get Started
        </Button>
      </div>
      <div className="md:hidden text-white">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </div>
    </div>
  </header>
);

export default Navbar;
