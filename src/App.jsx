import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import FeaturedProducts from './components/FeaturedProducts.jsx';
import Offers from './components/Offers.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CartSidebar from './components/CartSidebar.jsx';
import AuthPage from './components/AuthPage.jsx'; // Import AuthPage

const App = () => {
  // --- State Management ---
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false); // Auth Modal State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  // --- Cart Functionality ---
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
      )
    );
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        onAccountClick={() => setIsAuthOpen(true)} // Pass Auth Toggle
        setSearchQuery={setSearchQuery}
      />

      <main className="pt-16">
        <Hero />
        <Categories setSelectedCategory={setSelectedCategory} />
        <div className="relative">
          <FeaturedProducts 
            addToCart={addToCart} 
            searchQuery={searchQuery} 
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>
        <Offers />
        <WhyChooseUs />
        <Contact />
      </main>

      <Footer />
      
      {/* Auth Modal */}
      <AuthPage 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />

      {/* Cart Sidebar Overlay */}
      <div 
        className={`fixed inset-0 z-[100] transition-all duration-500 ${
          isCartOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div 
          className="absolute inset-0 bg-emerald-900/20 backdrop-blur-sm transition-opacity duration-500"
          onClick={() => setIsCartOpen(false)}
        />
        
        <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <CartSidebar 
            cart={cart} 
            closeCart={() => setIsCartOpen(false)} 
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            total={cartTotal}
          />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #10b981; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #059669; }
      `}} />
    </div>
  );
};

export default App;
