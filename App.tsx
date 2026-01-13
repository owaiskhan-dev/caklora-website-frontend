
import React from 'react';
import NavBar from './components/weged/NavBar';
import Hero from './components/layout/Hero';
import About from './components/layout/About';
import Cupcakes from './components/layout/Cupcakes';
import Contact from './components/layout/Contact';
import Footer from './components/weged/Footer';

const App: React.FC = () => {
  return (
    <div className="relative">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Cupcakes />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
