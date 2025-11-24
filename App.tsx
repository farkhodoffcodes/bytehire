import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import InfoCards from './components/InfoCards';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-emerald-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <InfoCards />
      </main>
      
      <footer className="py-8 text-center text-gray-600 text-xs border-t border-white/5">
        <p>© 2024 ByteHire Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;