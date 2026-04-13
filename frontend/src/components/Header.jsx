import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { restaurantInfo } from '../data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection('hero')}
              className="hover:opacity-80 transition-opacity duration-300"
            >
              <img 
                src="https://customer-assets.emergentagent.com/job_pho-cuong-wichita/artifacts/p07t4ymg_image.png"
                alt="Pho Cuong Vietnamese Noodle Soup"
                className="h-14 w-auto"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-cream hover:text-red-500 transition-colors duration-300 text-sm uppercase tracking-wider"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('menu')}
              className="text-cream hover:text-red-500 transition-colors duration-300 text-sm uppercase tracking-wider"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-cream hover:text-red-500 transition-colors duration-300 text-sm uppercase tracking-wider"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-cream hover:text-red-500 transition-colors duration-300 text-sm uppercase tracking-wider"
            >
              Contact
            </button>
            <a
              href={`tel:${restaurantInfo.phone}`}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full flex items-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">Order Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 hover:text-red-500 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-cream/10 pb-4">
            <nav className="flex flex-col space-y-4 pt-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-cream hover:text-red-500 transition-colors duration-300 text-left px-4 py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="text-cream hover:text-red-500 transition-colors duration-300 text-left px-4 py-2"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-cream hover:text-red-500 transition-colors duration-300 text-left px-4 py-2"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-cream hover:text-red-500 transition-colors duration-300 text-left px-4 py-2"
              >
                Contact
              </button>
              <a
                href={`tel:${restaurantInfo.phone}`}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 mx-4 transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">Order Now</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
