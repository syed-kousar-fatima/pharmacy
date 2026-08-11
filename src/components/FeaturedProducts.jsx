import React from 'react';
import { HiOutlineShoppingCart, HiStar, HiOutlineEye, HiOutlineHeart, HiAdjustments, HiChevronDown } from 'react-icons/hi';

const EXCHANGE_RATE = 84; // 1 USD = 84 INR

const products = [
  { id: 1, name: 'Paracetamol 500mg', category: 'Medicines', price: 12, oldPrice: 15, rating: 4.5, img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300' },
  { id: 2, name: 'Vitamin C 1000mg', category: 'Vitamins', price: 25, oldPrice: 30, rating: 4.8, img: 'https://images.unsplash.com/photo-1616671285410-09559940aa31?auto=format&fit=crop&q=80&w=300' },
  { id: 3, name: 'Digital Thermometer', category: 'Devices', price: 45, oldPrice: 60, rating: 4.2, img: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=300' },
  { id: 4, name: 'Face Mask N95', category: 'Personal Care', price: 8, oldPrice: 10, rating: 4.7, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300' },
  { id: 5, name: 'Hand Sanitizer', category: 'Personal Care', price: 5, oldPrice: 7, rating: 4.5, img: 'https://images.unsplash.com/photo-1584483766114-2cc6d43930ee?auto=format&fit=crop&q=80&w=300' },
  { id: 6, name: 'Blood Pressure Monitor', category: 'Devices', price: 120, oldPrice: 150, rating: 4.9, img: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=300' },
  { id: 7, name: 'Omega 3 Fish Oil', category: 'Vitamins', price: 35, oldPrice: 45, rating: 4.6, img: 'https://images.unsplash.com/photo-1550573105-058590dabd9a?auto=format&fit=crop&q=80&w=300' },
  { id: 8, name: 'Cough Syrup', category: 'Medicines', price: 18, oldPrice: 22, rating: 4.3, img: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=300' },
];

const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount * EXCHANGE_RATE);
};

const FeaturedProducts = ({ addToCart, searchQuery, selectedCategory, sortBy, setSortBy }) => {
  // Filtering and Sorting Logic
  const filteredProducts = products
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'low-to-high') return a.price - b.price;
      if (sortBy === 'high-to-low') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Default
    });

  return (
    <section id="medicines" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search & Filter Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
              Browse <span className="text-emerald-600">Products</span>
            </h2>
            <p className="text-gray-500 font-medium">
              Found {filteredProducts.length} items matching your criteria
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Active Category Pill (Visual indicator) */}
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 text-sm font-bold">
              <HiAdjustments />
              {selectedCategory}
            </div>

            {/* Sort Dropdown */}
            <div className="relative group">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2.5 pl-4 pr-10 rounded-xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer"
              >
                <option value="default">Sort by: Default</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Dynamic Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                className="group bg-white rounded-[2rem] p-4 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 animate-slide-up"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50 mb-5">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  
                  {/* Quick Action Overlay */}
                  <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button className="p-3.5 bg-white text-emerald-600 rounded-2xl shadow-xl hover:bg-emerald-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                      <HiOutlineEye size={20} />
                    </button>
                    <button className="p-3.5 bg-white text-rose-500 rounded-2xl shadow-xl hover:bg-rose-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
                      <HiOutlineHeart size={20} />
                    </button>
                  </div>

                  {/* Rating Tag */}
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-black text-gray-800 shadow-sm">
                    <HiStar className="text-amber-400" /> {product.rating}
                  </div>
                </div>

                {/* Product Info */}
                <div className="px-1">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1 block">
                    {product.category}
                  </span>
                  <h3 className="font-bold text-gray-900 text-base mb-4 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex flex-col">
                      <span className="text-xl font-black text-gray-900">{formatINR(product.price)}</span>
                      <span className="text-xs text-gray-400 line-through font-medium">{formatINR(product.oldPrice)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 active:scale-95 transition-all shadow-lg shadow-emerald-100"
                  >
                    <HiOutlineShoppingCart size={18} /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-24 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
            <div className="text-5xl mb-4">💊</div>
            <h3 className="text-xl font-bold text-gray-900">No products found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or category filters.</p>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}} />
    </section>
  );
};

export default FeaturedProducts;
