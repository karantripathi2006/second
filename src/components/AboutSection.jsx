import React from 'react';
import { CheckCircle, Briefcase, Zap } from 'lucide-react';
import IconWrapper from './IconWrapper';

const AboutSection = () => (
  <section id="about" className="py-24 bg-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:flex lg:items-center lg:justify-between">
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold text-white mb-4">
            Our Vision: <span className="text-teal-400">Transforming Property Decisions</span>
          </h2>
          <p className="text-lg text-slate-300 mb-6">
            RRIntelligence bridges the gap between vast real estate data and actionable intelligence. By applying advanced ML and predictive analytics, we unlock unprecedented value for investors, developers, and brokers worldwide.
          </p>
          <div className="space-y-4">
            <div className="flex items-start">
              <CheckCircle className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
              <p className="ml-3 text-slate-300">Data-driven certainty in volatile markets.</p>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
              <p className="ml-3 text-slate-300">Ethical AI designed for sustainable growth.</p>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 mt-12 lg:mt-0 lg:pl-16">
          <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-teal-500/20">
            <IconWrapper><Briefcase className="w-8 h-8" /></IconWrapper>
            <h3 className="text-2xl font-bold text-white mt-4 mb-2">Focused Expertise</h3>
            <p className="text-slate-400">We specialize only in Real Estate, ensuring our AI models are trained on high-fidelity datasets globally.</p>
          </div>
          <div className="mt-8 bg-slate-900 p-8 rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-teal-500/20">
            <IconWrapper><Zap className="w-8 h-8" /></IconWrapper>
            <h3 className="text-2xl font-bold text-white mt-4 mb-2">Proprietary Technology</h3>
            <p className="text-slate-400">Custom-built deep learning algorithms analyze market trends and transactions faster than any human team.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
