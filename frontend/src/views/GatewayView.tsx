import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Tag,
} from 'lucide-react';
import { localizedGatewayNotes, tr } from '../data/locales';
import {
  GatewayVersionKey,
  InstallTabKey,
  Lang,
  gatewayReleases,
} from '../data/platformData';

interface GatewayViewProps {
  lang: Lang;
  initialOs?: { os: InstallTabKey; nonce: number } | null;
  onDownloadR2: (filename: string, version: string, r2Url: string) => void;
  onCopy: (text: string, msg: string) => void;
}

const VERSION_KEYS: GatewayVersionKey[] = ['latest', '2.0', '1.0'];

function detectUserOs(): InstallTabKey {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux') && !ua.includes('android')) return 'linux';
  return 'windows';
}

const OsLogo: React.FC<{ os: InstallTabKey; active: boolean }> = ({ os, active }) => {
  const cls = active
    ? 'w-9 h-9 text-[#0B1324]'
    : 'w-9 h-9 text-slate-700 dark:text-white';

  if (os === 'windows') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
        <path d="M3 5.45L10.94 4.36V11.53H3V5.45ZM11.86 4.23L21 2.95V11.53H11.86V4.23ZM3 12.47H10.94V19.65L3 18.55V12.47ZM11.86 12.47H21V21.05L11.86 19.77V12.47Z" />
      </svg>
    );
  }
  if (os === 'macos') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true">
      <path d="M3 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3zm4.29 4.71a1 1 0 0 1 1.42 0l3 3a1 1 0 0 1 0 1.42l-3 3a1 1 0 0 1-1.42-1.42L9.59 12.4l-2.3-2.29a1 1 0 0 1 0-1.42zM13 15h4a1 1 0 1 1 0 2h-4a1 1 0 1 1 0-2z" />
    </svg>
  );
};

const OS_TILES: { key: InstallTabKey; label: string; badge: string }[] = [
  { key: 'windows', label: 'Windows', badge: 'Server 2025 / 11' },
  { key: 'linux', label: 'Linux', badge: 'Ubuntu / Debian / RHEL' },
  { key: 'macos', label: 'macOS', badge: 'Apple Silicon / Intel' },
];

export const GatewayView: React.FC<GatewayViewProps> = ({
  lang,
  initialOs,
  onDownloadR2,
  onCopy,
}) => {
  const [osTab, setOsTab] = useState<InstallTabKey>(() => initialOs?.os || detectUserOs());
  const [versionKey, setVersionKey] = useState<GatewayVersionKey>('latest');

  useEffect(() => {
    if (initialOs?.os) {
      setOsTab(initialOs.os);
    }
  }, [initialOs]);

  const release = gatewayReleases[versionKey];
  const pkg = release.packages[osTab];
  const osLabel = OS_TILES.find((t) => t.key === osTab)?.label || 'Windows';

  return (
    <section className="view-section">
      {/* 1. CENTERED GATEWAY HERO */}
      <div className="pt-28 pb-12 lg:pt-36 lg:pb-16 text-center px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-mono tracking-[0.2em] text-sky-500 uppercase mb-3">
            CENT EDGE GATEWAY • CLOUDFLARE R2 DISTRIBUTION
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-[var(--text-main)]">
            {tr(lang, 'ดาวน์โหลด', 'Download')}{' '}
            <span className="cent-text-gradient">CENT Edge Gateway</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            {tr(
              lang,
              'ตัวเชื่อมต่ออุปกรณ์ Face Terminal, กล้อง LPR และ IoT Sensors ในเครือข่าย LAN — เลือกระบบปฏิบัติการและเวอร์ชันที่ต้องการ',
              'Local LAN connector for facial terminals, LPR cameras, and IoT sensors — choose your OS and release version.'
            )}
          </p>

          {/* Version Selector Pills */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full liquid-glass-pill">
            {VERSION_KEYS.map((vk) => {
              const r = gatewayReleases[vk];
              const active = versionKey === vk;
              return (
                <button
                  key={vk}
                  type="button"
                  onClick={() => setVersionKey(vk)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors inline-flex items-center gap-1.5 ${
                    active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gw-version-pill"
                      className="absolute inset-0 rounded-full bg-[#2563EB]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. OS TILES (Tailscale style) */}
        <div className="max-w-3xl mx-auto mt-9 grid grid-cols-3 gap-3 sm:gap-5">
          {OS_TILES.map((tile) => {
            const active = osTab === tile.key;
            return (
              <motion.button
                key={tile.key}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOsTab(tile.key)}
                className={`rounded-2xl p-5 sm:p-7 flex flex-col items-center justify-center gap-2.5 border transition-all ${
                  active
                    ? 'bg-white text-[#0B1324] border-sky-400/60 shadow-2xl shadow-sky-500/20 ring-2 ring-sky-400/50'
                    : 'surface-card text-[var(--text-main)] hover:border-sky-500/40'
                }`}
              >
                <OsLogo os={tile.key} active={active} />
                <div className="text-sm sm:text-base font-semibold">{tile.label}</div>
                <div
                  className={`text-[10px] sm:text-[11px] font-mono hidden sm:block ${
                    active ? 'text-slate-600' : 'text-[var(--text-subtle)]'
                  }`}
                >
                  {tile.badge}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 3. ACTIVE OS + VERSION DOWNLOAD PANEL */}
        <div className="max-w-5xl mx-auto mt-8 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${versionKey}-${osTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="luminous-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-400 font-semibold">
                      {release.tag} &bull; {release.version}
                    </span>
                    <span className="px-2 py-0.5 rounded-md surface-elevated text-[var(--text-subtle)]">
                      {pkg.arch}
                    </span>
                    <span className="text-[var(--text-subtle)]">{pkg.size}</span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-main)]">
                    CENT Edge Gateway — {osLabel}
                  </h2>

                  <div className="text-xs font-mono text-[var(--text-subtle)] break-all">
                    {pkg.filename} &bull; {pkg.format} &bull; {release.date}
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {localizedGatewayNotes[lang][versionKey].map((n, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                        <Check className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onDownloadR2(pkg.filename, release.version, pkg.r2Url)}
                      className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shadow-md shadow-blue-600/20"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        {tr(lang, `ดาวน์โหลด ${release.version} (${osLabel})`, `Download ${release.version} (${osLabel})`)}
                      </span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopy(pkg.sha256, tr(lang, `คัดลอก SHA-256 (${release.version}) แล้ว`, `Copied SHA-256 (${release.version})`))}
                      className="px-3.5 py-2.5 rounded-xl surface-elevated text-xs font-mono text-[var(--text-main)] hover:border-sky-500/40 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5 text-sky-500" />
                      <span>SHA-256</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="rounded-xl bg-[#030712] border border-slate-800/90 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/50">
                      <span className="text-xs font-mono text-sky-400">
                        Quick Install — {osLabel} ({release.version})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onCopy(
                            pkg.command,
                            tr(lang, `คัดลอกคำสั่งติดตั้ง ${osLabel} (${release.version}) แล้ว`, `Copied ${osLabel} (${release.version}) install command`)
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-slate-800 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{tr(lang, 'คัดลอก', 'Copy')}</span>
                      </button>
                    </div>
                    <pre className="p-4 text-xs font-mono text-sky-300 overflow-x-auto code-scroll leading-relaxed">
                      {pkg.command}
                    </pre>
                  </div>

                  <div className="p-3 rounded-xl surface-elevated flex items-center justify-between gap-3 text-[11px] font-mono">
                    <div className="truncate text-[var(--text-subtle)]">
                      <span className="text-sky-500 mr-1.5">R2 URL:</span>
                      <span>{pkg.r2Url}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCopy(pkg.r2Url, tr(lang, 'คัดลอกลิงก์ R2 แล้ว', 'Copied R2 URL'))}
                      className="text-sky-500 hover:underline shrink-0"
                    >
                      {tr(lang, 'คัดลอกลิงก์', 'Copy URL')}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 4. ALL VERSIONS MATRIX */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-sky-500" />
              <h2 className="text-base sm:text-lg font-semibold text-[var(--text-main)]">
                {tr(lang, `เวอร์ชันทั้งหมดสำหรับ ${osLabel}`, `All Versions for ${osLabel}`)}
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--text-subtle)]">R2 RELEASE ARCHIVE</span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {VERSION_KEYS.map((vk) => {
              const r = gatewayReleases[vk];
              const p = r.packages[osTab];
              const isSelected = versionKey === vk;
              return (
                <div
                  key={vk}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold font-mono text-[var(--text-main)]">
                        {r.version}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                          vk === 'latest'
                            ? 'bg-sky-500/15 text-sky-500'
                            : 'surface-elevated text-[var(--text-subtle)]'
                        }`}
                      >
                        {r.tag}
                      </span>
                      <span className="text-xs text-[var(--text-subtle)] font-mono">
                        &bull; {r.date} &bull; {p.size}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">{p.filename}</div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isSelected && (
                      <button
                        type="button"
                        onClick={() => setVersionKey(vk)}
                        className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-medium text-[var(--text-main)] hover:border-sky-500/40"
                      >
                        {tr(lang, 'ดูคำสั่งติดตั้ง', 'Install Command')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDownloadR2(p.filename, r.version, p.r2Url)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{tr(lang, 'ดาวน์โหลด', 'Download')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
