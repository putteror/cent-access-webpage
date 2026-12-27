import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderSync,
  KeyRound,
  Layers,
  Tag,
  Terminal,
  Zap,
} from 'lucide-react';
import { tr } from '../data/locales';
import {
  CentSshOsKey,
  Lang,
  centSshReleases,
} from '../data/platformData';

interface CentSshViewProps {
  lang: Lang;
  onDownloadR2: (filename: string, version: string, r2Url: string) => void;
  onCopy: (text: string, msg: string) => void;
}

function detectCentSshOs(): CentSshOsKey {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux') && !ua.includes('android')) return 'linux';
  return 'windows';
}

const OsLogo: React.FC<{ os: CentSshOsKey; active: boolean }> = ({ os, active }) => {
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

const OS_TILES: { key: CentSshOsKey; label: string; badge: string }[] = [
  { key: 'windows', label: 'Windows', badge: 'Windows 10 / 11 (x64)' },
  { key: 'linux', label: 'Linux', badge: 'Ubuntu / Debian / AppImage' },
  { key: 'macos', label: 'macOS', badge: 'Apple Silicon / Intel' },
];

export const CentSshView: React.FC<CentSshViewProps> = ({
  lang,
  onDownloadR2,
  onCopy,
}) => {
  const [osTab, setOsTab] = useState<CentSshOsKey>(() => detectCentSshOs());
  const [versionIdx, setVersionIdx] = useState(0);

  const release = centSshReleases[versionIdx] || centSshReleases[0];
  const pkg = release.packages[osTab];
  const osLabel = OS_TILES.find((t) => t.key === osTab)?.label || 'Windows';
  const notes = lang === 'th' ? release.notesTh : release.notesEn;

  const features = [
    {
      icon: Layers,
      title: tr(lang, 'จัดการเซสชันเป็นกลุ่ม', 'Saved Hosts & Groups'),
      desc: tr(
        lang,
        'จัดระเบียบเซิร์ฟเวอร์ แยกโปรเจกต์/ไซต์งาน พร้อมเปิดหลายแท็บพร้อมกัน',
        'Organize servers by project or site with multi-tab terminal workspaces.'
      ),
    },
    {
      icon: KeyRound,
      title: tr(lang, 'รองรับ SSH Key & Vault', 'SSH Keys & Credentials'),
      desc: tr(
        lang,
        'รองรับ Private Key (Ed25519 / RSA) และเก็บรหัสผ่านอย่างปลอดภัยในเครื่อง',
        'Manage Ed25519/RSA keys and credentials securely on your local machine.'
      ),
    },
    {
      icon: FolderSync,
      title: tr(lang, 'SFTP ในตัว', 'Built-in SFTP Browser'),
      desc: tr(
        lang,
        'อัปโหลด-ดาวน์โหลดไฟล์และดูโครงสร้างโฟลเดอร์บนเซิร์ฟเวอร์ได้ทันที',
        'Browse remote directories and transfer files without switching apps.'
      ),
    },
    {
      icon: Zap,
      title: tr(lang, 'เบา รวดเร็ว เปิดติดทันที', 'Lightweight & Fast'),
      desc: tr(
        lang,
        'ออกแบบให้เปิดใช้งานได้ไว กิน RAM น้อย ทดแทน PuTTY และ Termius ได้ครบ',
        'Built for speed and low memory usage as a modern PuTTY/Termius alternative.'
      ),
    },
  ];

  return (
    <section className="view-section">
      {/* 1. CENTERED HERO */}
      <div className="pt-28 pb-12 lg:pt-36 lg:pb-16 text-center px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-glass-pill text-[11px] font-mono tracking-[0.16em] text-sky-500 uppercase mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>CENTSSH &bull; MODERN SSH CLIENT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-[var(--text-main)]">
            {tr(lang, 'ดาวน์โหลด', 'Download')}{' '}
            <span className="cent-text-gradient">CentSSH</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            {tr(
              lang,
              'โปรแกรม SSH Client สมัยใหม่สำหรับจัดการเซิร์ฟเวอร์และอุปกรณ์เครือข่าย — สะดวก รวดเร็ว เหมือน Termius แต่เบาแบบ PuTTY',
              'A modern, fast SSH client for managing servers and network devices — the workflow of Termius with the lightness of PuTTY.'
            )}
          </p>

          {/* Version Selector Pills */}
          {centSshReleases.length > 0 && (
            <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full liquid-glass-pill">
              {centSshReleases.map((r, idx) => {
                const active = idx === versionIdx;
                return (
                  <button
                    key={r.version}
                    type="button"
                    onClick={() => setVersionIdx(idx)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors inline-flex items-center gap-1.5 ${
                      active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="centssh-version-pill"
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{r.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. OS TILES */}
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

        {/* 3. ACTIVE DOWNLOAD CARD */}
        <div className="max-w-5xl mx-auto mt-8 text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${release.version}-${osTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="luminous-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-400 font-semibold">
                      {release.tag} &bull; {release.version}
                    </span>
                    <span className="px-2 py-0.5 rounded-md surface-elevated text-[var(--text-subtle)]">
                      {pkg.arch}
                    </span>
                    {pkg.size && <span className="text-[var(--text-subtle)]">{pkg.size}</span>}
                  </div>

                  <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-main)]">
                    CentSSH — {osLabel}
                  </h2>

                  <div className="text-xs font-mono text-[var(--text-subtle)] break-all">
                    {pkg.filename} &bull; {pkg.format} &bull; {release.date}
                  </div>

                  <ul className="space-y-1.5 pt-1">
                    {notes.map((n, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[var(--text-muted)]">
                        <Check className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {pkg.r2Url ? (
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
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="px-4 py-2.5 rounded-xl surface-elevated text-[var(--text-subtle)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-not-allowed opacity-75"
                      >
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>
                          {tr(lang, `กำลังอัปโหลดไฟล์ (${osLabel})`, `Coming Soon (${osLabel})`)}
                        </span>
                      </button>
                    )}

                    {pkg.sha256 && (
                      <button
                        type="button"
                        onClick={() =>
                          onCopy(
                            pkg.sha256,
                            tr(lang, `คัดลอก SHA-256 (${release.version}) แล้ว`, `Copied SHA-256 (${release.version})`)
                          )
                        }
                        className="px-3.5 py-2.5 rounded-xl surface-elevated text-xs font-mono text-[var(--text-main)] hover:border-sky-500/40 inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5 text-sky-500" />
                        <span>SHA-256</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Terminal preview card */}
                <div className="lg:col-span-6">
                  <div className="rounded-xl bg-[#030712] border border-slate-800/90 overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-900/50">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        CentSSH &bull; prod-gateway-01
                      </span>
                      <span className="w-10" />
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto code-scroll leading-relaxed">
{`$ ssh admin@prod-gateway-01
Connected to prod-gateway-01 (Ed25519 key)
Latency: 12 ms  |  SFTP: Ready

admin@prod-gateway-01:~$ systemctl status cent-gateway
● cent-gateway.service - CENT Edge Gateway
   Active: active (running) since Mon 08:14:22 ICT`}
                    </pre>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 4. FEATURE HIGHLIGHTS */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="surface-card rounded-2xl p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-sky-400" />
                </div>
                <h3 className="text-sm font-semibold text-[var(--text-main)]">{f.title}</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. RELEASE ARCHIVE */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 pb-4 hairline-b">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-sky-500" />
              <h2 className="text-base sm:text-lg font-semibold text-[var(--text-main)]">
                {tr(lang, `เวอร์ชันทั้งหมดสำหรับ ${osLabel}`, `All Versions for ${osLabel}`)}
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--text-subtle)]">CENTSSH RELEASES</span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {centSshReleases.map((r, idx) => {
              const p = r.packages[osTab];
              return (
                <div
                  key={r.version}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold font-mono text-[var(--text-main)]">
                        {r.version}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-sky-500/15 text-sky-500">
                        {r.tag}
                      </span>
                      <span className="text-xs text-[var(--text-subtle)] font-mono">
                        &bull; {r.date}{p.size ? ` • ${p.size}` : ''}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">{p.filename}</div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {idx !== versionIdx && (
                      <button
                        type="button"
                        onClick={() => setVersionIdx(idx)}
                        className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-medium text-[var(--text-main)] hover:border-sky-500/40"
                      >
                        {tr(lang, 'ดูรายละเอียด', 'Details')}
                      </button>
                    )}
                    {p.r2Url ? (
                      <button
                        type="button"
                        onClick={() => onDownloadR2(p.filename, r.version, p.r2Url)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{tr(lang, 'ดาวน์โหลด', 'Download')}</span>
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-mono text-amber-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        SOON
                      </span>
                    )}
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
