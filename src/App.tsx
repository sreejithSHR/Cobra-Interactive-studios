import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Showcase from './components/Showcase';
import Partners from './components/Partners';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <Hero />
      <About />
      <Works />
      <Showcase />
      <Partners />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;