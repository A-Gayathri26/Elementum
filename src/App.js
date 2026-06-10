import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  // Initialize scroll-reveal on all .reveal / .reveal-children elements
  useScrollReveal();

  return (
    <div className="app">
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <Hero />
        <About />
        <Testimonials />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
