import React from 'react';

const Hero = () => {
    return (
       
        <section className="relative bg-gradient-to-br from-emerald-50 to-white pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden">
       
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-emerald-100 rounded-full opacity-50 blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-emerald-200 rounded-full opacity-30 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center relative z-10">
             
                <div className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left transition-all duration-1000 ease-out transform translate-y-0 opacity-100">
                    <div className="flex flex-col items-center md:items-start mb-6">
                        <span className="inline-block px-4 py-1.5 mb-3 text-sm font-bold tracking-wider text-emerald-700 uppercase bg-emerald-100 rounded-full animate-bounce">
                            Welcome to PharmaCare
                        </span>
                        <span className="text-emerald-500 font-bold text-sm tracking-widest uppercase">
                            Trusted by 10k+ Customers
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                        Your Health, <br />
                        <span className="text-emerald-600 relative inline-block">
                            Our Priority.
                            <svg className="absolute -bottom-2 left-0 w-full h-2 text-amber-400" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                            </svg>
                        </span>
                    </h1>

                    <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
                        Get genuine medicines, expert-curated vitamins, and healthcare essentials delivered to your doorstep in minutes. Trustworthy care for your family.
                    </p>

                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <button className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-500 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 active:scale-95">
                            Shop Medicines
                        </button>
                        <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-all duration-300 active:scale-95">
                            Explore Offers
                        </button>
                    </div>

                    <div className="mt-10 flex items-center justify-center md:justify-start space-x-6 text-sm text-gray-500 font-medium">
                        <div className="flex items-center">
                            <span className="text-emerald-500 mr-2">✓</span> Genuine Products
                        </div>
                        <div className="flex items-center">
                            <span className="text-emerald-500 mr-2">✓</span> Fast Delivery
                        </div>
                    </div>
                </div>

              
                <div className="md:w-1/2 relative group">
                    <div className="absolute inset-0 bg-emerald-400 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <div className="relative animate-float">
                        <img
                            src="/pharmacare.png"
                            alt="Pharmacy Professional"
                            className="w-full max-w-[600px] h-auto md:h-[500px] object-cover rounded-2xl shadow-2xl border-4 border-white transform transition-transform duration-500 group-hover:scale-[1.02] group-hover:rotate-1"
                        />

                      
                        <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl hidden md:block animate-fade-in-up">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 font-bold">
                                    %
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Flat Discount</p>
                                    <p className="text-sm font-bold text-gray-800">50% Off First Order</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
