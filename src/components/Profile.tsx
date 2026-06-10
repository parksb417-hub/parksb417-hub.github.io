import { motion } from 'motion/react';
import { BookOpen, Award, CheckCircle2, FileText, ChevronRight, GraduationCap } from 'lucide-react';

export default function Profile() {
  const coreCompetencies = [
    '고전 IT부터 최신 AI, Web3, 블록체인 등 최신 복합 융합 기술의 높은 이해도',
    '수천 건의 특허 명세서 직접 설계 및 심사관 면담 대응을 통한 독보적 등록률',
    '특허법 전임 강사의 차별화된 학리 분석력을 바탕으로 한 특허 분쟁/심판 대리',
    '정부지원사업(수출바우처, 지식재산 바우처) 최고 등급 매칭 및 스타트업 경영 컨설팅',
  ];

  const credentials = {
    education: [
      { year: '졸업', title: '연세대학교 공과대학 전기전자공학부 학사' },
      { year: '수료', title: 'Intellectual Property (IP) 최고위 전문 과정 이수' },
    ],
    experience: [
      { period: '현재', title: '레이블(RABLE) 특허법률사무소 대표변리사' },
      { period: '현재', title: '윌비스(Willbes) 한림법학원 특허법 전임강사' },
      { period: '지정', title: '정부 지원사업(수출바우처) 공식 지재권 수행기관 대표변리사' },
      { period: '자문', title: '연구개발특구진흥재단 및 창업진흥원 스타트업 전문가 자문위원' },
      { period: '전적', title: '대형 특허법인 IT/전자/BM 전담 파트너급 변리사' },
    ],
    publications: [
      { year: '저서', title: '「특허법 정리」 - 변리사 시험 대비 스테디셀러 기본서 (도서출판 더블록)' },
      { year: '저서', title: '「특허법 사례 정리」 - 2차 시험 핵심 쟁점 및 모범답안집' },
      { year: '저서', title: '「특허법 조문정리 및 기출문제 완벽해설」' },
      { year: '대표교재', title: '대표수험서 다수 집필 및 전문 법률 평론 수록' },
    ]
  };

  return (
    <section id="profile" className="py-24 border-b border-slate-850 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16" id="profile-section-title">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase sub-title mb-3">ATTORNEY BIOGRAPHY</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
            박상범 대표변리사를 소개합니다
          </h2>
          <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-4" />
        </div>

        {/* Dynamic Dual Grid Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block - Message & Credentials */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative mb-6">
              {/* Profile Card Silhouette Icon overlay for dynamic modern illustration */}
              <div className="w-48 h-48 rounded-full bg-[#1e293b]/70 border-4 border-slate-850 shadow-2xl flex items-center justify-center text-slate-300 relative overflow-hidden group">
                <GraduationCap className="w-24 h-24 text-slate-400 hover:scale-110 hover:text-blue-450 transition-all duration-300" />
                <div className="absolute bottom-0 left-0 right-0 bg-blue-950/90 text-slate-300 text-[10px] py-1 text-center select-none font-sans">
                  S.B. PARK
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs font-bold py-1.5 px-3 rounded shadow-lg flex items-center gap-1 border border-blue-500/20">
                <Award className="w-3.5 h-3.5" />
                <span>제50회 합격</span>
              </div>
            </div>

            <h3 className="font-serif font-bold text-2xl text-white mt-4 mb-1">박상범 변리사</h3>
            <p className="text-sm text-blue-400 font-medium tracking-wide mb-6">레이블 특허법률사무소 대표</p>

            <div className="space-y-4 text-left border-t border-slate-850 pt-6 w-full">
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                "변리사의 법리 깊이가 특허의 방어막 두께를 결정합니다. 법률 원문 조사부터 심사관 조율, 대안 설계까지 전 단계를 대표변리사가 직접 밀착 통제해야만 승소하는 지식재산권을 빌딩할 수 있습니다."
              </p>
              <div className="bg-[#1e293b]/50 p-4 rounded-md border border-slate-800">
                <span className="font-serif text-xs font-bold text-white block mb-1">☎ 직통 연락선</span>
                <span className="font-mono text-sm text-blue-400 block select-all font-semibold">contact@rableip.com</span>
                <span className="text-[11px] text-slate-400 mt-1 block">Rable IP 문의: 02-554-1590</span>
              </div>
            </div>
          </div>

          {/* Right Block - Expanded Categories & Timelines */}
          <div className="lg:col-span-8 space-y-10" id="profile-right-content">
            
            {/* Core Competencies Bento Box */}
            <div className="bg-[#1e293b]/70 text-slate-200 p-8 rounded-lg shadow-xl relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full filter blur-xl -z-10" />
              <h4 className="font-serif font-bold text-lg text-blue-400 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                차별화된 핵심 전문 역량
              </h4>
              <ul className="space-y-4 text-left">
                {coreCompetencies.map((comp, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-3 items-start text-sm font-sans font-light leading-relaxed text-slate-300"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Profile Timelines Accordion style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Academic & Experience Column */}
              <div className="space-y-6 text-left">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="font-serif font-bold text-white text-lg flex items-center gap-2">
                    <FileText className="w-4.5 h-4.5 text-blue-400" />
                    학력 및 약력
                  </h4>
                </div>
                
                <div className="space-y-4">
                  {credentials.education.map((edu, idx) => (
                    <div key={idx} className="flex gap-4 items-start font-sans">
                      <span className="bg-blue-950/80 text-blue-400 border border-blue-800/20 text-[10px] font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
                        {edu.year}
                      </span>
                      <p className="text-xs text-slate-350 leading-normal font-medium">{edu.title}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 space-y-4">
                  {credentials.experience.map((exp, idx) => (
                    <div key={idx} className="flex gap-4 items-start font-sans">
                      <span className="bg-slate-800 text-slate-300 border border-slate-700/60 text-[10px] font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
                        {exp.period}
                      </span>
                      <p className="text-xs text-slate-350 leading-normal font-medium">{exp.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publications & Tutoring Column */}
              <div className="space-y-6 text-left">
                <div className="border-b border-slate-800 pb-3">
                  <h4 className="font-serif font-bold text-white text-lg flex items-center gap-2">
                    <BookOpen className="w-4.5 h-4.5 text-blue-400" />
                    학술 저술 및 교육 약력
                  </h4>
                </div>

                <div className="bg-[#0f172a]/70 p-3.5 rounded border border-slate-800 mb-4">
                  <span className="text-[10px] text-blue-400 font-bold font-sans tracking-wider block mb-1">WILLBES LAW SCHOOL</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">
                    대한민국 변리사 법률 자격시험 최선두 수험기관인 <strong>윌비스 한림법학원</strong>에서 예비 특허 법률가들에게 특허 법리를 수년간 정식 강습하고 출제 메커니즘을 규정하는 대표 교육 위원입니다.
                  </p>
                </div>

                <div className="space-y-4">
                  {credentials.publications.map((pub, idx) => (
                    <div key={idx} className="flex gap-4 items-start font-sans">
                      <span className="bg-blue-950/40 text-blue-400 border border-blue-850/30 text-[10px] font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
                        {pub.year}
                      </span>
                      <p className="text-xs text-slate-350 leading-normal font-light">{pub.title}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
