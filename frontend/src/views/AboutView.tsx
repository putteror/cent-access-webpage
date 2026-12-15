import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Download,
  Headphones,
  Maximize2,
  Server,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { tr } from '../data/locales';
import { Lang, ViewName, systemScreens } from '../data/platformData';

interface AboutViewProps {
  lang: Lang;
  onChangeView: (view: ViewName) => void;
  onOpenDemo: () => void;
  onOpenLightbox: (src: string, alt: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  lang,
  onChangeView,
  onOpenDemo,
  onOpenLightbox,
}) => {
  const [previewIdx, setPreviewIdx] = useState(0);
  const currentScreen = systemScreens[previewIdx];

  const handlePrevScreen = () => {
    setPreviewIdx((prev) => (prev - 1 + systemScreens.length) % systemScreens.length);
  };

  const handleNextScreen = () => {
    setPreviewIdx((prev) => (prev + 1) % systemScreens.length);
  };

  const valuePillars = [
    {
      icon: Cpu,
      title: tr(lang, 'เชื่อมของเดิมได้ ไม่ต้องรื้อระบบ', 'Hardware-Agnostic Integration'),
      problem: tr(
        lang,
        'ปัญหาเดิม: อาคารมีเครื่องสแกนและกล้องคนละยี่ห้อ ต้องเปิดโปรแกรมแยก 3–4 ตัว',
        'Legacy Pain: Multi-vendor terminals & cameras force teams to juggle 3–4 separate apps.'
      ),
      solution: tr(
        lang,
        'CENT Edge Gateway รวมฮาร์ดแวร์ต่างค่ายเข้ามาดูและจัดการสิทธิ์ในหน้าจอเดียว ใช้งานต่อจากอุปกรณ์เดิมได้ทันที',
        'CENT Edge Gateway unifies mixed hardware into a single console without ripping out existing gear.'
      ),
    },
    {
      icon: WifiOff,
      title: tr(lang, 'เน็ตหลุด ประตูและไม้กั้นยังทำงานต่อ', 'Offline-First Site Resilience'),
      problem: tr(
        lang,
        'ปัญหาเดิม: ระบบ Cloud ทั่วไปเมื่ออินเทอร์เน็ตไซต์งานขัดข้อง พนักงานสแกนเข้าไม่ได้',
        'Legacy Pain: Pure cloud systems lock employees out whenever site internet drops.'
      ),
      solution: tr(
        lang,
        'การตัดสินใจเปิดประตูเกิดที่ Gateway ในเครือข่าย LAN ข้อมูลอยู่กับองค์กร และซิงก์ย้อนหลังอัตโนมัติเมื่อเน็ตกลับมา',
        'Access decisions execute locally on the LAN Gateway with automatic event resync once reconnected.'
      ),
    },
    {
      icon: ShieldCheck,
      title: tr(lang, 'เห็นภาพจริงทั้ง 3D Digital Twin และ CCTV', 'Unified 3D Twin & Live CCTV'),
      problem: tr(
        lang,
        'ปัญหาเดิม: เห็นแต่ตาราง log ตัวหนังสือ ไม่รู้ว่าจุดไหนเกิดเหตุหรืออุปกรณ์ตัวใดหลุด',
        'Legacy Pain: Text-only event tables hide where an incident occurred or which device went offline.'
      ),
      solution: tr(
        lang,
        'ผูกจุดสแกนและเซ็นเซอร์ลงบนผังอาคาร 3 มิติ กดดูกล้องสด สั่งเปิดประตูฉุกเฉิน และเช็กความพร้อมอุปกรณ์ได้ทันที',
        'Pin every door, camera, and sensor onto an interactive 3D floorplan for instant live verification.'
      ),
    },
    {
      icon: Headphones,
      title: tr(lang, 'ทีมวิศวกรไทย ดูแลครบถึงหน้างาน', 'Dedicated Engineering Support'),
      problem: tr(
        lang,
        'ปัญหาเดิม: ซื้อซอฟต์แวร์ต่างประเทศ ไม่มีทีมช่วยวางระบบหรือปรับให้เข้ากับงาน HR/ERP ไทย',
        'Legacy Pain: Off-the-shelf foreign software lacks on-site integration for local HRIS/ERP workflows.'
      ),
      solution: tr(
        lang,
        'ดูแลตั้งแต่สำรวจหน้างาน เชื่อมต่อระบบ HRIS/ERP ปรับแต่งโมดูลเฉพาะทาง และซัพพอร์ตแบบ Enterprise SLA',
        'End-to-end delivery from site survey and custom API integration to ongoing Enterprise SLA support.'
      ),
    },
  ];

  const deployOnPrem = [
    tr(lang, 'ติดตั้งบน Windows Server 2025 หรือ Linux ภายในเครือข่ายองค์กร', 'Runs on Windows Server 2025 or Linux inside your private network'),
    tr(lang, 'ข้อมูลบุคคล ภาพใบหน้า และประวัติเข้า-ออกอยู่กับองค์กร 100%', '100% data sovereignty—profiles & access logs stay in your DB'),
    tr(lang, 'เชื่อมต่อ Active Directory และระบบ HRIS ภายในองค์กร', 'Integrates with internal Active Directory & HRIS'),
    tr(lang, 'เหมาะกับโรงงานอุตสาหกรรม หน่วยงานรัฐ และโรงพยาบาล', 'Ideal for factories, government agencies, and hospitals'),
  ];

  const deployCloud = [
    tr(lang, 'ดูแลหลายสาขาหรือหลายอาคารข้ามจังหวัดจากศูนย์กลางเดียว', 'Manage multiple branches and campuses from one central console'),
    tr(lang, 'รองรับ Google & Microsoft SSO และแบ่งสิทธิ์ผู้ดูแลแยกตามไซต์', 'Google & Microsoft SSO with per-site role isolation'),
    tr(lang, 'ไม่ต้องดูแลเซิร์ฟเวอร์เอง พร้อมอัปเดตฟีเจอร์และความปลอดภัยต่อเนื่อง', 'Zero server maintenance with continuous security & feature updates'),
    tr(lang, 'เหมาะกับอาคารสำนักงานหลายสาขา ธุรกิจรีเทล และโครงการอสังหาฯ', 'Ideal for multi-site offices, retail chains, and real estate'),
  ];

  return (
    <section className="view-section">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 lg:pt-32 lg:pb-24">
        {/* 1. Editorial Intro */}
        <div className="max-w-3xl">
          <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-3">
            About CENT ACCESS
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.15] text-[var(--text-main)]">
            {tr(lang, 'ซอฟต์แวร์ไทยเพื่ออาคารและโรงงาน', 'Built for Real Buildings as a')}{' '}
            <span className="font-editorial text-[42px] sm:text-[58px] cent-text-gradient font-normal">
              Unified Platform
            </span>
          </h1>
          <p className="mt-6 text-base text-[var(--text-muted)] leading-relaxed">
            {tr(
              lang,
              'CENT ACCESS เกิดจากประสบการณ์หน้างานจริงของทีมวิศวกรที่เห็นปัญหาซอฟต์แวร์ Access Control, CCTV, ไม้กั้นรถ และ IoT แยกส่วนกันทำงาน เราจึงสร้างแพลตฟอร์มกลางที่เชื่อมอุปกรณ์ทุกค่ายให้ทำงานร่วมกันบนผัง 3D Digital Twin พร้อมทีมดูแลหน้างานตั้งแต่ต้นจนใช้งานจริง',
              'Born from real-world facility deployments, CENT ACCESS unifies fragmented Access Control, CCTV, LPR, and IoT systems onto an interactive 3D Digital Twin—backed by hands-on engineering from survey to production.'
            )}
          </p>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 hairline-t hairline-b">
          <div>
            <div className="text-3xl sm:text-4xl font-semibold font-mono text-[var(--text-main)]">30,000+</div>
            <div className="text-xs text-[var(--text-subtle)] mt-1.5">
              {tr(lang, 'รองรับผู้ใช้งานต่อไซต์งาน', 'Users supported per site')}
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-semibold font-mono text-sky-500">
              {tr(lang, '0.3 วิ', '0.3s')}
            </div>
            <div className="text-xs text-[var(--text-subtle)] mt-1.5">
              {tr(lang, 'ความเร็วในการคัดกรองและซิงก์เหตุการณ์', 'Recognition & event sync speed')}
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-semibold font-mono text-[var(--text-main)]">Offline</div>
            <div className="text-xs text-[var(--text-subtle)] mt-1.5">
              {tr(lang, 'ทำงานต่อได้แม้เน็ตไซต์งานหลุด', 'Failover cache when internet drops')}
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-semibold font-mono text-[var(--text-main)]">100%</div>
            <div className="text-xs text-[var(--text-subtle)] mt-1.5">
              {tr(lang, 'ทีมวิศวกรไทยดูแลถึงหน้างาน', 'On-site engineering support')}
            </div>
          </div>
        </div>

        {/* 2. Problem -> Solution */}
        <div className="mt-16">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-mono tracking-[0.16em] text-sky-500 uppercase mb-2">
              Why CENT ACCESS
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
              {tr(lang, 'ออกแบบจากปัญหาจริงของฝ่ายอาคารและ IT', 'Designed Around Real Facility & IT Challenges')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {valuePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="surface-card rounded-2xl p-7 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-500 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[var(--text-main)]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                    {pillar.problem}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{pillar.solution}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Real System Dashboard & Interface Preview */}
        <div className="mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-2">
                Dashboard &amp; Console Preview
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-main)]">
                {tr(lang, 'หน้าจอจริงของ', 'Inside the')}{' '}
                <span className="font-editorial text-[34px] sm:text-[42px] cent-text-gradient font-normal">
                  CENT ACCESS
                </span>{' '}
                {tr(lang, 'เห็นภาพก่อนตัดสินใจ', 'Live Console')}
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-2.5 leading-relaxed">
                {tr(
                  lang,
                  'ภาพจากระบบจริง (ข้อมูลตัวอย่าง) ครอบคลุมตั้งแต่ภาพรวมศูนย์ควบคุม แผนที่ Digital Twin 3 มิติ การจัดการพื้นที่ ทะเบียนอุปกรณ์ สถานะบุคคล ไปจนถึงประวัติเข้า-ออกและหน้าเข้าสู่ระบบ — กดเปลี่ยนหน้าจอหรือคลิกที่ภาพเพื่อขยายเต็มจอ',
                  'Real console screenshots covering Home Overview, Multi-Site Map, 3D Digital Twin, Space Management, Device Registry, Person Live Status, Access Records, and Enterprise SSO — switch screens or click to zoom.'
                )}
              </p>
            </div>
            <div className="text-xs font-mono text-[var(--text-subtle)] shrink-0">
              {systemScreens.length} SCREENS &bull; LIVE CONSOLE UI
            </div>
          </div>

          {/* Screen selector pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {systemScreens.map((screen, idx) => {
              const active = idx === previewIdx;
              return (
                <button
                  key={screen.badge}
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                    active
                      ? 'text-white border-transparent'
                      : 'surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="about-preview-tab-pill"
                      className="absolute inset-0 rounded-full bg-[#2563EB]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{lang === 'th' ? screen.tab : screen.tabEn}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Split Showcase: Screen Left + Description & Controls Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Compact Screen Frame */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-xl shadow-sky-950/10 flex flex-col">
              <div className="px-4 py-2.5 hairline-b bg-[var(--bg-elevated)]/70 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/50 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/50 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400/50 shrink-0" />
                  <span className="ml-2 text-[11px] font-mono text-[var(--text-subtle)] truncate hidden sm:inline">
                    {currentScreen.url}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      currentScreen.img,
                      lang === 'th' ? currentScreen.title : currentScreen.titleEn
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md surface-card text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors shrink-0"
                >
                  <Maximize2 className="w-3 h-3 text-sky-500" />
                  <span>{tr(lang, 'ขยายเต็มจอ', 'Fullscreen')}</span>
                </button>
              </div>

              <div className="relative flex-1 bg-slate-100 dark:bg-slate-900 overflow-hidden flex items-center justify-center p-2 sm:p-3">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentScreen.img}
                    src={currentScreen.img}
                    alt={lang === 'th' ? currentScreen.title : currentScreen.titleEn}
                    initial={{ opacity: 0.35, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.2 }}
                    onClick={() =>
                      onOpenLightbox(
                        currentScreen.img,
                        lang === 'th' ? currentScreen.title : currentScreen.titleEn
                      )
                    }
                    className="w-full h-auto block object-contain max-h-[380px] rounded-lg shadow-sm cursor-zoom-in"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Description, Highlights & Switcher */}
            <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-sky-500 font-semibold">
                    {currentScreen.badge}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-subtle)]">
                    {previewIdx + 1} / {systemScreens.length}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-main)] leading-snug">
                  {lang === 'th' ? currentScreen.title : currentScreen.titleEn}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2.5 leading-relaxed">
                  {lang === 'th' ? currentScreen.desc : currentScreen.descEn}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {(lang === 'th' ? currentScreen.highlights : currentScreen.highlightsEn).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--text-main)] leading-relaxed"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-sky-500/15 text-sky-500 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 hairline-t flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      currentScreen.img,
                      lang === 'th' ? currentScreen.title : currentScreen.titleEn
                    )
                  }
                  className="text-xs font-medium text-sky-500 hover:text-sky-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'ดูภาพขนาดใหญ่', 'Zoom image')}</span>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevScreen}
                    className="w-9 h-9 rounded-lg surface-elevated hover:border-sky-500/40 flex items-center justify-center text-[var(--text-main)] transition-colors"
                    aria-label="Previous screen"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextScreen}
                    className="w-9 h-9 rounded-lg surface-elevated hover:border-sky-500/40 flex items-center justify-center text-[var(--text-main)] transition-colors"
                    aria-label="Next screen"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Deployment Options & Closing CTA */}
        <div className="mt-20">
          <div className="max-w-2xl mb-8">
            <p className="text-[11px] font-mono tracking-[0.16em] text-sky-500 uppercase mb-2">
              Deployment Options
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
              {tr(lang, 'เลือกรูปแบบการติดตั้งให้ตรงนโยบายองค์กร', 'Flexible Deployment for Every Security Policy')}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="surface-card rounded-2xl p-8">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-sky-500">ON-PREMISE ENTERPRISE</span>
                <Server className="w-5 h-5 text-sky-500" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-main)] mb-4">
                {tr(lang, 'ติดตั้งบนเซิร์ฟเวอร์องค์กร', 'Self-Hosted On-Premise')}
              </h3>
              <ul className="space-y-3">
                {deployOnPrem.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                    <Check className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-2xl p-8">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-sky-500">CLOUD &amp; HYBRID SAAS</span>
                <Cloud className="w-5 h-5 text-sky-500" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-main)] mb-4">
                {tr(lang, 'จัดการหลายสาขาจากศูนย์กลาง', 'Multi-Site Cloud & Hybrid')}
              </h3>
              <ul className="space-y-3">
                {deployCloud.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                    <Check className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 luminous-card rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text-main)]">
              {tr(
                lang,
                'พร้อมนัดทีมวิศวกรสำรวจหน้างานหรือสาธิตระบบจริง?',
                'Ready for an on-site survey or live product walkthrough?'
              )}
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              {tr(
                lang,
                'ปรึกษาการเชื่อมต่ออุปกรณ์เดิมของอาคาร หรือดาวน์โหลด CENT Edge Gateway เพื่อทดลองติดตั้ง',
                'Discuss integrating your existing hardware or download CENT Edge Gateway to get started.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              {tr(lang, 'นัดทีมวิศวกรเดโมระบบ', 'Request Engineering Demo')}
            </button>
            <button
              type="button"
              onClick={() => onChangeView('gateway')}
              className="px-5 py-2.5 rounded-xl surface-elevated hover:border-sky-500/40 text-xs font-semibold text-[var(--text-main)] inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4 text-sky-500" />
              <span>{tr(lang, 'ดาวน์โหลด Gateway', 'Download Gateway')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
