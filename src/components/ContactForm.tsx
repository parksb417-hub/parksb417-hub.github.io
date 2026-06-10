import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scale, Phone, Mail, MapPin, CheckCircle, Train, Printer, Loader2, Calendar } from 'lucide-react';

interface ContactFormProps {
  prefilledIdea: string;
  prefilledResult: string;
}

export default function ContactForm({ prefilledIdea, prefilledResult }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    consultType: 'domestic-patent',
    prefDate: '',
    ideaDetail: '',
    aiSummary: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-fill fields if the user clicked "전송 후 예약하기" in the AI diagnostic panel
  useEffect(() => {
    if (prefilledIdea || prefilledResult) {
      setFormData((prev) => ({
        ...prev,
        ideaDetail: prefilledIdea,
        aiSummary: prefilledResult,
      }));
      // Smoothly scroll down to the contact form so they can complete the booking immediately
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [prefilledIdea, prefilledResult]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate scheduling processing for 1.8 seconds, then trigger success
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto-reset after a short while
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          consultType: 'domestic-patent',
          prefDate: '',
          ideaDetail: '',
          aiSummary: '',
        });
      }, 7000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-transparent border-b border-slate-850">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16" id="contact-section-title">
          <p className="text-blue-400 text-xs font-bold tracking-widest uppercase sub-title mb-3">CONSULTATION & RESERVATION</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
            1:1 심층 상담 예약 신청
          </h2>
          <p className="text-slate-400 font-sans text-sm max-w-2xl mx-auto mt-4 font-light">
            작성해 주신 지식재산 구상안은 변리사법 제21조(비밀보호 조서)에 의거하여 강력한 비밀유지가 보장됩니다.
          </p>
          <div className="w-12 h-0.5 bg-blue-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Contact Cards & Access Road Maps */}
          <div className="lg:col-span-5 space-y-6 text-left" id="contact-left-details">
            
            <div className="bg-[#1e293b]/70 text-slate-100 rounded-lg p-8 shadow-xl relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-36 h-36 bg-blue-600/5 rounded-full filter blur-xl" />
              
              <h3 className="font-serif font-bold text-lg text-blue-400 mb-6 border-b border-slate-800 pb-4">
                레이블 특허법률사무소 본사
              </h3>
              
              <div className="space-y-5 font-sans">
                {/* 1. Address pin */}
                <div className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-450 font-bold block mb-0.5">ADDRESS</span>
                    <p className="text-sm font-light text-slate-300">
                      서울특별시 강남구 테헤란로 151, M타워 11층 (역삼동)
                    </p>
                    <span className="text-[11px] text-blue-400 font-light block mt-1">
                      역삼역 5번 출구 방향 도보 2분 거리
                    </span>
                  </div>
                </div>

                {/* 2. Phone line */}
                <div className="flex gap-4 items-start">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-450 font-bold block mb-0.5">TELEPHONE</span>
                    <span className="text-sm font-semibold block select-all text-white">02-554-1590</span>
                    <span className="text-[11px] text-slate-400 mt-0.5 block font-light">해외 문의: +82-2-554-1590</span>
                  </div>
                </div>

                {/* 3. Fax */}
                <div className="flex gap-4 items-start">
                  <Printer className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-450 font-bold block mb-0.5">FAX</span>
                    <span className="text-sm block text-slate-300">02-554-1591</span>
                  </div>
                </div>

                {/* 4. Email */}
                <div className="flex gap-4 items-start">
                  <Mail className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-slate-450 font-bold block mb-0.5">EMAIL</span>
                    <span className="text-sm font-semibold block select-all text-blue-400">contact@rableip.com</span>
                    <span className="text-[10px] text-slate-400 mt-0.5 block font-light">parksb417@gmail.com</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Static route finder map panel */}
            <div className="bg-[#0f172a]/70 rounded-lg p-6 border border-slate-800 flex flex-col justify-between">
              <div>
                <h4 className="font-serif font-bold text-white text-sm mb-3 flex items-center gap-2">
                  <Train className="w-4.5 h-4.5 text-blue-400" />
                  대중교통 및 주차 안내
                </h4>
                <div className="space-y-3 text-xs text-slate-350 font-sans font-light leading-relaxed">
                  <p>
                    <strong>지하철 이용</strong><br />
                    서울 지하철 2호선 <strong>역삼역 5번 출구</strong>로 나와 약 150m 직진 후 M타워(M Tower) 빌딩 출입구로 진입하셔서 엘리베이터로 11층으로 오시면 됩니다.
                  </p>
                  <p>
                    <strong>자가용 및 주차</strong><br />
                    건물 자체 자주식 지하 주차장 완비되어 있으며, 방문 자문 예약 고객에 한하여 <strong>무료 주차 등록 2시간</strong>을 보장해 드립니다.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800 mt-6 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>RABLE OFFICE HOURS</span>
                <span>평일 09:00 - 18:00 (주말 휴무)</span>
              </div>
            </div>

          </div>

          {/* Right Block: Dynamic Form Panel */}
          <div className="lg:col-span-7" id="contact-right-form">
            <div className="bg-[#1e293b]/70 text-slate-100 rounded-lg border border-slate-800 shadow-2xl p-8 relative backdrop-blur-md">
              
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center justify-center text-center"
                    id="contact-form-success"
                  >
                    <div className="w-16 h-16 rounded-full bg-blue-950/70 border border-blue-900/30 flex items-center justify-center text-blue-405 mb-6">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white mb-2">
                      상담 예약이 성공적으로 접수되었습니다
                    </h3>
                    <p className="text-xs text-slate-400 max-w-md font-sans leading-relaxed">
                      감사합니다. 입력하신 연락처(<span className="font-semibold text-blue-400">{formData.phone || '귀하의 번호'}</span>)로 
                      박상범 소장 혹은 담당 실장이 평일 기준 <strong>2시간 이내</strong>로 정식 미팅 일정 조율 연락을 드리겠습니다.
                    </p>
                    <span className="text-[10px] text-slate-500 mt-8 font-sans">
                      비밀보호 조서 제21조 규정 아래 안심하셔도 됩니다.
                    </span>
                  </motion.div>
                ) : (
                  <motion.form
                    key="active-form"
                    onSubmit={handleSubmit}
                    className="space-y-5 text-left"
                  >
                    {/* Brief helper callout */}
                    {(formData.ideaDetail || formData.aiSummary) && (
                      <div className="p-3 bg-blue-950/40 rounded border border-blue-900/30 text-[11px] text-blue-300 font-sans leading-relaxed flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
                        <Scale className="w-4.5 h-4.5 text-blue-450 shrink-0 mt-0.5" />
                        <div>
                          <strong>AI 사전 진단 내용이 자동 연동되었습니다!</strong><br />
                          아이디어 구체안 및 진단 데이터가 하단 필드에 안전하게 보강 기입되어 박상범 변리사에게 세부 전달됩니다. 나머지 공란을 작성하십시오.
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-slate-350 uppercase tracking-wider mb-1.5">
                          상담 신청인 / 기업명 *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setForm({ ...formData, name: e.target.value })}
                          placeholder="예: 홍길동 (주식회사 테크랩)"
                          className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-550 focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none transition-all font-sans"
                        />
                      </div>

                      {/* Phone Input */}
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-slate-350 uppercase tracking-wider mb-1.5">
                          연락처 (모바일/대표전화) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setForm({ ...formData, phone: e.target.value })}
                          placeholder="예: 010-1234-5678"
                          className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-550 focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Email input */}
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-slate-355 uppercase tracking-wider mb-1.5">
                          회신받으실 이메일 주소 *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setForm({ ...formData, email: e.target.value })}
                          placeholder="예: ceo@techlab.co.kr"
                          className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-550 focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none transition-all font-sans"
                        />
                      </div>

                      {/* Preferred Schedule Date */}
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-slate-355 uppercase tracking-wider mb-1.5">
                          희망 상담 일정 (가예약일)
                        </label>
                        <input
                          type="date"
                          value={formData.prefDate}
                          onChange={(e) => setForm({ ...formData, prefDate: e.target.value })}
                          className="w-full bg-[#0f172a]/70 border border-slate-800 text-white focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none transition-all font-sans cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Consulting categories drop down */}
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-slate-355 uppercase tracking-wider mb-1.5">
                        핵심 상담 주제 대주제
                      </label>
                      <select
                        value={formData.consultType}
                        onChange={(e) => setForm({ ...formData, consultType: e.target.value })}
                        className="w-full bg-[#0f172a]/70 border border-slate-800 text-white focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none cursor-pointer transition-all font-sans"
                      >
                        <option value="domestic-patent">국내 특허/BM 출원 및 방어막 구축</option>
                        <option value="global-pct">해외 및 PCT 국제특허 통합 지재권 패키지</option>
                        <option value="trademark-nice">상표 브랜드 조인 및 식별성 극대화 출원</option>
                        <option value="export-voucher">정부지원사업(지재권/수출바우처) 연계 신청</option>
                        <option value="defense-litigation">특허 거절 결정 불복 심판 및 소송전 대리</option>
                      </select>
                    </div>

                    {/* Idea Detail Body Text Area */}
                    <div>
                      <label className="block text-[11px] font-sans font-bold text-slate-355 uppercase tracking-wider mb-1.5">
                        상담 구상안 요약서 (특허 기입)
                      </label>
                      <textarea
                        rows={4}
                        value={formData.ideaDetail}
                        onChange={(e) => setForm({ ...formData, ideaDetail: e.target.value })}
                        placeholder="상담을 요하는 특허안이나 상표 세부 정보를 적어주세요. (오류 진단 연계 시 자동 채움 보강)"
                        className="w-full bg-[#0f172a]/70 border border-slate-800 text-white placeholder-slate-550 focus:border-blue-500 focus:bg-[#0f172a] rounded p-2.5 text-xs focus:outline-none transition-all font-sans resize-y"
                      />
                    </div>

                    {/* Hidden/prefilled AI Summary value display if present to show user integration worked */}
                    {formData.aiSummary && (
                      <div>
                        <label className="block text-[11px] font-sans font-bold text-blue-400 mb-1.5">
                          연동된 AI 예비 법리 판단 성과 (자동 전송 항목)
                        </label>
                        <pre className="w-full bg-[#0f172a]/80 border border-slate-800 rounded p-2.5 text-[10px] text-blue-400 font-mono max-h-24 overflow-y-auto whitespace-pre-wrap text-left">
                          {formData.aiSummary}
                        </pre>
                      </div>
                    )}

                    <div className="flex items-center gap-2 pt-2 text-[10px] text-slate-500">
                      <Scale className="w-3.5 h-3.5 text-blue-450 shrink-0" />
                      <span>의뢰인의 소중한 정보와 아이디어는 유출되지 않으며 자문 전용으로만 안전하게 다루어집니다.</span>
                    </div>

                    {/* Submission button with loading states */}
                    <div className="pt-2 text-right">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-blue-500/20 shadow-lg shadow-blue-500/10 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>상담 예약 접수 준비 중...</span>
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4" />
                            <span>정식 지재권 1:1 상담 예약 완료</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );

  // Helper type-safe form updater
  function setForm(val: any) {
    setFormData(val);
  }
}
