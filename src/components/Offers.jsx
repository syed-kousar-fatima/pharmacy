import React from 'react';

const Offers = () => {
  return (
    <section id="offers" className="py-12 md:py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto group relative">
        {/* Main Banner Container */}
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden shadow-2xl">
          
          {/* Decorative Animated Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          {/* Text Content */}
          <div className="z-10 text-center md:text-left md:w-3/5 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-400 text-emerald-900 px-4 py-2 rounded-full shadow-lg animate-bounce">
              <span className="font-black text-lg">30% OFF</span>
              <span className="text-sm font-bold uppercase tracking-wider">Limited Offer</span>
            </div>
            
            <h2 className="text-3xl md:text-6xl font-black leading-tight">
              Get Up to 30% Off on <br/>
              <span className="text-amber-300">Health Essentials</span>
            </h2>
            
            <p className="text-emerald-50 text-lg md:text-xl max-w-md leading-relaxed opacity-90">
              Stock up on top-rated vitamins, supplements, and daily care products. Your wellness journey starts here with premium savings.
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button className="w-full sm:w-auto bg-white text-emerald-700 font-black py-4 px-10 rounded-2xl shadow-xl hover:bg-emerald-50 hover:-translate-y-1 active:scale-95 transition-all duration-300">
                Claim Offer Now
              </button>
              <p className="text-sm font-medium text-emerald-200">
                *Valid until August 20, 2026
              </p>
            </div>
          </div>

          {/* Visual Element / Image */}
          <div className="mt-12 md:mt-0 z-10 relative md:w-2/5 flex justify-center">
            {/* Background Glow for Image */}
            <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl scale-125"></div>
            
            <div className="relative animate-float transition-transform duration-700 group-hover:scale-105">
              <img 
                src="https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=600" 
                alt="Health Products" 
                className="rounded-[2rem] shadow-2xl rotate-6 w-64 md:w-96 border-8 border-white/10 backdrop-blur-sm"
              />
              
              {/* Floating Mini-Card */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-2xl hidden lg:block animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-emerald-900">
                    <p className="text-[10px] uppercase font-black opacity-50">Verified</p>
                    <p className="text-sm font-bold">Best Price</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(6deg); }
          50% { transform: translateY(-20px) rotate(8deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default Offers;
