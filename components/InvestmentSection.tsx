import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { BUDGET_DATA, SPONSOR_TIERS } from '../constants';
import { CheckCircle } from 'lucide-react';

const InvestmentSection: React.FC = () => {
  return (
    <section id="investment" className="py-20 bg-white text-slate-900">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 text-dark-900">Investment Strategy</h2>
          <p className="text-xl text-slate-600">Funding Goal: <span className="text-amber-600 font-bold">$20,000 USD</span></p>
        </div>

        {/* Grid for Chart and Context */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BUDGET_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {BUDGET_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 font-serif">This is not charity. <br/>This is nation-building.</h3>
            <p className="text-slate-600 mb-6 text-lg">
              This is an investment in the minds that will sit at global tables, craft policy, build companies, and shape Africa's future with excellence and dignity.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">600 Physical Books Delivered</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">6 Half-Day Masterclass Workshops</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="text-amber-600 flex-shrink-0 mt-1" size={20} />
                <span className="text-slate-700">Ongoing Digital Communities</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sponsorship Tiers */}
        <div className="grid md:grid-cols-3 gap-8">
          {SPONSOR_TIERS.map((tier) => (
            <div key={tier.title} className={`rounded-2xl overflow-hidden shadow-xl transition-transform hover:-translate-y-2 ${tier.amount === 20000 ? 'ring-4 ring-amber-400' : ''}`}>
              <div className={`p-6 ${tier.color} text-white text-center`}>
                <h3 className="text-xl font-bold mb-2">{tier.title}</h3>
                <p className="text-3xl font-bold">${tier.amount.toLocaleString()}</p>
              </div>
              <div className="p-8 bg-slate-50 h-full">
                <ul className="space-y-4 mb-8">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="text-amber-500 text-lg">•</span> {benefit}
                    </li>
                  ))}
                </ul>
                <a 
                  href={`mailto:priscandifor@gmail.com?subject=Sponsorship Inquiry: ${tier.title}`}
                  className="block w-full py-3 text-center rounded-lg font-bold border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white transition-colors"
                >
                  Partner Now
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InvestmentSection;