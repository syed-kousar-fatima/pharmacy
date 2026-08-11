import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaArrowUp } from 'react-icons/fa';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111827] text-gray-400 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl -mr-48 -mt-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-900/20">
                P
              </div>
              <h3 className="text-2xl font-black text-white tracking-tight">PharmaCare</h3>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Your trusted partner in health. We provide genuine medicines, wellness products, and expert care delivered right to your doorstep since 2010.
            </p>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {['Home', 'Medicines', 'Categories', 'Offers', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-emerald-500 hover:translate-x-2 transition-all duration-300 flex items-center">
                    <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">›</span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
              Categories
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {['Vitamins & Supplements', 'Personal Care', 'Baby Care', 'Health Devices', 'Skin Care'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-emerald-500 hover:translate-x-2 transition-all duration-300 block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <h4 className="text-white font-bold text-lg mb-8 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-emerald-600 rounded-full"></span>
            </h4>
            <ul className="space-y-5 text-sm font-medium">
              <li className="flex items-start space-x-3 group">
                <HiOutlineLocationMarker className="text-emerald-500 mt-1 shrink-0" size={20} />
                <span className="group-hover:text-gray-200 transition-colors">123 Health Street, Medical City, India</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <HiOutlinePhone className="text-emerald-500 shrink-0" size={20} />
                <span className="group-hover:text-gray-200 transition-colors">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <HiOutlineMail className="text-emerald-500 shrink-0" size={20} />
                <span className="group-hover:text-gray-200 transition-colors">support@pharmacare.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium">
            © 2026 <span className="text-emerald-500">PharmaCare</span>. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Sitemap</a>
          </div>
          
          {/* Scroll to top button */}
          <button 
            onClick={scrollToTop}
            className="p-3 bg-gray-800 hover:bg-emerald-600 text-white rounded-xl transition-all duration-300 group shadow-lg"
          >
            <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}} />
    </footer>
  );
};

export default Footer;
