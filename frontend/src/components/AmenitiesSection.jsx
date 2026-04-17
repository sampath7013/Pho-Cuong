import React from 'react';
import { 
  Accessibility, ParkingSquare, Armchair, Utensils, ShoppingBag, Truck, 
  Coffee, Award, Sun, Moon, User, Heart, Leaf, Zap, IceCream, 
  Smile, VolumeX, CalendarCheck, CreditCard, Smartphone, Baby, 
  ParkingCircle, MapPin, CheckCircle, Users, UtensilsCrossed
} from 'lucide-react';
import { amenitiesAndServices } from '../data/mock';

const AmenitiesSection = () => {
  const iconMap = {
    'accessibility': Accessibility,
    'parking-square': ParkingSquare,
    'armchair': Armchair,
    'utensils': Utensils,
    'shopping-bag': ShoppingBag,
    'truck': Truck,
    'coffee': Coffee,
    'award': Award,
    'sun': Sun,
    'moon': Moon,
    'user': User,
    'heart': Heart,
    'leaf': Leaf,
    'zap': Zap,
    'ice-cream': IceCream,
    'concierge': UtensilsCrossed,
    'smile': Smile,
    'volume-x': VolumeX,
    'calendar-check': CalendarCheck,
    'credit-card': CreditCard,
    'smartphone': Smartphone,
    'baby': Baby,
    'parking-circle': ParkingCircle,
    'map-pin': MapPin,
    'check-circle': CheckCircle
  };

  const sections = [
    { title: "♿ Accessibility", data: amenitiesAndServices.accessibility, color: "blue" },
    { title: "🍽️ Service Options", data: amenitiesAndServices.serviceOptions, color: "green" },
    { title: "⭐ Highlights", data: amenitiesAndServices.highlights, color: "yellow" },
    { title: "🕐 Popular For", data: amenitiesAndServices.popularFor, color: "orange" },
    { title: "🍜 Offerings", data: amenitiesAndServices.offerings, color: "red" },
    { title: "🎯 Atmosphere", data: amenitiesAndServices.atmosphere, color: "purple" },
    { title: "💳 Payment Options", data: amenitiesAndServices.payments, color: "indigo" },
    { title: "👶 Family Friendly", data: amenitiesAndServices.children, color: "pink" },
    { title: "🅿️ Parking", data: amenitiesAndServices.parking, color: "teal" }
  ];

  return (
    <section className="amenities-section py-24 bg-gradient-to-b from-black to-slate-900" id="amenities">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Amenities & Services
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mb-6" />
          <p className="text-xl text-cream/90 max-w-3xl mx-auto leading-relaxed">
            Everything you need for a comfortable and enjoyable dining experience
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700/50 hover:border-red-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10"
            >
              <h3 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-700">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.data.map((item, itemIdx) => {
                  const IconComponent = iconMap[item.icon];
                  return (
                    <li key={itemIdx} className="flex items-center gap-3 text-cream/80">
                      {IconComponent && <IconComponent className="w-5 h-5 text-red-500 flex-shrink-0" />}
                      <span className="text-sm">{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick Summary Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Fully Accessible & Family-Friendly
          </h3>
          <p className="text-white/90 text-lg">
            Wheelchair accessible • Free parking • Kid-friendly • All payment methods accepted
          </p>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
