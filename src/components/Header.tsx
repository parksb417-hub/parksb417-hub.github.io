import { Scale, Sparkles, Globe, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { ActiveSection } from '../types';

interface HeaderProps {
  activeSection: ActiveSection;
  onNavigate: (section: ActiveSection) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveSection; label: string }[] = [
    { id: 'home', label: '홈' },
    { id: 'profile', label: '변리사 소개' },
    { id: 'practice', label: '전문 분야' },
    { id: 'ai-check', label: 'AI 특허·상표 진단' },
    { id: 'contact', label: '1:1 상담 신청' },
  ];

  const handleNavClick = (sectionId: ActiveSection) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0f172a]/95 backdrop-blur-md shadow-md border-b border-slate-800/80 py-3'
          : 'bg-[#0f172a]/40 backdrop-blur-sm py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-md flex items-center justify-center text-white shadow-lg shadow-blue-900/35 group-hover:bg-blue-500 transition-colors duration-300">
            <Scale className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-lg text-white tracking-tight">박상범 변리사</span>
              <span className="text-[10px] bg-blue-950/60 text-blue-400 border border-blue-800/30 font-medium px-1.5 py-0.5 rounded-full uppercase scale-90">RABLE IP</span>
            </div>
            <p className="text-[10px] text-slate-450 font-sans tracking-widest font-light -mt-0.5">레이블 특허법률사무소</p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8 font-sans" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1.5 cursor-pointer ${
                activeSection === item.id
                  ? 'text-blue-400 font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4" id="header-actions">
          <a
            href="https://rableip.com"
            target="_blank"
            referrerPolicy="no-referrer"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors duration-200 font-sans"
            id="link-rable-website"
          >
            <Globe className="w-4.5 h-4.5" />
            <span>Rable IP 공식웹</span>
          </a>
          <button
            onClick={() => handleNavClick('ai-check')}
            className="bg-blue-600 text-white hover:bg-blue-500 px-4 py-2 rounded font-sans text-xs font-semibold tracking-wider shadow-lg shadow-blue-500/10 flex items-center gap-1.5 transition-all duration-300 cursor-pointer border border-blue-500/20"
            id="action-btn-ai-consult"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI 예비 분석
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-200 focus:outline-none p-1.5"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-auto left-0 right-0 bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-800 shadow-2xl py-6 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200 global-dropdown" id="mobile-nav-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-base py-2.5 font-medium border-b border-slate-800/55 flex items-center justify-between cursor-pointer ${
                activeSection === item.id ? 'text-blue-400 font-bold' : 'text-slate-350 hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {activeSection === item.id && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
            </button>
          ))}
          <div className="flex flex-col gap-3 pt-3">
            <a
              href="https://rableip.com"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 rounded border border-slate-800 py-2.5"
            >
              <Globe className="w-4 h-4" />
              <span>Rable IP 공식 법률사무소 홈페이지</span>
            </a>
            <button
              onClick={() => handleNavClick('ai-check')}
              className="bg-blue-600 hover:bg-blue-500 text-white text-center py-2.5 rounded font-bold text-sm shadow-lg shadow-blue-500/20 flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              AI 특허·상표 무료진단
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
