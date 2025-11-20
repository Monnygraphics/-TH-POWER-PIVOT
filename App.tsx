import React from 'react';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import MapSection from './components/MapSection';
import InvestmentSection from './components/InvestmentSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-serif font-bold text-xl text-dark-900">
            The <span className="text-amber-600">Power</span> Pivot
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#story" className="hover:text-amber-600 transition-colors">The Story</a>
            <a href="#investment" className="hover:text-amber-600 transition-colors">Impact & Investment</a>
            <a href="mailto:priscandifor@gmail.com" className="text-amber-600 hover:text-amber-700 font-bold">Contact</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <StorySection />
        <MapSection />
        <InvestmentSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;