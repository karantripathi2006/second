import React from 'react';
import { Globe, Zap, Briefcase } from 'lucide-react';
import IconWrapper from './IconWrapper';

const ValuePillars = [
  { icon: Globe, title: "Global Reach", description: "Models ingest data from 50+ countries, giving an international perspective on market trends." },
  { icon: Zap, title: "Innovation First", description: "We allocate 40% of resources to R&D to stay on cutting-edge AI & PropTech." },
  { icon: Briefcase, title: "Client Success", description: "Our platform converts data into profitable action, prioritizing ROI." },
];

const ValuesSection = () => (
  <section id="values" className="py-24 bg-slate-800">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Why Partner with <span className="text-teal-400">RRIntelligence</span>?</h2>
        <p className="text-lg text-slate-300 max-w-3xl mx-auto">
          We offer more than software; we offer a strategic partnership built on transparency, tech superiority, and shared success.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {ValuePillars.map((pillar, index) => (
          <div
            key={index}
            className="p-8 bg-slate-900 rounded-2xl shadow-xl border border-slate-700 flex flex-col items-start text-left transition-all duration-500 hover:bg-slate-700/50 hover:shadow-teal-500/40"
          >
            <IconWrapper className="mb-4">
              <pillar.icon className="w-7 h-7" />
            </IconWrapper>
            <h3 className="text-2xl font-semibold text-white mb-3">{pillar.title}</h3>
            <p className="text-slate-400">{pillar.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ValuesSection;
