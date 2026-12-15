import React from 'react';
import { ArrowRight, Check, Clock, HardDrive, Server, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { tr } from '../data/locales';
import { Lang, ViewName } from '../data/platformData';

interface ApplianceViewProps {
  lang: Lang;
  onChangeView: (view: ViewName) => void;
  onOpenDemo: () => void;
}

export const ApplianceView: React.FC<ApplianceViewProps> = ({ lang, onChangeView, onOpenDemo }) => {
  const features = [
    tr(
      lang,
      'รวม CENT Core, PostgreSQL 16+ และ 3D Digital Twin WebGL ในแพ็กเกจเดียว',
      'All-in-one bundle with CENT Core, PostgreSQL 16+, and 3D Digital Twin WebGL'
    ),
    tr(
      lang,
      'ทำงานแบบ Air-Gapped / Offline 100% ภายในเครือข่ายองค์กร ไม่ต้องต่ออินเทอร์เน็ต',
      '100% Air-Gapped / Offline operation inside your private network'
    ),
    tr(
      lang,
      'เชื่อมต่อกับ CENT Edge Gateway ได้ทันทีทั้ง Windows, Linux และ macOS',
      'Connects seamlessly to CENT Edge Gateway on Windows, Linux, and macOS'
    ),
    tr(
      lang,
      'รองรับ Active Directory / LDAP และระบบ Backup & Snapshot อัตโนมัติ',
      'Supports Active Directory / LDAP with automated backup & snapshots'
    ),
  ];

  return (
    <section className="view-section">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[11px] font-mono font-semibold text-amber-500 mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>COMING SOON</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-[var(--text-main)]">
            CENT ACCESS{' '}
            <span className="cent-text-gradient">Appliance</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            {tr(
              lang,
              'โปรแกรมเซิร์ฟเวอร์แบบ On-Premise All-in-One สำหรับติดตั้งภายในอาคารหรือโรงงานของคุณ พร้อมใช้งานได้ทันทีโดยไม่ต้องพึ่ง Cloud ภายนอก',
              'An all-in-one On-Premise server appliance for your building or factory—ready to deploy with zero external cloud dependency.'
            )}
          </p>
        </div>

        <div className="mt-12 rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-gradient-to-br from-sky-500/15 via-blue-600/10 to-cyan-500/15 p-7 sm:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl bg-white/85 dark:bg-[#0F1E3A]/85 backdrop-blur-xl border border-white/60 dark:border-sky-300/20 shadow-2xl shadow-sky-500/20 flex flex-col items-center justify-center gap-3">
                <BrandLogo variant="hero" />
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono font-semibold text-amber-500">
                  APPLIANCE &bull; SOON
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-500">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ON-PREMISE SERVER BUNDLE</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl surface-card">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-500 mb-1">
                    <Server className="w-3.5 h-3.5" />
                    <span>VIRTUAL APPLIANCE</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-main)]">OVA / QCOW2 Image</div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {tr(lang, 'สำหรับ VMware ESXi, Proxmox VE และ KVM', 'For VMware ESXi, Proxmox VE, and KVM')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl surface-card">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-500 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>WINDOWS SERVER</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-main)]">
                    Windows Server 2025 Installer
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {tr(
                      lang,
                      'ตัวติดตั้ง Native พร้อม PostgreSQL และ SSL Auto-Setup',
                      'Native installer with PostgreSQL and SSL auto-setup'
                    )}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                    <Check className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl surface-card text-xs font-mono text-[var(--text-subtle)]">
                  <HardDrive className="w-3.5 h-3.5 text-sky-500" />
                  <span>
                    {tr(
                      lang,
                      'สเปกแนะนำ: 8 vCPU • 16 GB RAM • 100 GB SSD',
                      'Recommended: 8 vCPU • 16 GB RAM • 100 GB SSD'
                    )}
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  disabled
                  className="px-5 py-2.5 rounded-full surface-card text-xs font-semibold text-[var(--text-subtle)] cursor-not-allowed inline-flex items-center gap-2 opacity-75"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'เปิดให้ดาวน์โหลดเร็วๆ นี้ (Coming Soon)', 'Coming Soon')}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                >
                  {tr(lang, 'ขอทดสอบล่วงหน้า / นัดทีมติดตั้ง', 'Request Early Access')}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeView('gateway')}
                  className="px-4 py-2.5 rounded-full surface-elevated hover:border-sky-500/40 text-xs font-medium text-[var(--text-main)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{tr(lang, 'ไปดาวน์โหลด Gateway', 'Download Gateway')}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
