import React from 'react';
import { HiCheckBadge, HiTruck, HiCreditCard, HiClock } from 'react-icons/hi2';

const features = [
  { 
    title: 'Genuine Products', 
    icon: <HiCheckBadge size={48} />, 
    desc: '100% authentic medicines sourced directly from certified manufacturers.',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  { 
    title: 'Fast Delivery', 
    icon: <HiTruck size={48} />, 
    desc: 'Quick doorstep delivery within 24 hours across the city.',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600'
  },
  { 
    title: 'Secure Payments', 
    icon: <HiCreditCard size={48} />, 
    desc: 'Fully encrypted and safe payment gateways for your peace of mind.',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  { 
    title: '24/7 Support', 
    icon: <HiClock size={48} />, 
    desc: 'Dedicated expert pharmacists available for consultation anytime.',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
            Why Choose <span className="text-emerald-600">PharmaCare?</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            We combine trust, speed, and safety to provide you with the best pharmaceutical experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="group relative p-8 rounded-[2rem] border border-gray-100 bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              {/* Card Background Decoration */}
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-[3rem] opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${f.bgColor}`}></div>
              
              <div className="relative z-10">
                <div className={`mb-6 inline-flex p-4 rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${f.bgColor} ${f.iconColor}`}>
                  {f.icon}
                </div>
                
                <h3 className="font-black text-xl text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {f.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed text-sm font-medium">
                  {f.desc}
                </p>
              </div>

              {/* Bottom Accent Bar */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-emerald-600 transition-all duration-500 group-hover:w-1/2 rounded-t-full"></div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0;
        }
      `}} />
    </section>
  );
};

export default WhyChooseUs;
