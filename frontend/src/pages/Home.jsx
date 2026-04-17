import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import WhyPhoCuong from '../components/WhyPhoCuong';
import AmenitiesSection from '../components/AmenitiesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import GallerySection from '../components/GallerySection';
import Footer from '../components/Footer';
import Header from '../components/Header';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <WhyPhoCuong />
      <AmenitiesSection />
      <TestimonialsSection />
      <GallerySection />
      <Footer />
    </div>
  );
};

export default Home;
