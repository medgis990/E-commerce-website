
import React from 'react';

interface Props {
  onShopNow: () => void;
  onDiscover: () => void;
}

const Hero: React.FC<Props> = ({ onShopNow, onDiscover }) => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512431151739-0191b8826d11?auto=format&fit=crop&q=80&w=1920" 
          alt="Premium Health" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-teal-500/10 backdrop-blur-md border border-teal-500/20 text-teal-400 text-[10px] font-bold tracking-[0.3em] uppercase mb-8 animate-in fade-in slide-in-from-left-4 duration-1000">
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse"></span>
            The Future of Longevity
          </span>
          <h1 className="text-7xl md:text-[7rem] font-serif mb-10 leading-[0.9] text-white animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
            Apothecary <br />
            <span className="italic font-light text-slate-400">of</span> <span className="text-teal-400">Vitality.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed font-light max-w-xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Curated bio-hacks and essential health formulas for the modern pioneer. Science-led, nature-inspired.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
            <button 
              onClick={onShopNow}
              className="px-12 py-5 bg-teal-500 hover:bg-teal-400 text-white rounded-2xl font-bold transition-all transform hover:scale-105 shadow-2xl shadow-teal-500/40 text-lg group"
            >
              <span className="flex items-center gap-3">
                Shop Collection
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
            <button 
              onClick={onDiscover}
              className="px-12 py-5 bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 text-white rounded-2xl font-bold transition-all text-lg"
            >
              Discover Our Story
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex items-center gap-6">
        <div className="text-right">
          <div className="text-white font-bold text-sm tracking-widest uppercase mb-1">98% Pure</div>
          <div className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">Clinical Bio-Availability</div>
        </div>
        <div className="w-[1px] h-12 bg-white/10"></div>
        <div className="text-right">
          <div className="text-white font-bold text-sm tracking-widest uppercase mb-1">Ethical</div>
          <div className="text-slate-500 text-[10px] uppercase tracking-[0.2em]">Transparent Sourcing</div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
