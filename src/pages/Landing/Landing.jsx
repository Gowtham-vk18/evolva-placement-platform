import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import Features from '../../components/Features/Features';
import HowItWorks from '../../components/HowItWorks/HowItWorks';
import Statistics from '../../components/Statistics/Statistics';
import Testimonials from '../../components/Testimonials/Testimonials';
import FAQ from '../../components/FAQ/FAQ';
import Footer from '../../components/Footer/Footer';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation menu */}
      <Navbar />

      {/* Main sections */}
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Statistics />
        <Testimonials />
        <FAQ />
      </main>

      {/* Footer bar */}
      <Footer />
    </div>
  );
};

export default Landing;
