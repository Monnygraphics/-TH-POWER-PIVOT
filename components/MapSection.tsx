import React from 'react';
import { MapPin, Users, BookOpen } from 'lucide-react';
import { COUNTRIES } from '../constants';
import { Phase, CountryData } from '../types';

const CountryCard = ({ country }: { country: CountryData }) => (
  <div className="flex flex-col p-4 bg-dark-800 rounded-lg border border-slate-700">
    <div className="flex items-center gap-2 mb-2">
      <MapPin size={18} className="text-amber-500" />
      <h4 className="font-bold text-white text-lg">{country.name}</h4>
    </div>
    <p className="text-xs text-amber-400 uppercase tracking-wider mb-2">{country.focus}</p>
    <p className="text-slate-400 text-sm">{country.impact}</p>
  </div>
);

const MapSection: React.FC = () => {
  const phase1Countries = COUNTRIES.filter(c => c.phase === Phase.ONE);
  const phase2Countries = COUNTRIES.filter(c => c.phase === Phase.TWO);

  return (
    <section className="py-20 bg-dark-950 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">6 Nations. 600 Leaders.</h2>
          <p className="text-slate-400 text-lg">Implementation Partner: iSpeak Society Global</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Stats */}
          <div className="bg-dark-900 p-8 rounded-2xl border border-slate-800">
             <h3 className="text-2xl font-bold mb-8 border-b border-slate-800 pb-4">The Rollout Plan</h3>
             
             <div className="mb-8">
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded">DEC 2025</span>
                  <h4 className="text-xl font-bold">Phase 1: In-Person Masterclasses</h4>
               </div>
               <div className="grid sm:grid-cols-2 gap-4">
                  {phase1Countries.map((c) => <CountryCard key={c.name} country={c} />)}
               </div>
             </div>

             <div>
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-slate-700 text-slate-200 text-xs font-bold px-2 py-1 rounded">Q1 2026</span>
                  <h4 className="text-xl font-bold text-slate-300">Phase 2: Virtual & Community</h4>
               </div>
               <div className="grid sm:grid-cols-2 gap-4 opacity-90">
                  {phase2Countries.map((c) => <CountryCard key={c.name} country={c} />)}
               </div>
             </div>
          </div>

          {/* Metrics */}
          <div className="space-y-6">
             <h3 className="text-2xl font-bold mb-6">Immediate Impact</h3>
             
             <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl shadow-lg">
                <div className="p-3 bg-white/20 rounded-full">
                  <BookOpen size={32} className="text-white" />
                </div>
                <div>
                  <p className="text-4xl font-bold">600</p>
                  <p className="text-amber-100">Books Distributed to Strategic Leaders</p>
                </div>
             </div>

             <div className="flex items-center gap-6 p-6 bg-slate-800 rounded-xl border border-slate-700">
                <div className="p-3 bg-slate-700 rounded-full">
                  <Users size={32} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-4xl font-bold">450+</p>
                  <p className="text-slate-400">Masterclass Participants Trained</p>
                </div>
             </div>
             
             <div className="p-8 bg-slate-900 rounded-xl border-l-4 border-amber-500 mt-8">
                <h4 className="text-lg font-bold text-amber-500 mb-2">Why This Matters</h4>
                <p className="text-slate-300 italic">
                  "We are not asking Africans to change who they are. We are teaching them to translate who they are—so that their brilliance becomes undeniable in every room they enter."
                </p>
             </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;