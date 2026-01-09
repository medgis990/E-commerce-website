
import React from 'react';
import { Product } from '../types';

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
  onBack: () => void;
  onWishlist: (name: string) => void;
}

const ProductDetail: React.FC<Props> = ({ product, onAddToCart, onBack, onWishlist }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-32">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors mb-12 group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="rounded-3xl overflow-hidden bg-slate-100 aspect-square">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <span className="text-teal-600 font-bold uppercase tracking-[0.2em] text-xs mb-4">
            {product.category}
          </span>
          <h1 className="text-5xl font-serif text-slate-900 mb-6 leading-tight">
            {product.name}
          </h1>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-slate-200'}`} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2 text-slate-500 text-sm">{product.rating} / 5.0</span>
            </div>
          </div>

          <p className="text-lg text-slate-600 mb-10 leading-relaxed font-light">
            {product.description}
          </p>

          <div className="mb-10">
            <h3 className="font-bold text-slate-900 uppercase tracking-widest text-xs mb-4">Core Benefits</h3>
            <div className="flex flex-wrap gap-2">
              {product.benefits.map(benefit => (
                <span key={benefit} className="px-4 py-2 bg-teal-50 text-teal-700 text-sm rounded-full border border-teal-100">
                  {benefit}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-grow bg-slate-900 text-white py-5 rounded-full font-bold text-lg hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-900/10"
            >
              Add to Collection
            </button>
            <button 
              onClick={() => onWishlist(product.name)}
              className="w-16 h-16 border-2 border-slate-200 rounded-full flex items-center justify-center hover:border-teal-500 hover:text-teal-500 active:scale-90 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <span className="text-xs font-medium text-slate-500">Free Premium Shipping</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-slate-500">Science-Backed Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
