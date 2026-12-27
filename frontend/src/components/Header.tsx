import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Clock,
  Cpu,
  FileCode2,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Server,
  Sun,
  Terminal,
  UserCheck,
  X,
} from 'lucide-react';
import { tr } from '../data/locales';
import { AuthUser, InstallTabKey, Lang, VIEW_PATHS, ViewName, i18n } from '../data/platformData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  view: ViewName;
  user: AuthUser | null;
  onChangeView: (view: ViewName) => void;
  onSelectGatewayOs: (os?: InstallTabKey) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  lang: Lang;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  view,
  user,
  onChangeView,
  onSelectGatewayOs,
  onOpenAuth,
  onLogout,
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dlMenuOpen, setDlMenuOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const t = i18n[lang];

  const openDlMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDlMenuOpen(true);
  };

  const scheduleCloseDlMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDlMenuOpen(false);
    }, 120);
  };

  const handleNavClick = (e: React.MouseEvent, target: ViewName) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setDlMenuOpen(false);
    onChangeView(target);
    setMobileOpen(false);
  };

  const isDownloadActive = view === 'gateway' || view === 'appliance' || view === 'docs';

  return (
    <div className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <header className="max-w-7xl mx-auto rounded-2xl liquid-glass-nav pointer-events-auto transition-all duration-300">
        <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          <a
            href={VIEW_PATHS.overview}
            onClick={(e) => handleNavClick(e, 'overview')}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <BrandLogo variant="nav" className="transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <div className="text-[16px] font-bold tracking-[0.12em]">
                <span className="text-[var(--text-main)]">CENT</span>
                <span className="cent-text-gradient ml-1">ACCESS</span>
              </div>
              <div className="text-[9.5px] font-medium tracking-[0.14em] text-[var(--text-subtle)] mt-1">
                SMART ENVIRONMENT
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            <a
              href={VIEW_PATHS.overview}
              onClick={(e) => handleNavClick(e, 'overview')}
              className={`relative text-sm transition-colors py-1 ${
                view === 'overview'
                  ? 'text-[var(--text-main)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium'
              }`}
            >
              {t.nav_overview}
              {view === 'overview' && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </a>

            <a
              href={VIEW_PATHS.about}
              onClick={(e) => handleNavClick(e, 'about')}
              className={`relative text-sm transition-colors py-1 ${
                view === 'about'
                  ? 'text-[var(--text-main)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium'
              }`}
            >
              {t.nav_about}
              {view === 'about' && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </a>

            {/* Downloads with Hover Dropdown separating Gateway & Appliance */}
            <div
              className="relative"
              onMouseEnter={openDlMenu}
              onMouseLeave={scheduleCloseDlMenu}
            >
              <a
                href={VIEW_PATHS.gateway}
                onClick={(e) => handleNavClick(e, 'gateway')}
                className={`relative text-sm transition-colors py-1 inline-flex items-center gap-1 ${
                  isDownloadActive
                    ? 'text-[var(--text-main)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium'
                }`}
              >
                <span>{t.nav_downloads}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dlMenuOpen ? 'rotate-180 text-sky-500' : ''
                  }`}
                />
                {isDownloadActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>

              <AnimatePresence>
                {dlMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[320px] z-50"
                  >
                    <div className="liquid-glass-modal rounded-2xl p-2 space-y-0.5">
                      {/* 1. Gateway Page */}
                      <a
                        href={VIEW_PATHS.gateway}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          setDlMenuOpen(false);
                          onSelectGatewayOs();
                        }}
                        className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] flex items-center gap-3 text-left transition-colors"
                      >
                        <Cpu className="w-4 h-4 text-sky-500 shrink-0 ml-1" />
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-main)]">
                            CENT Edge Gateway
                          </div>
                          <div className="text-[10px] text-[var(--text-subtle)]">
                            Windows, Linux (x64 / ARM64) &bull; v1.0, Latest (v2.0)
                          </div>
                        </div>
                      </a>

                      {/* 2. CentSSH Page */}
                      <a
                        href={VIEW_PATHS.centssh}
                        onClick={(e) => handleNavClick(e, 'centssh')}
                        className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] flex items-center gap-3 text-left transition-colors"
                      >
                        <Terminal className="w-4 h-4 text-sky-500 shrink-0 ml-1" />
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-main)]">
                            CentSSH
                          </div>
                          <div className="text-[10px] text-[var(--text-subtle)]">
                            Modern SSH Client &bull; Windows, Linux, macOS
                          </div>
                        </div>
                      </a>

                      {/* 3. Appliance (Disabled / Coming Soon) */}
                      <div
                        aria-disabled="true"
                        className="w-full p-2.5 rounded-xl flex items-center justify-between gap-2 text-left opacity-45 cursor-not-allowed select-none"
                      >
                        <div className="flex items-center gap-3">
                          <Server className="w-4 h-4 text-sky-500 shrink-0 ml-1" />
                          <div>
                            <div className="text-xs font-semibold text-[var(--text-main)]">
                              CENT ACCESS Appliance
                            </div>
                            <div className="text-[10px] text-[var(--text-subtle)]">
                              On-Premise All-in-One Server
                            </div>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-[9px] font-mono font-semibold text-amber-500 shrink-0">
                          <Clock className="w-2.5 h-2.5" />
                          SOON
                        </span>
                      </div>

                      {/* 3. Docs & API Page */}
                      <a
                        href={VIEW_PATHS.docs}
                        onClick={(e) => handleNavClick(e, 'docs')}
                        className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-elevated)] flex items-center gap-3 text-left transition-colors"
                      >
                        <FileCode2 className="w-4 h-4 text-sky-500 shrink-0 ml-1" />
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-main)]">
                            {tr(lang, 'API, SDK & คู่มือติดตั้ง', 'API, SDK & Manuals')}
                          </div>
                          <div className="text-[10px] text-[var(--text-subtle)]">
                            {tr(lang, 'OpenAPI 3.1, CLI และคู่มือ PDF', 'OpenAPI 3.1, CLI & PDF Guides')}
                          </div>
                        </div>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={VIEW_PATHS.support}
              onClick={(e) => handleNavClick(e, 'support')}
              className={`relative text-sm transition-colors py-1 ${
                view === 'support'
                  ? 'text-[var(--text-main)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium'
              }`}
            >
              {t.nav_support}
              {view === 'support' && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </a>

            {user?.role === 'admin' && (
              <a
                href={VIEW_PATHS.admin}
                onClick={(e) => handleNavClick(e, 'admin')}
                className={`relative text-sm transition-colors py-1 ${
                  view === 'admin'
                    ? 'text-[var(--text-main)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium'
                }`}
              >
                {lang === 'th' ? 'จัดการระบบ' : 'Admin'}
                {view === 'admin' && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-600"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="h-8 px-2.5 rounded-full hover:bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
            >
              {lang.toUpperCase()}
            </button>

            {user ? (
              <div className="hidden sm:inline-flex items-center gap-1.5 h-9 pl-3 pr-1.5 rounded-xl surface-elevated text-xs">
                <UserCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="font-medium text-[var(--text-main)] max-w-[100px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  title={tr(lang, 'ออกจากระบบ', 'Sign out')}
                  aria-label="Logout"
                  className="w-6 h-6 rounded-lg hover:bg-rose-500/15 text-[var(--text-muted)] hover:text-rose-500 flex items-center justify-center transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all ml-1 shadow-md shadow-blue-600/25 ring-1 ring-white/25"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{tr(lang, 'เข้าสู่ระบบ', 'Sign In')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-8 h-8 rounded-full hover:bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-main)]"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden hairline-t px-4 py-4 space-y-1 rounded-b-2xl"
            >
              <a
                href={VIEW_PATHS.overview}
                onClick={(e) => handleNavClick(e, 'overview')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'overview' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {t.nav_overview}
              </a>
              <a
                href={VIEW_PATHS.about}
                onClick={(e) => handleNavClick(e, 'about')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'about' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {t.nav_about}
              </a>
              <a
                href={VIEW_PATHS.gateway}
                onClick={(e) => handleNavClick(e, 'gateway')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'gateway' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {tr(lang, 'ดาวน์โหลด Gateway (Win / Linux)', 'Download Gateway (Win / Linux)')}
              </a>
              <a
                href={VIEW_PATHS.centssh}
                onClick={(e) => handleNavClick(e, 'centssh')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'centssh' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {tr(lang, 'ดาวน์โหลด CentSSH (SSH Client)', 'Download CentSSH (SSH Client)')}
              </a>
              <div
                aria-disabled="true"
                className="flex items-center justify-between w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-main)] opacity-45 cursor-not-allowed select-none"
              >
                <span>CENT ACCESS Appliance</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-[10px] font-mono text-amber-500">
                  SOON
                </span>
              </div>
              <a
                href={VIEW_PATHS.docs}
                onClick={(e) => handleNavClick(e, 'docs')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'docs' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {tr(lang, 'API, SDK & คู่มือติดตั้ง', 'API, SDK & Manuals')}
              </a>
              <a
                href={VIEW_PATHS.support}
                onClick={(e) => handleNavClick(e, 'support')}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === 'support' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                }`}
              >
                {t.nav_support}
              </a>
              {user?.role === 'admin' && (
                <a
                  href={VIEW_PATHS.admin}
                  onClick={(e) => handleNavClick(e, 'admin')}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    view === 'admin' ? 'bg-sky-500/10 text-sky-500 font-semibold' : 'text-[var(--text-main)]'
                  }`}
                >
                  {lang === 'th' ? 'จัดการระบบ' : 'Admin'}
                </a>
              )}
              <div className="pt-3 space-y-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full py-2 rounded-lg surface-elevated text-xs font-medium text-[var(--text-main)] inline-flex items-center justify-center gap-2"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-500" />}
                  <span>
                    {isDark
                      ? tr(lang, 'สลับเป็นโหมดกลางวัน', 'Switch to Light Mode')
                      : tr(lang, 'สลับเป็นโหมดกลางคืน', 'Switch to Dark Mode')}
                  </span>
                </button>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLogout();
                    }}
                    className="w-full py-2.5 rounded-lg surface-elevated text-sm font-medium text-[var(--text-main)] inline-flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    <span>{tr(lang, `ออกจากระบบ (${user.name.split(' ')[0]})`, `Sign out (${user.name.split(' ')[0]})`)}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>{tr(lang, 'เข้าสู่ระบบสมาชิก', 'Member Sign In')}</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};
