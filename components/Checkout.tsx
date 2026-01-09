
import React, { useState } from 'react';
import { CartItem } from '../types';

interface Props {
  cart: CartItem[];
  onComplete: () => void;
}

const Checkout: React.FC<Props> = ({ cart, onComplete }) => {
  const [step, setStep] = useState(1);
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else onComplete();
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-40 text-center">
        <h2 className="text-2xl font-serif mb-4">Your collection is empty.</h2>
        <button onClick={onComplete} className="text-teal-600 font-bold hover:underline">Start Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-32">
      <div className="flex items-center justify-between mb-16">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex flex-col items-center flex-1 relative">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 ${step >= i ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {i}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest mt-3 ${step >= i ? 'text-teal-600' : 'text-slate-400'}`}>
              {i === 1 ? 'Details' : i === 2 ? 'Payment' : 'Complete'}
            </span>
            {i < 3 && <div className={`absolute top-5 left-1/2 w-full h-[2px] ${step > i ? 'bg-teal-600' : 'bg-slate-200'}`}></div>}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 overflow-hidden">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif mb-8">Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">First Name</label>
                <input type="text" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500" defaultValue="Alex" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Last Name</label>
                <input type="text" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500" defaultValue="Wellness" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Address</label>
              <input type="text" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500" defaultValue="123 Serenity Drive" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <input type="text" placeholder="City" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500 col-span-1" defaultValue="Aspen" />
              <input type="text" placeholder="State" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500 col-span-1" defaultValue="CO" />
              <input type="text" placeholder="ZIP" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500 col-span-1" defaultValue="81611" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif mb-8">Secure Payment</h2>
            <div className="bg-slate-900 rounded-2xl p-6 text-white mb-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="w-12 h-8 bg-slate-700 rounded-md"></div>
                  <span className="font-bold text-sm italic">PREMIUM CARD</span>
                </div>
                <div className="text-2xl font-mono tracking-[0.2em] mb-8">•••• •••• •••• 8842</div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-60">
                  <div>Holder</div>
                  <div>Expiry</div>
                </div>
                <div className="flex justify-between font-bold text-sm tracking-widest">
                  <div>ALEX WELLNESS</div>
                  <div>12/28</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">CVV Code</label>
              <input type="password" placeholder="***" className="bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-500 w-24" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-serif mb-4">Transformation Confirmed</h2>
            <p className="text-slate-500 mb-10 max-w-sm mx-auto">Your wellness shipment is being prepared. You'll receive a confirmation email within minutes.</p>
            <div className="bg-slate-50 rounded-2xl p-6 text-left mb-10">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Order Number:</span>
                <span className="font-bold text-slate-900">#MDX-99210-W</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Estimated Delivery:</span>
                <span className="font-bold text-slate-900">Oct 24 - 26</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left w-full md:w-auto">
            <span className="text-slate-400 text-xs uppercase tracking-widest block mb-1">Total to Pay</span>
            <span className="text-3xl font-bold text-slate-900">${total.toFixed(2)}</span>
          </div>
          <button 
            onClick={handleNext}
            className="w-full md:w-auto bg-slate-900 text-white px-12 py-4 rounded-full font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group"
          >
            {step === 3 ? 'Back to Sanctuary' : 'Continue'}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
