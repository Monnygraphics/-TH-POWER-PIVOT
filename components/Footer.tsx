import React from 'react';
import { Mail, Phone, Instagram } from 'lucide-react';
import { AUTHOR_BIO, CONTACT_EMAIL, CONTACT_IG, CONTACT_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12">
        
        <div>
          <h3 className="text-2xl font-serif text-white font-bold mb-6">About the Author</h3>
          <div className="flex gap-6 items-start">
             <img 
                src="https://picsum.photos/200/200" 
                alt="Prisca Ndifor" 
                className="w-24 h-24 rounded-full object-cover border-2 border-amber-600 grayscale hover:grayscale-0 transition-all"
             />
             <p className="text-sm leading-relaxed max-w-md">
               {AUTHOR_BIO}
             </p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-serif text-white font-bold mb-6">Contact & Support</h3>
          <div className="space-y-4">
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 hover:text-amber-500 transition-colors">
              <Mail size={20} /> {CONTACT_EMAIL}
            </a>
            <p className="flex items-center gap-3">
              <Phone size={20} /> {CONTACT_PHONE}
            </p>
            <a href={`https://instagram.com/${CONTACT_IG.replace('@', '')}`} className="flex items-center gap-3 hover:text-amber-500 transition-colors">
              <Instagram size={20} /> {CONTACT_IG}
            </a>
          </div>
          
          <div className="mt-8">
             <p className="text-xs text-slate-600">
               © 2025 The Power Pivot Initiative. All rights reserved.
             </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;