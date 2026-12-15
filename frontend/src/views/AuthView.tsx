import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Check,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { tr } from '../data/locales';
import { AuthUser, IMAGES, Lang, ViewName } from '../data/platformData';

interface AuthViewProps {
  lang: Lang;
  mode: 'login' | 'register';
  isDark: boolean;
  reason?: string | null;
  onSwitchMode: (mode: 'login' | 'register') => void;
  onBackHome: (view: ViewName) => void;
  onSuccess: (user: AuthUser, mode: 'login' | 'register') => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  lang,
  mode,
  isDark,
  reason,
  onSwitchMode,
  onBackHome,
  onSuccess,
}) => {
  const memberPerks = [
    tr(
      lang,
      'ดาวน์โหลด OpenAPI 3.1 Specification, Postman และ SDK (Go / TS / Python)',
      'Download OpenAPI 3.1 Specification, Postman Collections, and SDKs (Go / TS / Python)'
    ),
    tr(
      lang,
      'เข้าถึงคู่มือติดตั้ง On-Premise (Windows Server 2025) และ 3D Digital Twin Spec',
      'Access On-Premise setup guides (Windows Server 2025) and 3D Digital Twin specs'
    ),
    tr(
      lang,
      'เตรียมพร้อมรับสิทธิ์อัปโหลดและจัดการ Plugin สำหรับ CENT Edge Gateway (เร็วๆ นี้)',
      'Early access to upload and manage CENT Edge Gateway plugins (coming soon)'
    ),
  ];
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleModeSwitch = (nextMode: 'login' | 'register') => {
    setErrorMsg(null);
    onSwitchMode(nextMode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { email, password }
          : { name, organization, email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'ไม่สามารถดำเนินการได้');
      }

      onSuccess(data?.data?.user ?? data?.user, mode);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen grid lg:grid-cols-12">
      {/* Left Visual Brand Showcase */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-[#0D1E40] text-white flex-col justify-between p-12">
        <img
          src={isDark ? IMAGES.heroWave : IMAGES.enterpriseBuilding}
          alt="CENT ACCESS Smart Environment"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1324]/90 via-[#0F2550]/75 to-[#0B1324]/95" />

        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onBackHome('overview')}
            className="inline-flex items-center gap-3 text-left group"
          >
            <BrandLogo variant="nav" className="transition-transform group-hover:scale-105" />
            <div className="leading-none">
              <div className="text-[16px] font-bold tracking-[0.12em]">
                <span>CENT</span>
                <span className="cent-text-gradient ml-1">ACCESS</span>
              </div>
              <div className="text-[9.5px] font-medium tracking-[0.14em] text-slate-300 mt-1">
                SMART ENVIRONMENT
              </div>
            </div>
          </button>

          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-mono text-sky-300">
            DEVELOPER &amp; PARTNER PORTAL
          </span>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <h2 className="text-3xl xl:text-4xl font-semibold tracking-tight leading-[1.2]">
            {tr(lang, 'ศูนย์กลางนักพัฒนาและ', 'Developer &')}{' '}
            <span className="font-editorial text-[42px] xl:text-[48px] cent-text-gradient font-normal">
              System Integrator
            </span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {tr(
              lang,
              'เข้าสู่ระบบเพื่อดาวน์โหลดสเปก OpenAPI, SDK, คู่มือติดตั้งระดับองค์กร และเชื่อมต่อระบบเข้ากับ CENT ACCESS',
              'Sign in to access OpenAPI specs, SDKs, enterprise deployment guides, and integrate with CENT ACCESS.'
            )}
          </p>

          <ul className="space-y-3 pt-2">
            {memberPerks.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 text-xs text-slate-400 font-mono">
          &copy; 2026 CENT ACCESS &bull; Smart Environment Platform
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center px-5 sm:px-10 py-10 lg:px-16 bg-[var(--bg-base)]">
        <div className="w-full max-w-md mx-auto">
          <div className="flex items-center justify-between mb-8">
            <button
              type="button"
              onClick={() => onBackHome('overview')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{tr(lang, 'กลับหน้าหลัก', 'Back to Home')}</span>
            </button>

            <div className="lg:hidden flex items-center gap-2">
              <BrandLogo variant="footer" />
              <span className="text-xs font-bold tracking-[0.12em] text-[var(--text-main)]">
                CENT <span className="text-sky-500">ACCESS</span>
              </span>
            </div>
          </div>

          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="luminous-card rounded-3xl p-7 sm:p-8"
          >
            <div className="mb-6">
              <p className="text-[11px] font-mono tracking-[0.16em] text-sky-500 uppercase mb-1.5">
                {mode === 'login' ? 'Member Sign In' : 'Create Account'}
              </p>
              <h1 className="text-2xl font-semibold text-[var(--text-main)]">
                {mode === 'login'
                  ? tr(lang, 'เข้าสู่ระบบสมาชิก', 'Member Sign In')
                  : tr(lang, 'สมัครสมาชิก CENT ACCESS', 'Create CENT ACCESS Account')}
              </h1>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {mode === 'login'
                  ? tr(lang, 'กรอกอีเมลและรหัสผ่านเพื่อเข้าถึงเอกสารและเครื่องมือทั้งหมด', 'Enter your email and password to access docs and tools')
                  : tr(lang, 'สร้างบัญชีฟรีเพื่อดาวน์โหลด API Specs, SDK และคู่มือติดตั้ง', 'Register for free to request access to API specs, SDKs, and guides')}
              </p>
            </div>

            {reason && (
              <div className="mb-5 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs text-sky-500 leading-relaxed">
                {reason}
              </div>
            )}

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl surface-elevated mb-5">
              <button
                type="button"
                onClick={() => handleModeSwitch('login')}
                className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                  mode === 'login'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{tr(lang, 'เข้าสู่ระบบ', 'Sign In')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('register')}
                className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                  mode === 'register'
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{tr(lang, 'สมัครสมาชิก', 'Sign Up')}</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                      {tr(lang, 'ชื่อ-นามสกุล *', 'Full Name *')}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={tr(lang, 'เช่น สมชาย วิศวกรรม', 'e.g. Alex Engineering')}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                      {tr(lang, 'องค์กร / บริษัท (ถ้ามี)', 'Organization / Company (optional)')}
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={tr(lang, 'ชื่อบริษัทหรือทีมพัฒนา', 'Company or team name')}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'อีเมล *', 'Email *')}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'รหัสผ่าน *', 'Password *')}{' '}
                  {mode === 'register' && (
                    <span className="text-[11px] text-[var(--text-subtle)]">
                      {tr(lang, '(อย่างน้อย 8 ตัวอักษร)', '(min 8 characters)')}
                    </span>
                  )}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={mode === 'register' ? 8 : 1}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 pl-10 pr-10 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-subtle)] hover:text-[var(--text-main)]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-md shadow-blue-600/20"
              >
                {submitting
                  ? tr(lang, 'กำลังดำเนินการ...', 'Please wait...')
                  : mode === 'login'
                    ? tr(lang, 'เข้าสู่ระบบ', 'Sign In')
                    : tr(lang, 'สมัครสมาชิก', 'Create Account')}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
