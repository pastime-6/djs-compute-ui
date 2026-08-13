import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Process } from './components/Process';
import { Domains } from './components/Domains';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { DataVisual } from './components/DataVisual';
import { Collaboration } from './components/Collaboration';
import { Culture } from './components/Culture';
import { TerminalSection } from './components/Terminal';
import { Stats } from './components/Stats';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { JoinModal } from './components/JoinModal';
import { CustomCursor } from './components/CustomCursor';

export const App: React.FC = () => {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'domains', 'projects', 'culture', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#030407] text-gray-100 relative selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Custom glowing cursor on desktop */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenJoinModal={() => setIsJoinModalOpen(true)} />

        {/* 2. Marquee Ticker */}
        <Marquee />

        {/* 3. About Section */}
        <About />

        {/* 4. Process Section ("How We Work") */}
        <Process />

        {/* 5. Domains Section ("Choose Your Stack") */}
        <Domains />

        {/* 6. Real-World Projects Section */}
        <Projects />

        {/* 7. Tech Stack Wall */}
        <TechStack />

        {/* 8. Data + Compute Visualization */}
        <DataVisual />

        {/* 9. Sister Committee Collaboration */}
        <Collaboration />

        {/* 10. Culture Section */}
        <Culture />

        {/* 11. Interactive Terminal Shell */}
        <TerminalSection onOpenJoinModal={() => setIsJoinModalOpen(true)} />

        {/* 12. Impact Statistics */}
        <Stats />

        {/* 13. Call to Action */}
        <CTA onOpenJoinModal={() => setIsJoinModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Join Application Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
};

export default App;
