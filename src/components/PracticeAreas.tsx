import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Fingerprint, Compass, ShieldCheck, CheckSquare, Award } from 'lucide-react';

interface PracticeItem {
  icon: React.ReactNode;
  tag: string;
  title: string;
  description: string;
  details: string[];
}

export default function PracticeAreas() {
  const practices: PracticeItem[] = [
    {
      icon: <Cpu className="w-6 h-6 text-blue-400" />,
      tag: 'PATENTS & UTILITY MODELS',
      title: '인공지능(AI) 및 융복합 IT 특허',
      description: '급변하는 이머징 테크 분야의 지재권 선점이 무엇보다 중요합니다. 인공지능 알고리즘, 모바일 서비스 플랫폼, 클라우드, 블록체인 등 고난도 기술을 권리화합니다.',
      details: [
        'AI/ML 모델 메커니즘 특허 명세서 개발',
        'BM(비즈니스 모델) 특허 회피 설계 및 우회 출원',
        '정보기술(IT) 하드웨어/소프트웨어 전 단계 출원',
        '의견제출통지서(OA) 심사 대응 및 기술 설명회 직접 개최',
      ],
    },
    {
      icon: <Fingerprint className="w-6 h-6 text-blue-400" />,
      tag: 'TRADEMARKS & BRANDS',
      title: '상표·디자인 독점권 및 브랜드 보호',
      description: '회사의 로고나 이름, 디자인은 고객과의 약속이자 자산입니다. 단순한 출원을 넘어 상표 식별력을 진단하고 완벽한 영토적 지배권을 형성합니다.',
      details: [
        '상호, 로고, 애플리케이션 브랜드 다각적 선행 상표조사',
        '식별력 불합격 사유 방지 회피 가이드 설계',
        'UI/UX, 모바일 GUI 및 입체적인 디자인권 정밀 등록',
        '국제상표(마드리드 시스템) 및 해외 한 번에 대응하는 패키지',
      ],
    },
    {
      icon: <Compass className="w-6 h-6 text-blue-400" />,
      tag: 'IP STRATEGY CONSULTING',
      title: '스타트업 최적화 밀착 IP 성장 경영',
      description: '스타트업의 비즈니스 시나리오를 설계하여 투자 가치를 높입니다. 특허망(Patent Mesh)을 촘촘히 엮어 경쟁사의 모방 진입을 원천적으로 봉쇄합니다.',
      details: [
        '투자 유치(Series A/B) 대비 기술 실사 지원 및 지재권 가치 평가',
        '경쟁사 타겟 분석 및 IP 침해 경고장 대응',
        '맞춤형 특허 맵(Patent Mapping) 수립을 통한 R&D 위험 관리',
        '1:1 전담 계약을 통한 스타트업 상임 변리사 고문 역할 수행',
      ],
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
      tag: 'GOVERNMENT SUBSIDIARIES',
      title: '정부지원사업 연계 (수출지원바우처)',
      description: '레이블 특허법률사무소는 정부 지정 지식재산권 지원사업 공식 수행기관입니다. 바우처를 통해 기업 자부담금 최소 20% 이내로 원스톱 국내외 출원이 가능합니다.',
      details: [
        '수출바우처(수출지원기반활용) 최고 평정 지정 기관 역량',
        '지식재산(IP) 나래 프로그램 및 스타트업 바우처 연계',
        '해외 특허 전단 사후 정산 및 국고 환급 행정 일임',
        'IP-R&D 전담 전략 지원 및 비용 절감 시너지 최대화',
      ],
    },
  ];

  return (
    <section id="practice" className="py-24 bg-transparent border-b border-slate-850">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16" id="practice-section-title">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase sub-title mb-3">KEY SERVICES & ADVANTAGES</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
            레이블 특허만의 독자적 전문 분야
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-2xl mx-auto mt-4 font-light">
            의뢰인의 사업적 특장점을 심층 관찰하여 비즈니스 모델에 정확하게 밀착되는 최상의 독점 자산을 설계합니다.
          </p>
          <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-4" />
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="practice-grid">
          {practices.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="bg-[#1e293b]/70 rounded-lg shadow-xl border border-slate-800 p-8 flex flex-col justify-between transition-all duration-300 relative group text-left"
            >
              {/* Top Bar Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-slate-800 group-hover:bg-blue-500 transition-colors duration-300 rounded-t-lg" />
              
              <div>
                {/* Icon & Service Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded bg-[#0f172a] border border-slate-800/80 flex items-center justify-center text-blue-400 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <span className="text-[10px] text-blue-400 font-bold font-sans tracking-widest bg-blue-950/50 border border-blue-900/40 px-2.5 py-1 rounded">
                    {item.tag}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="font-serif font-bold text-xl text-white mb-3 group-hover:text-blue-400 transition-colors duration-200">
                  {item.title}
                </h3>

                {/* Service Short Copy */}
                <p className="text-xs text-slate-400 leading-relaxed font-light mb-6">
                  {item.description}
                </p>
              </div>

              {/* Service bullet list in clear grid layout */}
              <div className="border-t border-slate-800 pt-6 mt-auto">
                <h4 className="text-[11px] font-sans font-bold text-white tracking-wider uppercase mb-3 flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  실질적 핵심 서비스 범위
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {item.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex gap-2 items-start text-xs font-sans font-light leading-relaxed text-slate-350">
                      <span className="text-blue-450 font-bold mt-0.5 shrink-0">·</span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Government Scheme Callout */}
        <div className="mt-16 bg-[#1e293b]/50 text-slate-100 rounded-lg p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden text-left border border-slate-800" id="gov-benefit-callout">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 rounded-full filter blur-xl" />
          <div className="z-10 max-w-3xl">
            <span className="text-[10px] text-blue-450 tracking-widest font-bold uppercase block mb-1">국고 자금 지원을 통한 지식재산 확보</span>
            <h3 className="text-xl font-serif font-bold mb-3 text-white flex items-center gap-2">
              <Award className="w-5.5 h-5.5 text-blue-400" />
              수출기업·스타트업을 위한 특허 출원 국가지원 혜택
            </h3>
            <p className="text-xs text-slate-350 font-sans font-light leading-relaxed">
              레이블 특허법률사무소는 검증받은 공식 특허 수행 기관으로서 지식재산 바우처, 수출바우처 한도를 적극 활용해 드립니다.<br />
              고비용의 해외 <strong>PCT 특허 출원, 해외 디자인, 해외 상표 등록</strong> 비용의 최대 70~80%에 대해 정부 무상 보조금 정산 처리를 완벽하게 대행합니다.
            </p>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('ai-check');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="z-10 whitespace-nowrap bg-blue-600 hover:bg-blue-500 text-white rounded px-6 py-3 font-semibold text-xs transition-all duration-300 cursor-pointer shadow-lg shadow-blue-500/10 border border-blue-500/20"
          >
            지원 대상 자격 어림 알아보기
          </button>
        </div>

      </div>
    </section>
  );
}
