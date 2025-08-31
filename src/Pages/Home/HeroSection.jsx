import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Company Name */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-4 tracking-tight leading-tight">
          <span className="text-teal-900 bg-white bg-opacity-95 px-6 py-3 rounded-lg shadow-lg inline-block">
            Khaleda Enterprise
          </span>
        </h1>
        
        {/* Tagline */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-100 mb-6 font-light tracking-wide">
          Bangladesh's Finest Seafood Exporters
        </h2>
        
        {/* Company Description */}
        <p className="text-base sm:text-lg lg:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed font-light">
          Connecting Bangladesh's premium seafood to global markets with excellence, 
          quality, and sustainable practices for over two decades.
        </p>
        
        {/* CTA Button */}
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-teal-300 focus:ring-opacity-50">
          Get in Touch
        </button>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white border-opacity-70 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white bg-opacity-70 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black to-opacity-20"></div>
        
        {/* Corner decorative elements */}
        <div className="absolute top-8 right-8 w-20 h-20 border-2 border-teal-400 border-opacity-30 rounded-full hidden lg:block"></div>
        <div className="absolute bottom-8 left-8 w-16 h-16 border-2 border-teal-400 border-opacity-30 rounded-full hidden lg:block"></div>
      </div>
    </div>
  );
};

export default HeroSection;