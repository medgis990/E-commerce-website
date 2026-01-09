
import React, { useState, useMemo, useEffect } from 'react';
import { Product, CartItem, ViewState } from './types';
import { PRODUCTS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import Checkout from './components/Checkout';
import Toast from './components/Toast';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState<string>('All');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`${product.name} added to collection`);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const filteredProducts = useMemo(() => {
    if (filter === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filter);
  }, [filter]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView(ViewState.PRODUCT_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (v: ViewState, sectionId?: string) => {
    setView(v);
    setFilter('All');
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMembership = () => {
    showToast("Welcome to the inner circle! Details sent to your email.");
  };

  const handleWishlist = (name: string) => {
    showToast(`${name} saved to your private sanctuary.`);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar 
        cartCount={cartCount} 
        onCartOpen={() => setIsCartOpen(true)} 
        onNavigate={handleNavigate}
        onJoinMembership={handleMembership}
      />

      <main className="flex-grow">
        {view === ViewState.HOME && (
          <>
            <Hero 
              onShopNow={() => setView(ViewState.SHOP)} 
              onDiscover={() => handleNavigate(ViewState.HOME, 'about')}
            />
            
            <section id="featured" className="max-w-7xl mx-auto px-4 py-24">
              <div className="flex flex-col items-center text-center mb-16">
                <span className="text-teal-600 font-bold uppercase tracking-[0.3em] text-xs mb-4">Curated Selection</span>
                <h2 className="text-4xl md:text-5xl font-serif text-slate-900">Featured Essentials</h2>
              </div>
              <ProductList 
                products={PRODUCTS.slice(0, 4)} 
                onProductClick={handleProductClick}
                onAddToCart={addToCart}
              />
              <div className="text-center mt-16">
                <button 
                  onClick={() => setView(ViewState.SHOP)}
                  className="group px-10 py-4 bg-slate-900 text-white rounded-full hover:bg-slate-800 active:scale-95 transition-all font-bold flex items-center gap-3 mx-auto shadow-xl shadow-slate-900/10"
                >
                  Explore All Solutions
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </section>

            <section id="about" className="bg-slate-100 py-32 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="relative">
                  <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-200/50 rounded-full blur-3xl -z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                    alt="Laboratory Science" 
                    className="rounded-[4rem] shadow-2xl relative z-10"
                  />
                </div>
                <div>
                  <span className="text-teal-600 font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Our Story</span>
                  <h2 className="text-4xl md:text-6xl font-serif mb-8 text-slate-900 leading-tight">Beyond Traditional Health.</h2>
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed font-light">
                    Medox was founded on a simple principle: human performance shouldn't be a mystery. We combine clinical precision with botanical wisdom to create tools that empower you to live better, longer.
                  </p>
                  <ul className="space-y-4 mb-10">
                    {['Zero synthetic fillers', 'Third-party clinical testing', 'Ethically sourced ingredients'].map(item => (
                      <li key={item} className="flex items-center gap-3 text-slate-800 font-medium">
                        <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handleNavigate(ViewState.HOME, 'science')}
                    className="px-8 py-3 border-2 border-slate-900 text-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white active:scale-95 transition-all"
                  >
                    Read Our Science
                  </button>
                </div>
              </div>
            </section>

            <section id="science" className="max-w-7xl mx-auto px-4 py-32 text-center">
              <div className="max-w-3xl mx-auto">
                <span className="text-teal-600 font-bold uppercase tracking-[0.3em] text-xs mb-4 block text-center">Innovation</span>
                <h2 className="text-4xl md:text-5xl font-serif mb-12">Driven by Precision.</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                  {[
                    { title: 'Bio-Availability', desc: 'Our formulas are engineered for maximum absorption in the gut.' },
                    { title: 'Clinical Purity', desc: 'Every batch undergoes rigorous testing for toxins and heavy metals.' },
                    { title: 'Synergy Labs', desc: 'We study how ingredients interact to amplify their collective benefits.' }
                  ].map(item => (
                    <div key={item.title} className="p-8 bg-white rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow group">
                      <h4 className="font-bold text-lg mb-4 text-slate-900 group-hover:text-teal-600 transition-colors">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {view === ViewState.SHOP && (
          <div className="max-w-7xl mx-auto px-4 py-32">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
              <div>
                <h1 className="text-5xl font-serif text-slate-900 mb-2">The Apothecary</h1>
                <p className="text-slate-500 text-lg font-light">Precision health solutions tailored for your biology.</p>
              </div>
              <div className="flex gap-2 flex-wrap bg-slate-100 p-2 rounded-[2rem]">
                {['All', 'Supplements', 'Skincare', 'Equipment', 'Personal Care'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2.5 rounded-full transition-all text-sm font-bold active:scale-95 ${filter === cat ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <ProductList 
              products={filteredProducts} 
              onProductClick={handleProductClick}
              onAddToCart={addToCart}
            />
          </div>
        )}

        {view === ViewState.PRODUCT_DETAIL && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={addToCart}
            onBack={() => setView(ViewState.SHOP)}
            onWishlist={handleWishlist}
          />
        )}

        {view === ViewState.CHECKOUT && (
          <Checkout 
            cart={cart} 
            onComplete={() => {
              setCart([]);
              setView(ViewState.HOME);
              showToast("Order placed successfully!");
            }} 
          />
        )}
      </main>

      <Footer onNotify={(msg) => showToast(msg)} />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setView(ViewState.CHECKOUT);
        }}
      />

      <Chatbot />
      
      {toast && <Toast message={toast} />}
    </div>
  );
};

export default App;
