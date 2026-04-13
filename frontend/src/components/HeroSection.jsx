import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { restaurantInfo } from '../data/mock';

const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1730900807088-8b5b4fcbd482?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxzdGVhbWluZyUyMHBobyUyMGJvd2x8ZW58MHx8fHwxNzc2MDQwNjc4fDA&ixlib=rb-4.1.0&q=85')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 px-6 py-2 rounded-full mb-8 backdrop-blur-sm animate-fade-in">
            <span className="text-red-500 text-sm font-medium uppercase tracking-wider">★ Wichita's Best</span>
          </div>

          {/* Main Headline */}
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Wichita's Definitive
            <span className="block text-red-500 mt-2">Pho Experience</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-xl sm:text-2xl text-cream mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up-delay">
            Authentic Vietnamese soul food, prepared with traditional methods and decades of expertise
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-delay">
            <button
              onClick={scrollToMenu}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-red-500/50 hover:scale-105"
            >
              View Our Menu
            </button>
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="w-full sm:w-auto bg-transparent border-2 border-cream hover:bg-cream hover:text-black text-cream px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Order To-Go
            </a>
          </div>

          {/* Quick Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-cream/80">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              <span className="text-sm">{restaurantInfo.address.city}, {restaurantInfo.address.state}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-cream/40 rounded-full" />
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-sm">{restaurantInfo.rating} ({restaurantInfo.totalReviews}+ reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-cream/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
