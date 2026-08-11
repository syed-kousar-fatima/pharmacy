import React from 'react';
import { HiX, HiMinus, HiPlus, HiOutlineTrash, HiOutlineShoppingCart, HiArrowRight } from 'react-icons/hi';

const EXCHANGE_RATE = 84; // 1 USD = 84 INR

const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount * EXCHANGE_RATE);
};

const CartSidebar = ({ cart, closeCart, removeFromCart, updateQuantity, total }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-white shadow-2xl animate-slide-left">
      {/* Header */}
      <div className="p-6 md:p-8 border-b bg-emerald-600 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-black flex items-center gap-2">
            <HiOutlineShoppingCart /> My Cart
          </h2>
          <p className="text-emerald-100 text-xs md:text-sm font-bold mt-1">
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'} Selected
          </p>
        </div>
        <button 
          onClick={closeCart}
          className="p-2 hover:bg-emerald-500 rounded-xl transition-all duration-300 active:scale-90"
        >
          <HiX size={28} />
        </button>
      </div>

      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <HiOutlineShoppingCart size={48} className="text-gray-300" />
            </div>
            <p className="text-gray-500 font-bold text-lg">Your cart is empty</p>
            <button 
              onClick={closeCart}
              className="mt-4 text-emerald-600 font-bold hover:underline"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          cart.map((item) => (
            <div 
              key={item.id} 
              className="flex gap-4 p-4 border border-gray-50 rounded-2xl hover:border-emerald-100 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-20 h-24 bg-gray-100 rounded-xl overflow-hidden shrink-0">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
              </div>
              
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-800 text-sm md:text-base leading-tight line-clamp-2">
                    {item.name}
                  </h4>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-rose-500 transition-colors p-1"
                  >
                    <HiOutlineTrash size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <p className="text-emerald-600 font-black text-sm md:text-lg">
                    {formatINR(item.price)}
                  </p>
                  
                  <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-2 py-1">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 text-gray-500 hover:text-emerald-600 transition-colors"
                    >
                      <HiMinus size={14} />
                    </button>
                    <span className="px-3 font-black text-sm text-gray-700">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 text-gray-500 hover:text-emerald-600 transition-colors"
                    >
                      <HiPlus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer / Summary */}
      <div className="p-6 md:p-8 border-t bg-gray-50 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
            <span>Subtotal</span>
            <span>{formatINR(total)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-gray-400 uppercase tracking-widest">
            <span>Delivery</span>
            <span className="text-emerald-600">FREE</span>
          </div>
          <div className="flex justify-between items-end pt-4">
            <span className="text-lg font-bold text-gray-900">Total Amount</span>
            <span className="text-3xl font-black text-emerald-600">{formatINR(total)}</span>
          </div>
        </div>

        <button 
          className="w-full py-5 bg-emerald-600 text-white rounded-[1.25rem] font-black text-lg flex items-center justify-center gap-3 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-100 active:scale-[0.98] transition-all duration-300 group disabled:opacity-50 disabled:pointer-events-none"
          disabled={cart.length === 0}
        >
          Checkout Now 
          <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
        
        <p className="text-[10px] text-center text-gray-400 font-medium">
          Secure SSL Encrypted Checkout
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #10b981;
        }
      `}} />
    </div>
  );
};

export default CartSidebar;
