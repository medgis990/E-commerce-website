
import React from 'react';
import { ViewState } from '../types';

interface Props {
  cartCount: number;
  onCartOpen: () => void;
  onNavigate: (view: ViewState, sectionId?: string) => void;
  onJoinMembership: () => void;
}

const Navbar: React.FC<Props> = ({ cartCount, onCartOpen, onNavigate, onJoinMembership }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => onNavigate(ViewState.HOME)}
        >
          <div className="w-10 h-10 bg-slate-900 group-hover:bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xl transition-colors">M</div>
          <span className="text-2xl font-serif font-bold tracking-tight text-slate-900">MEDOX</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">
          <button onClick={() => onNavigate(ViewState.HOME)} className="hover:text-teal-600 transition-colors">Home</button>
          <button onClick={() => onNavigate(ViewState.SHOP)} className="hover:text-teal-600 transition-colors">Shop</button>
          <button onClick={() => onNavigate(ViewState.HOME, 'science')} className="hover:text-teal-600 transition-colors">Science</button>
          <button onClick={() => onNavigate(ViewState.HOME, 'about')} className="hover:text-teal-600 transition-colors">About</button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onCartOpen}
            className="group relative p-3 bg-slate-50 text-slate-900 rounded-2xl hover:bg-teal-600 hover:text-white active:scale-95 transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-teal-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white group-hover:bg-slate-900 transition-colors">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={onJoinMembership}
            className="hidden sm:block px-6 py-2.5 bg-slate-900 text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-lg shadow-slate-900/10"
          >
            Join Membership
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
