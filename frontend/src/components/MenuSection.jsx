import React, { useState } from 'react';
import { menuCategories } from '../data/mock';
import { Badge } from './ui/badge';

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);

  const activeData = menuCategories.find(cat => cat.id === activeCategory);

  return (
    <section id="menu" className="menu-section py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            From the Heart of Vietnam
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-xl text-cream/90 max-w-3xl mx-auto leading-relaxed">
            Discover authentic Vietnamese flavors crafted with passion and tradition
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-red-600 text-white shadow-lg shadow-red-500/30 scale-105'
                  : 'bg-slate-800 text-cream hover:bg-slate-700 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Active Category Content */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
            <h3 className="text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              {activeData.name}
            </h3>
            <p className="text-sm text-cream/60 italic mb-2">{activeData.vietnameseName}</p>
            <p className="text-cream/80 text-lg">{activeData.description}</p>
          </div>

          {/* Menu Items */}
          <div className="grid gap-6">
            {activeData.items.map((item) => (
              <div
                key={item.id}
                className="group bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-red-500/30 transition-all duration-300 overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row gap-6 p-6">
                  {/* Image (if available) */}
                  {item.image && (
                    <div className="sm:w-32 sm:h-32 w-full h-48 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <h4 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors duration-300">
                          {item.name}
                        </h4>
                        {item.featured && (
                          <Badge className="bg-red-600/20 text-red-500 border-red-500/30">
                            Featured
                          </Badge>
                        )}
                      </div>
                      {item.vietnameseName && (
                        <p className="text-sm text-cream/50 italic mb-1">{item.vietnameseName}</p>
                      )}
                      <p className="text-cream/70 leading-relaxed">{item.description}</p>
                    </div>

                    {/* Price */}
                    <div className="flex items-center sm:items-start">
                      {item.prices ? (
                        <div className="flex flex-col gap-1">
                          {item.prices.small && (
                            <div className="flex justify-between gap-3">
                              <span className="text-sm text-cream/60">S</span>
                              <span className="text-lg font-bold text-red-500">${item.prices.small.toFixed(2)}</span>
                            </div>
                          )}
                          {item.prices.medium && (
                            <div className="flex justify-between gap-3">
                              <span className="text-sm text-cream/60">M</span>
                              <span className="text-lg font-bold text-red-500">${item.prices.medium.toFixed(2)}</span>
                            </div>
                          )}
                          {item.prices.large && (
                            <div className="flex justify-between gap-3">
                              <span className="text-sm text-cream/60">L</span>
                              <span className="text-lg font-bold text-red-500">${item.prices.large.toFixed(2)}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-2xl font-bold text-red-500">
                          ${item.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-yellow-400 font-bold mb-6 text-lg uppercase tracking-wider bg-black/30 inline-block px-8 py-3 rounded-lg border-2 border-yellow-400/50">
            ⚠️ PRICE CAN CHANGE WITHOUT NOTICE
          </p>
          <a
            href="tel:+13162608218"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-red-500/50 hover:scale-105"
          >
            Call to Order Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
