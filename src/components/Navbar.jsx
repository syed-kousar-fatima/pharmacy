import React, { useState } from 'react';
import { HiMenu, HiX, HiOutlineSearch, HiOutlineShoppingCart, HiOutlineUser } from 'react-icons/hi';

const Navbar = ({ cartCount, onCartClick, setSearchQuery, onAccountClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Medicines', href: '#medicines' },
    { name: 'Categories', href: '#categories' },
    { name: 'Offers', href: '#offers' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
         
          <div className="flex items-center space-x-0 cursor-pointer group">
            <img 
              src="/logo.png" 
              alt="PharmaCare Logo" 
              className="w-8 h-8 md:w-10 md:h-10 object-contain group-hover:scale-110 transition-transform duration-300" 
            />
            <span className="text-2xl font-bold text-emerald-600">PharmaCare</span>
          </div>

      
          <div className="hidden lg:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

       
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search medicines..." 
                className="pl-10 pr-4 py-2 bg-gray-100 text-black border-transparent border rounded-full focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all w-48 lg:w-64"
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <HiOutlineSearch className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
            
            <button 
              onClick={onCartClick} 
              className="relative p-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-all"
            >
              <HiOutlineShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={onAccountClick}
              className="flex items-center space-x-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <HiOutlineUser size={20} />
              <span className="font-semibold text-sm">Account</span>
            </button>
          </div>

          <div className="lg:hidden flex items-center space-x-3">
            <button onClick={onCartClick} className="relative p-2 text-gray-600">
              <HiOutlineShoppingCart size={26} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-600 p-1 hover:bg-gray-100 rounded-md"
            >
              {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
            </button>
          </div>
        </div>
      </div>

    
      <div className={`lg:hidden bg-white border-t transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-4 pb-8 space-y-2">
          <div className="relative mb-4">
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-100 text-black rounded-lg outline-none"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <HiOutlineSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="block py-3 px-2 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-medium"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <button 
              onClick={() => {
                onAccountClick();
                setIsOpen(false);
              }}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
            >
              Login / Register
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
