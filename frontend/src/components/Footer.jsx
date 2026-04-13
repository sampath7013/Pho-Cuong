import React from 'react';
import { MapPin, Phone, Clock, Car, Wind } from 'lucide-react';
import { restaurantInfo } from '../data/mock';

const Footer = () => {
  return (
    <footer id="contact" className="footer bg-gradient-to-b from-slate-900 to-black border-t border-slate-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Column 1: About */}
          <div>
            <h3 
              className="text-3xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Pho Cuong
            </h3>
            <p className="text-cream/80 mb-6 leading-relaxed">
              Wichita's premier destination for authentic Vietnamese cuisine. Bringing the rich flavors of Vietnam to your table since 2020.
            </p>
            <div className="flex gap-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p className="text-cream/60 text-sm mt-2">
              {restaurantInfo.rating} rating from {restaurantInfo.totalReviews}+ reviews
            </p>
          </div>

          {/* Column 2: Hours */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-500" />
              Hours of Operation
            </h4>
            <div className="space-y-3 text-cream/80">
              <div className="flex justify-between">
                <span>Monday</span>
                <span className="text-red-400">{restaurantInfo.hours.monday}</span>
              </div>
              <div className="flex justify-between">
                <span>Tue - Sat</span>
                <span>{restaurantInfo.hours.tuesday}</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>{restaurantInfo.hours.sunday}</span>
              </div>
            </div>
          </div>

          {/* Column 3: Contact & Features */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-cream/80">
                <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="leading-relaxed">{restaurantInfo.address.full}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurantInfo.address.full)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-500 hover:text-red-400 text-sm inline-block mt-1 hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-cream/80">
                <Phone className="w-5 h-5 text-red-500" />
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="hover:text-red-500 transition-colors duration-300"
                >
                  {restaurantInfo.phone}
                </a>
              </div>

              <div className="pt-4 border-t border-slate-700/50">
                <p className="text-sm text-cream/60 mb-3 uppercase tracking-wider">Features</p>
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-2 text-sm text-cream/80 bg-slate-800/50 px-3 py-1.5 rounded-full">
                    <Car className="w-4 h-4 text-red-500" />
                    Free Parking
                  </span>
                  <span className="flex items-center gap-2 text-sm text-cream/80 bg-slate-800/50 px-3 py-1.5 rounded-full">
                    <Wind className="w-4 h-4 text-red-500" />
                    Air Conditioned
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-2xl">
            <h3 
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Ready to Experience Authentic Pho?
            </h3>
            <p className="text-white/90 mb-8 text-lg">
              Call us now to place your order for dine-in or to-go
            </p>
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="inline-block bg-white hover:bg-cream text-red-700 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Call {restaurantInfo.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-cream/60 text-sm">
            <p>&copy; {new Date().getFullYear()} Pho Cuong Vietnamese Restaurant. All rights reserved.</p>
            <p className="mt-2">Crafted with ❤️ in Wichita, Kansas</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
