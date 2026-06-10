import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, FileText, Fingerprint, Compass, ShieldAlert, CheckCircle, RefreshCw, Calendar, ArrowRight, BookOpen, Clock, Loader2 } from 'lucide-react';
import { AIConsultRequest, AIConsultResponse } from '../types';

interface AIConsultantProps {
  onAutoFillContact: (ideaText: string, aiResultSummary: string) => void;
}

export default function AIConsultant({ onAutoFillContact }: AIConsultantProps) {
  const [form, setForm] = useState<AIConsultRequest>({
    category: 'patent',
    title: '',
    description: '',
    isPriorChecked: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<AIConsultResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const loadingSteps = [
    '박상범 변리사 AI 상담 가상 위원 가동 중...',
    '학론 및 최신 지재권 대법원 판례 데이터베이스 참조 패치 중...',
    '제안된 발명(브랜드)의 고유 식별력 및 기술적 진보성 가용 전제 평가 중...',
    'Nice 상표 상품분류 또는 기술분류(IPC) 유사성 필터링 중...',
    '수출바우처 등 관련 국고 자금 지원 시너지 수혜 평가 매칭 중...',
    '최종 진단 보고서 데이터 구조화 및 마크다운 정산 중...',
  ];

  const loadingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startLoadingAnimation = () => {
    setLoadingStep(0);
    setIsLoading(true);
    setError(null);
    
    // Cycle through reassuring loading messages every 2.5 seconds
    loadingIntervalRef.current = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          return prev;
        }
        return prev + 1;
      });
    }, 2500);
  };

  const stopLoadingAnimation = () => {
    if (loadingIntervalRef.current) {
      clearInterval(loadingIntervalRef.current);
    }
    setIsLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || form.description.trim().length < 15) {
      setError('아이디어 설명을 최소 15자 이상 상세하게 작성해 주셔야 정확한 AI 진단이 가능합니다.');
      return;
    }

    startLoadingAnimation();

    try {
      const response = await fetch('/api/ai-consult', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('서버 분석 중 일시적인 지연이 발생했습니다. 잠시 후 다시 시도해 주시기 바랍니다.');
      }

      const data: AIConsultResponse = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || '상담 결과를 도출해내지 못했습니다. 네트워크 상황을 확인해 주세요.');
    } finally {
      stopLoadingAnimation();
    }
  };

  const handleReset = () => {
    setResult(null);
    setForm({
      category: 'patent',
      title: '',
      description: '',
      isPriorChecked: false,
    });
    setError(null);
  };

  // Triggers filling of the consultation request form at the bottom
  const handleProceedToBooking = () => {
    if (!result) return;
    
    const ideaSummary = `[유형]: ${
      form.category === 'patent' ? '특허/실용신안' :
      form.category === 'trademark' ? '상표' :
      form.category === 'design' ? '디자인' : '일반 지재권'
    }\n[명칭]: ${form.title || '미지정'}\n[설명]: ${form.description}`;

    const diagnosticResult = `[AI 예비 적합도]: ${result.suitabilityScore}점\n[추천 분류]: ${result.niceClassOrIPC}\n[주요 장애 요인]: ${result.potentialObstacles.join(', ')}\n[추천 전략]: ${result.recommendedStrategy}`;

    onAutoFillContact(ideaSummary, diagnosticResult);
  };

  return (
    <section id="ai-check" className="py-24 bg-transparent border-b border-slate-850 relative">
      {/* Decorative Brand Accent background elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[70%] h-[50%] bg-gradient-to-tr from-blue-600/5 via-transparent to-blue-900/5 rounded-full filter blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16" id="ai-check-header">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase sub-title mb-3">AI PRELIMINARY DIAGNOSTIC SYSTEM</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
            AI 특허·상표 장벽 예비 진단기
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-2xl mx-auto mt-4 font-light">
            가상의 박상범 대표변리사 AI 어시스턴트가 입력받은 정보를 토대로 지식재산 적합성, 필수 분류 범위, 핵심 거절 장벽 및 권리화 전략 로드맵을 즉석에서 검토해 드립니다.
          </p>
          <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-4" />
        </div>

        {/* Dynamic State Layout Container with Animations */}
        <AnimatePresence mode="wait">
          
          {/* STATE 1: LOADING STATE */}
          {isLoading && (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#1e293b]/70 rounded-lg border border-slate-800 shadow-2xl p-12 flex flex-col items-center justify-center min-h-[450px] backdrop-blur-md"
              id="ai-consult-loading"
            >
              <div className="relative mb-8">
                <Loader2 className="w-16 h-16 text-blue-500 animate-spin" />
                <Sparkles className="w-6 h-6 text-white absolute top-5 left-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">
                지능형 예비 적성 성향 분석 중
              </h3>
              
              {/* Dynamic status texts */}
              <div className="max-w-md text-center h-12 flex items-center justify-center">
                <p className="text-xs text-blue-400 font-sans tracking-wide animate-pulse">
                  {loadingSteps[loadingStep]}
                </p>
              </div>

              <div className="w-48 bg-[#0f172a] rounded-full h-1.5 mt-8 overflow-hidden">
                <div 
                  className="bg-blue-600 h-1.5 rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-2 font-mono">
                Step {loadingStep + 1} of {loadingSteps.length}
              </span>
            </motion.div>
          )}

          {/* STATE 2: INPUT FORM STATE */}
          {!isLoading && !result && (
            <motion.div
              key="input-form-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-[#1e293b]/70 rounded-lg border border-slate-800 shadow-2xl overflow-hidden text-left backdrop-blur-md"
              id="ai-consult-form-card"
            >
              <div className="bg-blue-600 p-6 flex items-center gap-3 border-b border-blue-500/10">
                <Sparkles className="w-6 h-6 text-white" />
                <div>
                  <h3 className="text-white font-serif font-bold text-lg">AI 지식재산권 일차 셀프 검토서</h3>
                  <p className="text-[11px] text-blue-100 font-sans font-light">출원 전 기본적인 장애 요인과 수혜 가능 정부 자금을 빠르게 파악하세요.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                
                {/* Error Banner if validation fails */}
                {error && (
                  <div className="p-4 bg-red-950/20 border-l-4 border-red-500 text-red-200 text-xs font-sans rounded rounded-l-none flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {/* 1. Category selection */}
                <div>
                  <label className="block text-xs font-sans font-bold text-white tracking-wider uppercase mb-3">
                    1. 지식재산권 대분류 유형 선택
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { id: 'patent', icon: <FileText className="w-4 h-4" />, label: '특허·실용신안', desc: '기술/IT S/W/기구' },
                      { id: 'trademark', icon: <Fingerprint className="w-4 h-4" />, label: '상표·브랜드', desc: '상호/로고 고유값' },
                      { id: 'design', icon: <Compass className="w-4 h-4" />, label: '디자인보호권', desc: 'UI/외관 형태' },
                      { id: 'general', icon: <Sparkles className="w-4 h-4" />, label: '종합 지재권', desc: '복합 자문/불분명' }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setForm({ ...form, category: cat.id as any })}
                        className={`p-4 rounded border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                          form.category === cat.id
                            ? 'border-blue-500 bg-blue-950/40 text-blue-400 font-bold'
                            : 'border-slate-800 hover:border-slate-700 bg-[#0f172a]/80 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className={`${form.category === cat.id ? 'text-blue-400' : 'text-slate-500'}`}>
                            {cat.icon}
                          </span>
                          {form.category === cat.id && (
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold block">{cat.label}</p>
                          <span className="text-[10px] text-slate-400 font-light mt-0.5 block">{cat.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Abstract title */}
                <div className="text-left">
                  <label className="block text-xs font-sans font-bold text-white tracking-wider uppercase mb-2">
                    2. 아이디어 임시 명칭 / 브랜드 명 (원하시는 가상의 이름)
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="예: 인공지능 배달루트 최적화 물류 엔진, RABLE-COFFEE"
                    className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-500 focus:border-blue-500 focus:bg-[#0f172a] rounded p-3 text-sm focus:outline-none transition-all duration-300 font-sans"
                  />
                </div>

                {/* 3. Detailed Description */}
                <div className="text-left">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-sans font-bold text-white tracking-wider uppercase">
                      3. 상세 아이디어 설명 (핵심 구성 요소)
                    </label>
                    <span className={`text-[10px] font-mono ${form.description.length >= 15 ? 'text-green-400' : 'text-slate-500'}`}>
                      {form.description.length}자 입력됨 (권장: 15자 이상)
                    </span>
                  </div>
                  <textarea
                    rows={5}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="아이디어의 핵심 내용을 자유롭게 설명해 주십시오. 기술특허라면 작동 단계나 인공지능 구조를, 상표라면 지정하고 싶은 주력 취급 업종이나 상품군을 기입해 주시면 변리 진단의 성능이 향상됩니다."
                    className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-500 focus:border-blue-500 focus:bg-[#0f172a] rounded p-3 text-sm focus:outline-none transition-all duration-300 font-sans resize-y"
                  />
                </div>

                {/* 4. Prechecking prior things */}
                <div className="bg-[#1e293b]/45 p-4 rounded border border-slate-800 flex items-center justify-between">
                  <div className="flex gap-3 items-start text-left">
                    <input
                      type="checkbox"
                      id="isPriorChecked"
                      checked={form.isPriorChecked}
                      onChange={(e) => setForm({ ...form, isPriorChecked: e.target.checked })}
                      className="w-4.5 h-4.5 mt-0.5 accent-blue-600 rounded bg-[#0f172a] text-blue-605 focus:ring-blue-500 cursor-pointer"
                    />
                    <label htmlFor="isPriorChecked" className="text-xs text-slate-305 leading-normal font-sans cursor-pointer">
                      <strong>간단 사전조사 여부</strong><br />
                      특허정보원(KIPRIS)이나 검색 포털을 통해 동종 유사 발명 또는 유사 이름 존재 여부를 아주 조금이라도 체크해 보셨거나, 스스로 가능성 의문이 든 적이 있습니까?
                    </label>
                  </div>
                </div>

                {/* Cautions note */}
                <p className="text-[10px] text-slate-500 leading-normal font-sans text-left">
                  ※ 본 진단기는 박상범 대표변리사의 다년간의 특허법 교습법리 및 심사 분석 공식을 학습한 가상의 생성형 진단 엔진(Gemini 3.5 기반)으로 산출되는 간이 상담 분석입니다. 구체적인 가부 판정 및 법률 효력 확보를 위해서는 최종적으로 변리사와 대면하여 세밀하게 정밀 수색 검증받으시는 것이 표준 절차입니다.
                </p>

                {/* Actions Trigger */}
                <div className="pt-4 border-t border-slate-800 text-right">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/10 border border-blue-500/20"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>박상범 변리사 가상 위원 연동 진단 시작</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </motion.div>
          )}

          {/* STATE 3: DIAGNOSTIC RESULT SCREEN */}
          {result && (
            <motion.div
              key="diagnostic-result-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#1e293b]/80 rounded-lg border border-slate-800 shadow-2xl overflow-hidden text-left backdrop-blur-md"
              id="ai-consult-result-card"
            >
              {/* Header block with Result Banner */}
              <div className="bg-[#0f172a] border-b border-slate-850 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
                  <div>
                    <span className="text-[10px] text-blue-400 font-bold tracking-widest font-sans uppercase">PRELIMINARY ASSESSMENT REPORT</span>
                    <h3 className="text-white font-serif font-bold text-lg">AI 예비 법리진단 분석보고서</h3>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 px-4 py-2 rounded text-xs transition-all duration-200 flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>새로운 진단 신청</span>
                </button>
              </div>

              {/* Main Body Grid */}
              <div className="p-8 space-y-8 font-sans">
                
                {/* 1. Suitability Gauge Row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-800 pb-8">
                  {/* Gauge indicator */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center border-r border-slate-800/80 pr-4">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      {/* Circular stroke */}
                      <svg className="w-full h-full transform -rotate-90">
                        <circle 
                          cx="72" 
                          cy="72" 
                          r="60" 
                          className="stroke-slate-800" 
                          strokeWidth="10" 
                          fill="transparent" 
                        />
                        <circle 
                          cx="72" 
                          cy="72" 
                          r="60" 
                          className="stroke-blue-500 transition-all duration-1000" 
                          strokeWidth="10" 
                          fill="transparent" 
                          strokeDasharray={376.8}
                          // 376.8 is 2 * pi * 60. Set strokeDashoffset representing suitabilityScore (e.g. 80/100 -> offset = 376.8 * 0.2)
                          strokeDashoffset={376.8 - (376.8 * result.suitabilityScore) / 100}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-4xl font-serif font-extrabold text-white tracking-tight">{result.suitabilityScore}</span>
                        <span className="text-xs text-slate-400 block -mt-1">/ 100점</span>
                      </div>
                    </div>
                    <span className="text-xs bg-blue-950/40 text-blue-400 font-bold px-3 py-1 rounded-full border border-blue-900/40 mt-4">
                      출원 가합 점수 (직관치)
                    </span>
                  </div>

                  {/* Summary brief columns */}
                  <div className="md:col-span-8 flex flex-col justify-center space-y-4 text-left">
                    <div>
                      <h4 className="text-xs font-bold text-slate-450 uppercase tracking-widest mb-1">RECOMMENDED CATEGORY</h4>
                      <p className="text-sm font-semibold text-blue-400 bg-blue-950/50 border border-blue-900/30 px-3 py-1.5 rounded inline-block">
                        {result.niceClassOrIPC}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-450 uppercase tracking-widest mb-1">CORE STRENGTH / EFFICIENCY</h4>
                      <p className="text-sm text-slate-350 leading-relaxed font-light">
                        {result.coreEfficiency}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Structured Bento breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Vulnerability Warnings card */}
                  <div className="bg-red-950/20 border border-red-900/30 text-slate-300 rounded-lg p-6 flex flex-col justify-between text-left">
                    <div>
                      <h4 className="text-xs font-bold text-red-400 tracking-wider flex items-center gap-2 mb-4">
                        <ShieldAlert className="w-4 h-4" />
                        예상 거절 사유 및 법리적 위험 요인
                      </h4>
                      <ul className="space-y-3">
                        {result.potentialObstacles.map((obs, idx) => (
                           <li key={idx} className="flex gap-2 items-start text-xs text-slate-300 font-light leading-relaxed">
                            <span className="text-red-400 font-bold mt-0.5 shrink-0">!</span>
                            <span>{obs}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="text-[10px] text-slate-500 inline-block font-sans mt-6">
                      *선행 유사특허/상표가 이미 등록된 경우 의견서 작성만으로는 회피가 어렵습니다.
                    </p>
                  </div>

                  {/* recommended Strategy card */}
                  <div className="bg-blue-950/20 border border-blue-900/30 text-slate-300 rounded-lg p-6 flex flex-col justify-between text-left">
                    <div>
                      <h4 className="text-xs font-bold text-blue-400 tracking-wider flex items-center gap-2 mb-4">
                        <Compass className="w-4 h-4 text-blue-400" />
                        박상범 변리사 제안 권리화 로드맵
                      </h4>
                      <p className="text-xs text-slate-305 leading-relaxed font-light">
                        {result.recommendedStrategy}
                      </p>
                    </div>
                    <p className="text-[10px] text-blue-400 inline-block font-sans mt-6 font-medium">
                      *수출바우처 참여 기업일 경우 해외 출원 국고 환급 최대 80% 지원 연계 가능
                    </p>
                  </div>

                </div>

                {/* 3. Formal Opinion Letter style */}
                <div className="bg-[#0f172a]/95 rounded-lg border border-slate-800 p-8 relative overflow-hidden text-left shadow-2xl">
                  {/* Letter background quote decor */}
                  <div className="absolute top-2 right-4 text-slate-800 font-serif text-8xl leading-none select-none">朴</div>
                  
                  <div className="border-b border-slate-850 pb-4 mb-6">
                    <span className="text-[10px] text-blue-450 tracking-widest uppercase block mb-1">ATTORNEY'S FORMAL COMMENTARY</span>
                    <h4 className="font-serif font-bold text-base text-white">대표변리사 박상범 분석 소견서</h4>
                  </div>
                  
                  {/* Detailed commentary formatted neatly */}
                  <div className="text-xs text-slate-300 font-sans leading-relaxed whitespace-pre-line font-light">
                    {result.consultantOpinion}
                  </div>

                  {/* Traditional representative signature block */}
                  <div className="mt-8 pt-6 border-t border-slate-850 flex justify-between items-end">
                    <div className="text-[10px] text-slate-500 font-serif">
                      레이블 특허법률사무소 <br />
                      LABEL INTELLECTUAL PROPERTY LAW FIRM
                    </div>
                    <div className="text-right font-serif flex items-center gap-2">
                      <div>
                        <span className="text-xs text-white font-bold block">대표변리사 박 상 범</span>
                        <span className="text-[10px] text-slate-400 font-sans tracking-wide block">SANG BUM PARK</span>
                      </div>
                      <div className="w-10 h-10 rounded border border-red-500/35 bg-red-950/60 flex items-center justify-center text-red-400 font-serif font-extrabold text-[11px] shadow-sm tracking-wide select-none">
                        대표특허
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Next steps list */}
                <div className="bg-[#1e293b]/90 border border-slate-800 rounded-lg p-6 text-left">
                  <h4 className="text-xs font-bold text-blue-400 tracking-wider flex items-center gap-2 mb-4 uppercase">
                    <BookOpen className="w-4 h-4 text-blue-400" />
                    변리사와 1:1 면담 시 최우선 법리 검토 체크리스트
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.nextSteps.map((step, idx) => (
                      <div key={idx} className="bg-[#0f172a]/60 rounded border border-slate-800/80 p-4 flex gap-3 items-start">
                        <div className="w-5 h-5 rounded-full bg-blue-950 text-blue-400 font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-xs text-slate-350 leading-normal font-light">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Call-to-action forwarding outcome */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <p className="text-xs text-slate-400 text-left">
                    본 시뮬레이션 데이터를 아래의 <strong>1:1 상담서</strong>로 즉시 자장 전송하여 정밀 무료 심층 변리 예약을 매칭하세요.
                  </p>
                  <button
                    onClick={handleProceedToBooking}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer border border-blue-500/20 shadow-lg shadow-blue-500/10 transition-all duration-300"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>진단 내용 전송 후 상담 예약하기</span>
                    <ArrowRight className="w-4 h-4 animate-pulse" />
                  </button>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </section>
  );
}
