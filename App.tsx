import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Filter } from './components/Filter';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { About } from './components/About';
import { Booking } from './components/Booking';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="w-full overflow-x-hidden selection:bg-brand-bronze selection:text-brand-black">
      <Navbar />
      <Hero />
      <Philosophy />
      <Filter />
      <Services />
      <Process />
      <About />
      <Booking />
      <FAQ />
      <Footer />
    </main>
  );
}

export default App;