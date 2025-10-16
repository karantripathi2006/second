import React from 'react';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

const BackgroundAnimationText = () => (
  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap opacity-[0.03] pointer-events-none z-0">
    <div className="flex w-[200%] animate-slideBackground">
      <div className="text-[12rem] md:text-[20rem] font-extrabold text-teal-500 tracking-wider w-1/2">
        AI DATA INTELLIGENCE &nbsp;&nbsp;&nbsp; REAL ESTATE TECH &nbsp;&nbsp;&nbsp;
      </div>
      <div className="text-[12rem] md:text-[20rem] font-extrabold text-teal-500 tracking-wider w-1/2">
        AI DATA INTELLIGENCE &nbsp;&nbsp;&nbsp; REAL ESTATE TECH &nbsp;&nbsp;&nbsp;
      </div>
    </div>
  </div>
);

const HeroSection = () => (
  <section className="relative pt-32 pb-40 bg-slate-900 overflow-hidden min-h-[80vh] flex items-center">
    <BackgroundAnimationText />
    <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://placehold.co/1920x1080/0f172a/94a3b8?text=AI+Real+Estate+Data')" }}></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <div className="text-sm font-semibold tracking-wider uppercase text-teal-400 mb-4 animate-fadeInUp">RRIntelligence: The Future of Property Tech</div>
      <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight mb-6 animate-delay-100 animate-fadeInUp">
        Empowering Real Estate Success with <span className="text-teal-400">AI-Driven Solutions</span>
      </h1>
      <p className="text-xl text-slate-300 mb-10 animate-delay-200 animate-fadeInUp">
        RRIntelligence is the parent brand dedicated to creating transformative artificial intelligence products that maximize investment returns.
      </p>
      <div className="flex justify-center space-x-4 animate-delay-300 animate-fadeInUp">
        <Button href="#products">Explore Our Apps</Button>
        <Button href="#about" className="bg-slate-700 text-white hover:bg-slate-600 border border-slate-600">
          About RRIntelligence
          <ArrowRight className="w-5 h-5 ml-2 inline-block" />
        </Button>
      </div>
    </div>
  </section>
);

export default HeroSection;
