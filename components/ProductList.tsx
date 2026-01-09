
import React, { useState } from 'react';
import { Product } from '../types';

interface Props {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<Props> = ({ products, onProductClick, onAddToCart }) => {
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

  const handleAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    
    setAddedItems(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
      {products.map(product => {
        const isAdded = addedItems.has(product.id);
        
        return (
          <div key={product.id} className="group flex flex-col cursor-pointer">
            <div 
              className="relative aspect-[4/5] overflow-hidden bg-slate-100 rounded-[2.5rem] mb-6 shadow-sm group-hover:shadow-2xl transition-all duration-500"
              onClick={() => onProductClick(product)}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-slate-800 shadow-sm">
                  {product.category}
                </span>
              </div>
              
              <button 
                onClick={(e) => handleAdd(e, product)}
                className={`absolute bottom-6 right-6 w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 transform ${
                  isAdded 
                    ? 'bg-teal-500 text-white scale-110 translate-y-0 opacity-100' 
                    : 'bg-white text-slate-900 group-hover:translate-y-0 group-hover:opacity-100 translate-y-4 opacity-0 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {isAdded ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                )}
              </button>
              
              <div className={`absolute inset-0 bg-teal-500/10 pointer-events-none transition-opacity duration-300 ${isAdded ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
            
            <div className="px-4" onClick={() => onProductClick(product)}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-serif text-slate-900 group-hover:text-teal-600 transition-colors leading-tight pr-4">
                  {product.name}
                </h3>
                <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-amber-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-xs font-bold">{product.rating}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">Clinical Grade</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
