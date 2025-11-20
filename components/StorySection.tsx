import React from 'react';
import { Heart, User, Globe } from 'lucide-react';

const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        
        {/* The Hook */}
        <div className="max-w-4xl mx-auto mb-24">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-900 mb-8 text-center">
            The Moment That <span className="text-amber-600">Changes Everything</span>
          </h2>
          
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border-l-4 border-amber-500 relative">
            <div className="absolute -top-4 -left-2 text-6xl text-amber-200 font-serif">“</div>
            <p className="text-lg text-slate-700 mb-6 italic leading-relaxed">
              A young Kenyan engineer, Mercy, walked into her first global board meeting with a brilliant solution. She rehearsed all night.
            </p>
            <p className="text-lg text-slate-700 mb-6 italic leading-relaxed">
              But when discussion began, louder voices took over. Mercy waited respectfully for her turn. She didn't want to interrupt. She wanted to honor the values her mother taught her.
            </p>
            <p className="text-lg text-slate-700 mb-6 italic leading-relaxed font-semibold text-dark-800">
              The meeting ended. Her idea was never heard. Two weeks later, someone else presented a weaker version—and got promoted.
            </p>
            <p className="text-md text-slate-500 mt-6 border-t pt-4">
              Mercy didn't fail because she lacked competence. <br/>
              <span className="text-amber-600 font-bold">She failed because her culture was untranslated.</span>
            </p>
          </div>
        </div>

        {/* The Solution: HIL Framework */}
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-slate-400 uppercase tracking-widest mb-12">The Framework</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark-900 mb-16">
            Healing. Identity. Leadership.
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="group p-8 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:border-amber-200">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
                <Heart size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3 text-dark-900">Healing</h4>
              <p className="text-slate-600">
                Restoring individuals and families through emotional wholeness and dignity.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:border-amber-200">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
                <User size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3 text-dark-900">Identity</h4>
              <p className="text-slate-600">
                Rebuilding culture, systems, and nation-minded thinking.
              </p>
            </div>

            <div className="group p-8 bg-white rounded-xl shadow-sm hover:shadow-xl transition-all border border-slate-100 hover:border-amber-200">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 transition-transform">
                <Globe size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3 text-dark-900">Leadership</h4>
              <p className="text-slate-600">
                Designing structures that produce global excellence and legacy.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StorySection;