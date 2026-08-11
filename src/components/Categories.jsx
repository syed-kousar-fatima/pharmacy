import React from 'react';
import { 
  HiOutlineBeaker, 
  HiOutlineLightningBolt, 
  HiOutlineHeart, 
  HiOutlineShieldCheck, 
  HiOutlineUserGroup, 
  HiOutlineSparkles 
} from 'react-icons/hi';

const categories = [
  { 
    name: 'Medicines', 
    icon: <HiOutlineBeaker size={40} />, 
    desc: 'Prescription & OTC drugs',
    color: 'bg-blue-50 text-blue-600'
  },
  { 
    name: 'Vitamins', 
    icon: <HiOutlineLightningBolt size={40} />, 
    desc: 'Daily health supplements',
    color: 'bg-amber-50 text-amber-600'
  },
  { 
    name: 'Personal Care', 
    icon: <HiOutlineHeart size={40} />, 
    desc: 'Hygiene & wellness',
    color: 'bg-rose-50 text-rose-600'
  },
  { 
    name: 'Baby Care', 
    icon: <HiOutlineUserGroup size={40} />, 
    desc: 'Gentle care for infants',
    color: 'bg-purple-50 text-purple-600'
  },
  { 
    name: 'Health Devices', 
    icon: <HiOutlineShieldCheck size={40} />, 
    desc: 'Monitoring equipment',
    color: 'bg-emerald-50 text-emerald-600'
  },
  { 
    name: 'Skin Care', 
    icon: <HiOutlineSparkles size={40} />, 
    desc: 'Dermatology essentials',
    color: 'bg-cyan-50 text-cyan-600'
  },
];

const Categories = ({ setSelectedCategory }) => {
  return (
    <section id="categories" className="py-12 md:py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Shop by <span className="text-emerald-600">Category</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Browse our wide range of pharmaceutical and healthcare products organized by category for your convenience.
          </p>
        </div>

        {/* Grid layout: 1 col on mobile, 2 on tablet, 3 on laptop/desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={() => setSelectedCategory(cat.name)}
              className="group relative bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
            >
              {/* Animated Background Blob */}
              <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-10 transition-transform duration-700 group-hover:scale-[3] ${cat.color}`}></div>
              
              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-4 sm:space-y-0 sm:space-x-6">
                <div className={`p-4 rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shrink-0 ${cat.color}`}>
                  {cat.icon}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {cat.desc}
                  </p>
                  
                  <div className="mt-4 hidden sm:flex items-center text-emerald-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                    Browse Category 
                    <span className="ml-2">→</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
