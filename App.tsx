import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EconomyAnimation } from './components/EconomyAnimation';
import { ProjectGrid } from './components/ProjectGrid';
import { About } from './components/About';
import { Contributing } from './components/Contributing';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200">
      <Header />
      <main className="flex-grow">
        <Hero />
        <EconomyAnimation />
        <ProjectGrid />
        <About />
        <Contributing />
      </main>
      <Footer />
    </div>
  );
};

export default App;