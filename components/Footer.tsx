
import React, { useState } from 'react';

interface Props {
  onNotify: (msg: string) => void;
}

const Footer: React.FC<Props> = ({ onNotify }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) {
      onNotify("Please enter a valid email address.");
      return;
    }
    onNotify("Subscription successful. Welcome to the lab.");
    setEmail('');
  };

  const handleLinkClick = (e: React.MouseEvent, label: string) => {
    e.preventDefault();
    onNotify(`Insight regarding "${label}" is loading...`);
  };

  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">M</div>
              <span className="text-2xl font-serif font-bold tracking-tight">MEDOX</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Elevating human potential through precision health and advanced science. Trusted by clinicians and wellness enthusiasts worldwide.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                <button 
                  key={social} 
                  onClick={() => onNotify(`Follow us on ${social} for daily bio-hacks.`)}
                  className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:border-teal-400 hover:text-teal-400 active:scale-90 transition-all"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current rounded-sm opacity-50"></div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-teal-500">Explore</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Supplements')} className="hover:text-teal-400 transition-colors">Supplements</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Skincare')} className="hover:text-teal-400 transition-colors">Skincare</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Longevity Lab')} className="hover:text-teal-400 transition-colors">Longevity Lab</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Clinical Studies')} className="hover:text-teal-400 transition-colors">Clinical Studies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-teal-500">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Our Ethos')} className="hover:text-teal-400 transition-colors">Our Ethos</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Science Board')} className="hover:text-teal-400 transition-colors">Science Board</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Careers')} className="hover:text-teal-400 transition-colors">Careers</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Sustainability')} className="hover:text-teal-400 transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest mb-6 text-teal-500">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-6">Receive curated wellness insights and early access to new formulas.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 transition-all"
              />
              <button 
                onClick={handleSubscribe}
                className="bg-teal-600 hover:bg-teal-500 active:scale-95 text-white rounded-xl py-3 text-sm font-bold transition-all shadow-lg shadow-teal-600/20"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          <p>© 2024 MEDOX WELLNESS SOLUTIONS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" onClick={(e) => handleLinkClick(e, 'Privacy')} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'Terms')} className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'Accessibility')} className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
