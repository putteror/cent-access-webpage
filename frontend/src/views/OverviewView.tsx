import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Blocks,
  Box,
  Check,
  Cpu,
  Download,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { localizedDtLayers, localizedScenarios, tr } from '../data/locales';
import {
  DtLayerKey,
  IMAGES,
  Lang,
  ScenarioKey,
  ViewName,
  dtLayers,
  i18n,
  scenarios,
} from '../data/platformData';

interface OverviewViewProps {
  lang: Lang;
  isDark: boolean;
  onChangeView: (view: ViewName) => void;
  onOpenDemo: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  lang,
  isDark,
  onChangeView,
  onOpenDemo,
}) => {
  const [dtLayerKey, setDtLayerKey] = useState<DtLayerKey>('overview');
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>('office');

  const t = i18n[lang];
  const baseDt = dtLayers[dtLayerKey];
  const locDt = localizedDtLayers[lang][dtLayerKey];
  const baseScenario = scenarios[scenarioKey];
  const locScenario = localizedScenarios[lang][scenarioKey];

  const modularAddons = [
    {
      code: '01 / VMS',
      title: 'Visitor Management',
      desc: tr(
        lang,
        'ลงทะเบียนผู้มาติดต่อ ออก QR Pass และแจ้งเตือนเจ้าภาพ',
        'Pre-register visitors, issue QR passes, and notify hosts instantly'
      ),
      bespoke: false,
    },
    {
      code: '02 / ATTENDANCE',
      title: 'Time Attendance',
      desc: tr(
        lang,
        'สรุปเวลาเข้า-ออกงาน กะทำงาน และส่งออกเข้า HRIS',
        'Track clock-in/out, shifts, and export directly to HRIS'
      ),
      bespoke: false,
    },
    {
      code: '03 / SECURITY',
      title: 'Guard Tour',
      desc: tr(
        lang,
        'ติดตามรอบเดินตรวจจุดสแกน รปภ. และรายงานเหตุผิดปกติ',
        'Monitor security patrol checkpoints and incident reports'
      ),
      bespoke: false,
    },
    {
      code: '04 / PARKING',
      title: 'Car Park & LPR',
      desc: tr(
        lang,
        'คุมไม้กั้นอ่านป้ายทะเบียน โควตา และสถานะช่องจอด',
        'Automate LPR barrier gates, quotas, and parking occupancy'
      ),
      bespoke: false,
    },
    {
      code: '05 / BESPOKE',
      title: 'Custom Module',
      desc: tr(
        lang,
        'ออกแบบเวิร์กโฟลว์เฉพาะทางสำหรับองค์กรคุณ',
        'Tailor custom workflows built on your core infrastructure'
      ),
      bespoke: true,
    },
  ];

  return (
    <section className="view-section">
      {/* 1. ULTRA-CLEAN CINEMATIC HERO */}
      <div className="relative overflow-hidden text-slate-900 dark:text-white hero-ambient pt-24 sm:pt-28 lg:pt-32 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center mb-8"
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-sky-400/25 blur-2xl" />
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/80 dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/15 backdrop-blur-md flex items-center justify-center shadow-2xl shadow-sky-500/15 dark:shadow-sky-500/20">
                <BrandLogo variant="hero" />
              </div>
            </div>
            <div className="mt-3 text-xs font-bold tracking-[0.26em] text-slate-800 dark:text-white/90">
              CENT <span className="text-sky-600 dark:text-sky-400">ACCESS</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-[66px] font-semibold tracking-[-0.025em] leading-[1.12] text-slate-900 dark:text-white"
          >
            <span>{t.hero_h1_top}</span>
            <br />
            <span>{t.hero_h1_mid}</span>{' '}
            <span className="font-editorial text-[44px] sm:text-[58px] lg:text-[70px] cent-text-gradient font-normal ml-1.5 whitespace-nowrap">
              Smart Environment
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed font-light"
          >
            {t.hero_desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => onChangeView('gateway')}
              className="px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white dark:bg-white dark:hover:bg-slate-100 dark:text-[#02050E] text-sm font-semibold transition-all inline-flex items-center gap-2 shadow-lg shadow-sky-950/15 dark:shadow-sky-950/20"
            >
              <Download className="w-4 h-4" />
              <span>{t.hero_cta_dl}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeView('about')}
              className="px-5 py-3 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>{t.hero_cta_about}</span>
              <ArrowRight className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            </button>
          </motion.div>
        </div>

        <div className="relative w-full mt-6 sm:mt-8 pointer-events-none select-none overflow-hidden">
          <img
            src={isDark ? IMAGES.heroWave : IMAGES.heroCityDay}
            alt="CENT ACCESS 3D Digital Twin City"
            className="w-full h-[300px] sm:h-[420px] lg:h-[520px] xl:h-[580px] object-cover object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#EFF6FF] via-[#EFF6FF]/60 dark:from-[#0F2550] dark:via-[#0F2550]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white dark:from-[#132D5E] to-transparent" />
        </div>
      </div>

      {/* 2. CORE ARCHITECTURE */}
      <div className="py-24 lg:py-28 hairline-t">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-3">
              Core Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-main)]">
              <span>{t.why_h2_1}</span>{' '}
              <span className="font-editorial text-[38px] sm:text-[46px] cent-text-gradient font-normal ml-1">
                Built to Extend
              </span>
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
              {tr(
                lang,
                'วางรากฐานการเชื่อมต่อฮาร์ดแวร์และ Digital Twin ให้สมบูรณ์ แล้วเลือกเปิดใช้โมดูลเฉพาะทางได้ตามจังหวะการเติบโตขององค์กร',
                'Build a unified hardware and Digital Twin foundation, then enable specialized modules as your organization scales.'
              )}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="luminous-card rounded-2xl p-8">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 mb-6">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-main)] mb-3">Unified Hardware Core</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {tr(
                  lang,
                  'ผสานอุปกรณ์ต่างค่ายทั้งระบบเข้า-ออก กล้องวงจรปิด และเซ็นเซอร์ IoT ให้สื่อสารกันอย่างเป็นระบบผ่าน Gateway กลาง',
                  'Unify multi-vendor access controllers, CCTV cameras, and IoT sensors through one central Edge Gateway.'
                )}
              </p>
            </div>

            <div className="luminous-card rounded-2xl p-8">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 mb-6">
                <Box className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-main)] mb-3">Spatial 3D Digital Twin</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {tr(
                  lang,
                  'จำลองผังพื้นที่จริงพร้อมผูกพิกัดอุปกรณ์ ช่วยให้ทีมปฏิบัติการติดตามความเคลื่อนไหวของคน รถ และสถานะจุดตรวจได้ทันที',
                  'Visualize real floorplans with live device coordinates to track people, vehicles, and checkpoints in real time.'
                )}
              </p>
            </div>

            <div className="luminous-card rounded-2xl p-8">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 mb-6">
                <Blocks className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-main)] mb-3">Modular Architecture</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {tr(
                  lang,
                  'ต่อยอดฟังก์ชันเฉพาะทางอย่าง VMS, Attendance, Guard Tour หรือ Car Park และออกแบบโมดูลเฉพาะหน้างานได้บนฐานเดียวกัน',
                  'Extend seamlessly with VMS, Attendance, Guard Tour, LPR Parking, or bespoke workflows on the same core.'
                )}
              </p>
            </div>
          </div>

          {/* Modular Add-ons Strip */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl surface-card">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 hairline-b">
              <div>
                <div className="text-[11px] font-mono tracking-[0.16em] text-sky-500 uppercase">
                  MODULAR EXTENSIONS
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-main)] mt-1">
                  {tr(
                    lang,
                    'เปิดใช้งานเพิ่มได้ทันทีตามความต้องการหน้างาน',
                    'Activate specialized modules on demand'
                  )}
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-subtle)]">Plug-and-Play onto CENT Core</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-6">
              {modularAddons.map((addon) => (
                <div
                  key={addon.code}
                  className={
                    addon.bespoke
                      ? 'p-4 rounded-xl border border-dashed border-sky-500/40 bg-sky-500/[0.04]'
                      : 'p-4 rounded-xl surface-elevated'
                  }
                >
                  <div className="text-xs font-mono text-sky-500 mb-1">{addon.code}</div>
                  <div className="text-sm font-semibold text-[var(--text-main)]">{addon.title}</div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{addon.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2.5 FLAGSHIP 3D DIGITAL TWIN SHOWCASE */}
      <div className="hairline-t py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-2.5">
                SPATIAL EXTENSION &bull; 3D VISUALIZATION
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-main)]">
                {tr(lang, 'ต่อยอดการมอนิเตอร์สู่มิติจริงด้วย', 'Elevate monitoring with')}{' '}
                <span className="font-editorial text-[38px] sm:text-[48px] cent-text-gradient font-normal ml-1">
                  3D Digital Twin
                </span>
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                {tr(
                  lang,
                  'ส่วนขยายสำหรับผู้ดูแลที่ต้องการเห็นภาพรวมพื้นที่แบบ 3 มิติ ผูกพิกัดอุปกรณ์ลงบนผังจริงเพื่อเช็กสถานะอุปกรณ์ บุคคล และยานพาหนะได้ทันที',
                  'An interactive 3D spatial layer mapping every door, camera, and sensor directly onto your building model.'
                )}
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-full liquid-glass-pill self-start lg:self-auto"
              role="tablist"
            >
              {(Object.keys(dtLayers) as DtLayerKey[]).map((key) => {
                const active = key === dtLayerKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDtLayerKey(key)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dt-layer-pill"
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{localizedDtLayers[lang][key].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[#0E2249] shadow-2xl shadow-sky-950/15">
            <div className="relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden">
              <img
                src={IMAGES.digitalTwin}
                alt="CENT ACCESS 3D Digital Twin Building Visualization"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1936]/90 via-transparent to-[#0B1936]/25" />

              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>{baseDt.badge}</span>
              </div>

              <div className="absolute inset-0 pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={baseDt.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full relative"
                  >
                    {locDt.pins.map((p, idx) => (
                      <div
                        key={idx}
                        style={{ top: p.top, left: p.left }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-cyan-400/45 text-[11px] font-mono text-white shadow-lg"
                      >
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span>{p.label}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="rounded-2xl bg-slate-950/65 backdrop-blur-xl border border-white/15 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
                  <div>
                    <div className="text-sm sm:text-base font-semibold">{locDt.title}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{locDt.desc}</div>
                  </div>
                  <div className="flex items-center gap-6 font-mono shrink-0">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">{locDt.s1l}</div>
                      <div className="text-sm sm:text-base font-semibold text-cyan-300">{locDt.s1v}</div>
                    </div>
                    <div className="h-7 w-px bg-white/15" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">{locDt.s2l}</div>
                      <div className="text-sm sm:text-base font-semibold text-white">{locDt.s2v}</div>
                    </div>
                    <div className="h-7 w-px bg-white/15 hidden sm:block" />
                    <div className="hidden sm:block">
                      <div className="text-[10px] text-slate-400 uppercase">{locDt.s3l}</div>
                      <div className="text-sm sm:text-base font-semibold text-sky-300">{locDt.s3v}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="p-5 rounded-2xl surface-card">
              <div className="text-xs font-mono text-sky-500 mb-1.5">01 / WEBGL &amp; .GLB</div>
              <div className="text-sm font-semibold text-[var(--text-main)]">
                {tr(lang, 'เปิดดู 3D ลื่นไหลบนเบราว์เซอร์', 'Smooth 3D Directly in Browser')}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {tr(
                  lang,
                  'รองรับโมเดลอาคารมาตรฐาน .GLB แสดงผลแบบ Interactive 360° โดยไม่ต้องลงแอปพลิเคชัน',
                  'Supports standard .GLB models with 360° interactive navigation—zero plugins required.'
                )}
              </p>
            </div>
            <div className="p-5 rounded-2xl surface-card">
              <div className="text-xs font-mono text-sky-500 mb-1.5">02 / LIVE TELEMETRY</div>
              <div className="text-sm font-semibold text-[var(--text-main)]">
                {tr(lang, 'คลิกสั่งงานและตรวจสถานะจากจุดจริง', 'Click-to-Control Live Devices')}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {tr(
                  lang,
                  'คลิกที่ประตูหรือเซ็นเซอร์บนโมเดล 3 มิติเพื่อดูเหตุการณ์ล่าสุด เปิดประตูฉุกเฉิน หรือตรวจอุปกรณ์ Offline',
                  'Click any door or sensor on the 3D model to inspect events, remote-unlock, or diagnose offline nodes.'
                )}
              </p>
            </div>
            <div className="p-5 rounded-2xl surface-card">
              <div className="text-xs font-mono text-sky-500 mb-1.5">03 / ZONE OCCUPANCY</div>
              <div className="text-sm font-semibold text-[var(--text-main)]">
                {tr(lang, 'วิเคราะห์ความหนาแน่นและพลังงาน', 'Occupancy & Energy Analytics')}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {tr(
                  lang,
                  'แสดงจำนวนบุคคลและยานพาหนะแยกตามชั้น พร้อมเชื่อมข้อมูลอุณหภูมิ PM2.5 และการใช้ไฟฟ้า',
                  'Track live headcount and vehicle flow per floor alongside temperature, PM2.5, and power load.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. EDITORIAL ARCHITECTURAL SHOWCASE */}
      <div className="hairline-t bg-[var(--bg-alt)] py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-2">
                Smart Environments
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-main)]">
                {tr(lang, 'ออกแบบเพื่อพื้นที่จริง', 'Engineered for Real Spaces')}{' '}
                <span className="font-editorial text-[38px] sm:text-[46px] cent-text-gradient font-normal ml-1">
                  at Scale
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-full liquid-glass-pill self-start md:self-auto" role="tablist">
              {(Object.keys(scenarios) as ScenarioKey[]).map((key) => {
                const active = key === scenarioKey;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setScenarioKey(key)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="scenario-tab-pill"
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{localizedScenarios[lang][key].label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 surface-card rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={IMAGES.enterpriseBuilding}
                  alt="Smart Enterprise Building"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02050E]/90 via-[#02050E]/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xl sm:text-2xl font-semibold">{locScenario.title}</div>
                  <div className="text-sm text-slate-300 mt-1">{locScenario.subtitle}</div>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{locScenario.detail}</p>
                <div className="grid grid-cols-3 gap-4 pt-6 hairline-t">
                  <div>
                    <div className="text-xl font-semibold font-mono text-[var(--text-main)]">
                      {baseScenario.metrics[0]}
                    </div>
                    <div className="text-xs text-[var(--text-subtle)] mt-0.5">
                      {tr(lang, 'อุปกรณ์ในไซต์', 'Site Devices')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-semibold font-mono text-sky-500">
                      {baseScenario.metrics[1]}
                    </div>
                    <div className="text-xs text-[var(--text-subtle)] mt-0.5">
                      {tr(lang, 'การผ่านเข้า-ออก/วัน', 'Daily Access Events')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-semibold font-mono text-[var(--text-main)]">
                      {baseScenario.metrics[2]}
                    </div>
                    <div className="text-xs text-[var(--text-subtle)] mt-0.5">Gateway Uptime</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 surface-card rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={IMAGES.biometricHardware}
                  alt="Biometric Access Control Hardware"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02050E]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs font-mono tracking-wider text-sky-400">HARDWARE AGNOSTIC</div>
                  <div className="text-lg font-semibold mt-0.5">Biometric &amp; Edge Sync</div>
                </div>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3 text-sm text-[var(--text-muted)]">
                  {locScenario.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onChangeView('gateway')}
                  className="w-full py-3 rounded-xl surface-elevated hover:border-sky-500/40 text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>
                    {tr(lang, 'ดาวน์โหลด Gateway และคู่มือติดตั้ง', 'Download Gateway & Setup Guides')}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. MINIMAL DARK CLOSING BAND */}
      <div className="bg-gradient-to-r from-[#0D1E40] via-[#112752] to-[#0E2247] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {tr(lang, 'เริ่มต้นใช้งาน', 'Get Started with')}{' '}
              <span className="font-editorial text-[40px] sm:text-[48px] cent-text-gradient font-normal">
                CENT ACCESS
              </span>
            </h2>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              {tr(
                lang,
                'ดาวน์โหลดแพ็กเกจ CENT Edge Gateway, เอกสาร OpenAPI และคู่มือติดตั้ง หรือพูดคุยกับทีมวิศวกรเพื่อออกแบบโซลูชันให้เหมาะกับองค์กรของคุณ',
                'Download CENT Edge Gateway, OpenAPI specs, and setup guides—or schedule a live walkthrough with our engineering team.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onChangeView('gateway')}
              className="px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-[#02050E] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{tr(lang, 'ไปที่ศูนย์ดาวน์โหลด', 'Go to Downloads')}</span>
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="px-5 py-3 rounded-lg border border-white/15 hover:border-sky-400/50 text-sm font-medium text-white transition-colors"
            >
              {t.btn_demo}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
