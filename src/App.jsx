import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeBanner />
        <StorySection />
        <MenuSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
