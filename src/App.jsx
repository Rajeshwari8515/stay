import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Comparison from './components/Comparison';
import AddOns from './components/AddOns';
import Solutions from './components/Solutions';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Comparison />
      <AddOns />
      <Solutions />
      <Footer />
    </>
  );
}

export default App;
