import React from 'react';
import { ChefHat, Clock, Star } from 'lucide-react';
import { features, restaurantInfo } from '../data/mock';

const WhyPhoCuong = () => {
  const iconMap = {
    'chef-hat': ChefHat,
    'clock': Clock,
    'star': Star
  };

  return (
    <section className="why-section py-24 bg-black relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-red-600/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-red-800/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why Pho Cuong?
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-xl text-cream/90 max-w-3xl mx-auto leading-relaxed">
            Excellence in every aspect of Vietnamese cuisine
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {features.map((feature) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className="group bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-slate-700/50 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10 hover:scale-105"
              >
                <div className="bg-red-600/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {feature.title}
                </h3>
                <p className="text-cream/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700/50 p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-red-500">4+</div>
              <div className="text-cream/70 uppercase tracking-wider text-sm">Years of Excellence</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-red-500">{restaurantInfo.rating}</div>
              <div className="text-cream/70 uppercase tracking-wider text-sm">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-red-500">{restaurantInfo.totalReviews}+</div>
              <div className="text-cream/70 uppercase tracking-wider text-sm">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyPhoCuong;
