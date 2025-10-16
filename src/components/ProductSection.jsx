import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const ProductCard = () => (
  <div className="bg-slate-900 p-10 rounded-3xl shadow-xl border border-slate-700 transition-all duration-500 hover:border-teal-500/50 hover:shadow-teal-500/30 transform hover:-translate-y-2">
    <div className="flex items-center space-x-4 mb-6">
      <div className="text-4xl font-bold text-white">
        <span className="text-teal-400">Real</span>YAI
      </div>
      <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 rounded-full">
        Flagship App
      </div>
    </div>
    <h3 className="text-3xl font-bold text-white mb-3">Predictive Property Intelligence</h3>
    <p className="text-lg text-slate-300 mb-8">
      RealYAI provides instant, hyper-local valuation forecasts, optimal investment strategies, and automated portfolio risk analysis for modern property professionals.
    </p>
    <Button href="https://Realai.io" target="_blank">
      Visit RealYAI.io
      <ArrowRight className="w-5 h-5 ml-2 inline-block" />
    </Button>
  </div>
);

const ProductSection = () => (
  <section id="products" className="py-24 bg-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-extrabold text-white mb-4">
          Our Flagship Product: <span className="text-teal-400">RealYAI</span>
        </h2>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Built by RRIntelligence, RealYAI leverages our core AI platform to deliver unparalleled insights to real estate professionals.
        </p>
      </div>
      <ProductCard />
    </div>
  </section>
);

export default ProductSection;
