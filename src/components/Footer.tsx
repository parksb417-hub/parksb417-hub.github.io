import { Scale, ChevronUp, ExternalLink, Globe, Phone, Mail } from 'lucide-react';
import { ActiveSection } from '../types';

interface FooterProps {
  onNavigate: (section: ActiveSection) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-slate-850 font-sans" id="app-footer">
      
      {/* Top Banner section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-850/60">
        
        {/* Left emblem brand */}
        <div className="md:col-span-5 text-left">
          <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white shadow shadow-blue-500/20 font-serif font-bold text-sm">
              朴
            </div>
            <div>
              <span className="font-serif font-bold text-base text-white block tracking-tight">박상범 변리사 개인 홈페이지</span>
              <p className="text-[10px] text-slate-400 font-light tracking-wide">레이블 특허법률사무소 대표변리사</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-light">
            변리사 시험 출제 법리 분석과 최고의 기술공학 역량으로 최적의 IP 영토를 확장해 드립니다. 대한민국 특허 장벽 선점을 위해 스타트업 및 창업가 여러분의 든든한 등대가 되겠습니다.
          </p>
        </div>

        {/* Milsol link map direct references */}
        <div className="md:col-span-4 text-left md:border-l md:border-slate-850 md:pl-8">
          <h4 className="text-xs font-bold text-blue-400 tracking-widest uppercase mb-3 sub-title">
            RABLE IP ASSOCIATIONS
          </h4>
          <div className="space-y-2.5">
            <a
              href="https://rableip.com"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-slate-300 hover:text-blue-400 transition-colors duration-200"
              id="footer-rable-link"
            >
              <Globe className="w-4 h-4 text-blue-400 shrink-0" />
              <span>레이블 특허법률사무소 공식 홈페이지</span>
              <ExternalLink className="w-3 h-3 text-slate-550 shrink-0" />
            </a>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Phone className="w-4 h-4 text-slate-550 shrink-0" />
              <span>대표 콜센터: 02-554-1590</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Mail className="w-4 h-4 text-slate-550 shrink-0" />
              <span>대표 이메일: contact@rableip.com</span>
            </div>
          </div>
        </div>

        {/* Quick Navigate & Scroll to Top button */}
        <div className="md:col-span-3 flex flex-col items-center md:items-end justify-center">
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-full bg-[#1e293b]/70 border border-slate-800 text-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer shadow mb-4"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <span className="text-[10px] text-slate-500 tracking-wider">BACK TO TOP</span>
        </div>

      </div>

      {/* Corporate Compliance disclosure / credit lines */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 font-sans font-light">
        
        {/* Compliance text in Korean standard */}
        <div className="text-center md:text-left space-y-1">
          <p>© 2026 박상범 변리사 개인 홈페이지 & 레이블 특허법률사무소. All rights reserved.</p>
          <p className="leading-relaxed">
            사업자등록번호: 220-14-XXXXX | 대표변리사: 박상범 | 서울특별시 강남구 테헤란로 151, M타워 11층<br />
            본 웹사이트에서 명시하는 가상 AI 사전 진단(Gemini AI)은 참고용 정보이며, 변리사법상의 정식 최종 등록 감정은 대면 대리 조언을 필수로 합니다.
          </p>
        </div>

        {/* Technical tag */}
        <div className="flex items-center gap-2 text-gray-600">
          <Scale className="w-4 h-4 text-gray-500" />
          <span>지식재산 자산보호 파트너십</span>
        </div>

      </div>

    </footer>
  );
}
