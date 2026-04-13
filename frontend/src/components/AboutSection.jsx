import React from 'react';
import { Soup, Clock, Award } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="about-section relative py-24 bg-gradient-to-b from-black to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Experience
            </h2>
            <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
            <p className="text-xl text-cream/90 max-w-3xl mx-auto leading-relaxed">
              Four years of perfecting the art of authentic Vietnamese cuisine
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left: Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-red-800/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1596663651065-2610b2bee786?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGhlcmJzfGVufDB8fHx8MTc3NjA0MDY4MXww&ixlib=rb-4.1.0&q=85"
                  alt="Fresh Vietnamese Ingredients"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-red-500/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600/20 p-3 rounded-lg">
                    <Soup className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      The Art of the Broth
                    </h3>
                    <p className="text-cream/80 leading-relaxed">
                      We specialize in the art of the broth, using only fresh ingredients and time-honored Vietnamese recipes to tantalize your palate. Each bowl is a masterpiece of flavor and tradition.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-red-500/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600/20 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Traditional Methods
                    </h3>
                    <p className="text-cream/80 leading-relaxed">
                      Our chefs bring decades of expertise, slow-simmering broths for hours to extract every layer of authentic Vietnamese flavor. Patience and tradition in every bowl.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-red-500/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-red-600/20 p-3 rounded-lg">
                    <Award className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Regional Diversity
                    </h3>
                    <p className="text-cream/80 leading-relaxed">
                      Selected specifically to bring the diverse flavors of all Vietnamese regions to Wichita. From North to South, experience authentic Vietnamese cuisine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
