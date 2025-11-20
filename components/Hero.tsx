import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-dark-950 text-white overflow-hidden">
      {/* Abstract Background Texture */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600 via-dark-900 to-dark-950"></div>
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <span className="inline-block py-1 px-3 border border-amber-500/50 rounded-full text-amber-400 text-sm tracking-widest mb-6 uppercase animate-fade-in">
          Launch Date: November 29, 2025
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
          The <span className="text-amber-500">Power</span> Pivot
        </h1>
        <p className="text-xl md:text-3xl font-light text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Cultural Intelligence for Global Influence
        </p>
        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          A leadership awakening movement across six African nations. 
          Teaching leaders to translate, not abandon, their cultural values.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#investment" className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg transition-all shadow-lg shadow-amber-900/50">
            Become a Partner
          </a>
          <a href="#story" className="px-8 py-4 border border-slate-600 hover:border-amber-500 hover:text-amber-500 text-slate-300 font-semibold rounded-lg transition-all">
            Read the Story
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;