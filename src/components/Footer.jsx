import React from 'react';

const Footer = () => (
  <footer className="bg-slate-900 border-t border-slate-700/50 py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="text-2xl font-extrabold text-white tracking-widest mb-4">
        RR<span className="text-teal-400">Intelligence</span>
      </div>
      <p className="text-slate-400 mb-6">AI-Powered Solutions for the Global Real Estate Market.</p>
      <div className="flex justify-center space-x-6 text-slate-400">
        <a href="#privacy" className="hover:text-teal-400 transition">Privacy Policy</a>
        <a href="#terms" className="hover:text-teal-400 transition">Terms of Service</a>
        <a href="#careers" className="hover:text-teal-400 transition">Careers</a>
      </div>
      <p className="mt-8 text-sm text-slate-500">&copy; {new Date().getFullYear()} RRIntelligence. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
