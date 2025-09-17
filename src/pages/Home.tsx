import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import PropertyShowcase from '../components/PropertyShowcase';
import Amenities from '../components/Amenities';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Trust from '../components/Trust';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';

const Home: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <PropertyShowcase />
      <Amenities />
      <Testimonials />
      <CTA />
      <Trust />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Home;
