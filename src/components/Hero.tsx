import { motion } from 'motion/react';
import { Shield, Sparkles, ArrowRight, Award } from 'lucide-react';
import { ActiveSection } from '../types';

interface HeroProps {
  onNavigate: (section: ActiveSection) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden"
    >
      {/* Background elegant circles/lines */}
      <div className="absolute top-0 right-0 w-[40%] h-[70%] bg-gradient-to-b from-blue-600/10 to-transparent rounded-full filter blur-3xl opacity-60 -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-blue-900/10 rounded-full filter blur-2xl opacity-45 -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Message Block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left" id="hero-left-content">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 bg-[#1e293b]/70 px-3.5 py-1.5 rounded-full border border-slate-700/55 mb-6"
          >
            <Award className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase sub-title">
              레이블 특허법률사무소 · 대표변리사
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight editorial-title mb-6"
            id="hero-headline"
          >
            당신의 혁신적 아이디어가 <br className="hidden sm:inline" />
            <span className="text-blue-400 border-b-2 border-blue-500/30">강력한 독점 자산</span>이 되도록
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-slate-300 text-base sm:text-lg max-w-2xl font-sans font-light leading-relaxed mb-10"
            id="hero-subtitle"
          >
            수많은 AI/IT 신흥 스타트업부터 해외 수출 강소기업까지.<br />
            변리사 시험 출제 법리 및 특허법 전임강사의 심도 깊은 지식으로, 
            등록 그 이상의 비즈니스 경쟁력을 보장하는 지식재산(IP) 파트너십을 제공합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            id="hero-cta-buttons"
          >
            {/* Primary CTA - AI Preliminary Tool */}
            <button
              onClick={() => onNavigate('ai-check')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-sm tracking-wider shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer border border-blue-500/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI 지식재산 무상 진단해보기</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>

            {/* Secondary CTA - Direct Reservation */}
            <button
              onClick={() => onNavigate('contact')}
              className="bg-transparent hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-500 px-8 py-4 rounded-md font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Shield className="w-4 h-4 text-blue-450" />
              <span>1:1 변리사 상담 예약</span>
            </button>
          </motion.div>

          {/* Social Proof Marks */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 pt-8 border-t border-slate-850 flex flex-wrap gap-x-8 gap-y-4 text-slate-400 text-xs font-sans font-medium"
            id="hero-metrics"
          >
            <div>
              <span className="text-blue-400 mr-1.5 font-bold">1:1</span> 직접 소통 및 전략 밀착 설계
            </div>
            <div>
              <span className="text-blue-400 mr-1.5 font-bold">IT/AI/S/W</span> 고난도 융합 특허 특화
            </div>
            <div>
              <span className="text-blue-400 mr-1.5 font-bold">수출바우처</span> 지정 공식 특허 수행기관
            </div>
          </motion.div>
        </div>

        {/* Right Side Brand Image/Card Block */}
        <div className="lg:col-span-5 relative flex justify-center py-6" id="hero-right-visual">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full max-w-[380px] bg-[#1e293b]/90 rounded-lg shadow-2xl relative border border-slate-800 overflow-hidden backdrop-blur-md"
          >
            {/* Elegant Header Frame */}
            <div className="bg-blue-600 h-4 w-full" />
            
            <div className="p-8 font-sans">
              {/* Executive Seal */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">박상범 代表辨理士</h3>
                  <p className="text-[11px] text-blue-400 font-bold tracking-wider uppercase mt-1">SANG-BUM PARK</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-950/60 border border-blue-700/55 flex items-center justify-center text-blue-400 font-serif font-semibold text-lg shadow-inner">
                  朴
                </div>
              </div>

              {/* Pitch points */}
              <div className="space-y-4 mb-8 text-left">
                <div className="p-3 bg-[#0f172a]/70 rounded border border-slate-800/80 flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    <strong>특허법 전문 전임강사</strong><br />
                    수년간 한림법학원/윌비스에서 수천 명의 예비 변리사를 양성하며 다져진 절대적 학리 및 풍부한 법리 분석력
                  </p>
                </div>

                <div className="p-3 bg-[#0f172a]/70 rounded border border-slate-800/80 flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    <strong>스타트업 스케일업 자문</strong><br />
                    투자 유치(Series A/B) 및 기술 심사에 최적화된 맞춤형 특허 포트폴리오(특허망) 빌딩 전문
                  </p>
                </div>

                <div className="p-3 bg-[#0f172a]/70 rounded border border-slate-800/80 flex gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    <strong>글로벌 지식재산 거점</strong><br />
                    미국, 유럽, 일본, 중국 패밀리 출원 및 해외 진출 특허·상표 장벽 조기 진단
                  </p>
                </div>
              </div>

              {/* Rable Brand Footnote */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>RABLE INTELLECTUAL PROPERTY</span>
                <span className="text-blue-400 font-bold">LABEL IP</span>
              </div>
            </div>
            
            {/* Visual Gold Accent lines corner */}
            <div className="absolute bottom-0 right-0 w-16 h-1 bg-blue-500" />
            <div className="absolute bottom-0 right-0 w-1 h-16 bg-blue-500" />
          </motion.div>

          {/* Underlay Decorative Quote Frame */}
          <div className="absolute -bottom-6 -left-6 z-[-1] hidden sm:block">
            <span className="font-serif text-[180px] text-blue-500/5 leading-none">“</span>
          </div>
          <div className="absolute -top-6 -right-6 z-[-1] hidden sm:block">
            <span className="font-serif text-[180px] text-blue-500/5 leading-none uppercase">”</span>
          </div>
        </div>
      </div>
    </section>
  );
}
