import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Profile from './components/Profile';
import PracticeAreas from './components/PracticeAreas';
import AIConsultant from './components/AIConsultant';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { ActiveSection } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [prefilledIdea, setPrefilledIdea] = useState('');
  const [prefilledResult, setPrefilledResult] = useState('');

  // Handle active navigation scrolling indicator updates
  useEffect(() => {
    const handleScroll = () => {
      const sections: ActiveSection[] = ['home', 'profile', 'practice', 'ai-check', 'contact'];
      const scrollPos = window.scrollY + 200; // Offset for header heights

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: ActiveSection) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Callback to move AI results over to the Contact Reservation Form
  const handleAutoFillContact = (ideaText: string, aiResultSummary: string) => {
    setPrefilledIdea(ideaText);
    setPrefilledResult(aiResultSummary);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] bg-mesh text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-brand-gold/30">
      
      {/* Sticky Premium Nav Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Sections */}
      <main>
        
        {/* Section 1: Hero Banner */}
        <Hero onNavigate={handleNavigate} />

        {/* Section 2: Attorney Bio Profile */}
        <Profile />

        {/* Section 3: Specialized Practices */}
        <PracticeAreas />

        {/* Section 4: AI Preliminary Assessment Diagnostic Utility */}
        <AIConsultant onAutoFillContact={handleAutoFillContact} />

        {/* Section 5: Direct Booking Contact Panel */}
        <ContactForm prefilledIdea={prefilledIdea} prefilledResult={prefilledResult} />

      </main>

      {/* Sticky Compliance Editorial Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
