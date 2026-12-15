import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Download, Lock, LogIn, Search, ShieldCheck } from 'lucide-react';
import { tr } from '../data/locales';
import { AuthUser, Lang, ResourceCategory, ResourceItem, resources } from '../data/platformData';

interface DocsViewProps {
  lang: Lang;
  user: AuthUser | null;
  onOpenAuth: () => void;
  onOpenDetail: (res: ResourceItem) => void;
  onDownload: (res: ResourceItem) => void;
}

export const DocsView: React.FC<DocsViewProps> = ({
  lang,
  user,
  onOpenAuth,
  onOpenDetail,
  onDownload,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ResourceCategory>('all');

  const categories: { id: ResourceCategory; label: string }[] = [
    { id: 'all', label: tr(lang, 'ทั้งหมด', 'All') },
    { id: 'api', label: 'API & SDK' },
    { id: 'manual', label: tr(lang, 'คู่มือติดตั้ง', 'Manuals') },
    { id: 'tools', label: tr(lang, 'เครื่องมือ', 'Tools') },
  ];

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((r) => {
      const matchCat = category === 'all' || r.category === category;
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.os.some((o) => o.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [search, category]);

  return (
    <section className="view-section">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div>
            <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-2">
              Developer &amp; Documentation
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-main)]">
              API, SDK,{' '}
              <span className="font-editorial text-[38px] sm:text-[46px] cent-text-gradient font-normal">
                Manual &amp; Tools
              </span>
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-2 max-w-xl">
              {tr(
                lang,
                'รวมเอกสาร OpenAPI 3.1 Specification, Developer Integration Kit (Go / TypeScript / Python), คู่มือติดตั้งหน้างาน และเครื่องมือ CLI สำหรับตรวจสอบเครือข่าย',
                'Official OpenAPI 3.1 Specification, Developer Integration Kits (Go / TypeScript / Python), setup manuals, and network discovery CLI tools.'
              )}
            </p>
          </div>

          <div className="w-full lg:w-72 relative">
            <Search className="w-4 h-4 text-[var(--text-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tr(lang, 'ค้นหา API, คู่มือ, เครื่องมือ...', 'Search API, manuals, tools...')}
              className="w-full h-10 pl-10 pr-4 rounded-xl surface-card text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Member Access Banner */}
        <div className="mt-6 rounded-2xl p-4 sm:p-5 surface-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {user && user.status === 'active' ? (
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              <span className="text-[var(--text-muted)]">
                {tr(lang, 'เข้าสู่ระบบสมาชิกแล้วในนาม', 'Signed in as')}{' '}
                <strong className="text-[var(--text-main)]">{user.name}</strong> ({user.email}) —{' '}
                {tr(lang, 'พร้อมดาวน์โหลดเอกสารและ SDK ทั้งหมด', 'ready to download all docs & SDKs')}
              </span>
            </div>
          ) : user && user.status === 'pending' ? (
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
              <span className="text-[var(--text-muted)]">
                {tr(lang, 'บัญชีของ', 'Account')}{' '}
                <strong className="text-[var(--text-main)]">{user.name}</strong> ({user.email}){' '}
                <span className="text-amber-500 font-semibold">
                  {tr(lang, 'อยู่ระหว่างรอ Admin อนุมัติ', 'is pending admin approval')}
                </span>{' '}
                — {tr(lang, 'เมื่ออนุมัติแล้วจะดาวน์โหลดเอกสารได้ทันที', 'downloads unlock once approved')}
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <Lock className="w-5 h-5 text-sky-500 shrink-0" />
                <span className="text-[var(--text-muted)]">
                  {tr(
                    lang,
                    'เอกสาร API Spec, SDK และคู่มือติดตั้งสงวนสิทธิ์สำหรับสมาชิกที่ได้รับอนุมัติ —',
                    'API specs, SDKs, and setup manuals require an approved member account —'
                  )}{' '}
                  <strong className="text-[var(--text-main)]">
                    {tr(lang, 'เข้าสู่ระบบหรือสมัครสมาชิกเพื่อขอสิทธิ์', 'Sign in or register to request access')}
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{tr(lang, 'เข้าสู่ระบบ / สมัครสมาชิก', 'Sign In / Sign Up')}</span>
              </button>
            </>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'text-white border-transparent'
                      : 'surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dl-cat-pill"
                      className="absolute inset-0 rounded-full bg-[#2563EB]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
          <div className="text-xs font-mono text-[var(--text-subtle)]">
            <span className="text-[var(--text-main)] font-semibold">{filteredDocs.length}</span>{' '}
            {tr(lang, 'รายการ', 'items')}
          </div>
        </div>

        {filteredDocs.length > 0 ? (
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {filteredDocs.map((r) => (
              <div
                key={r.id}
                className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-sky-500/35 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-sky-500">{r.category.toUpperCase()}</span>
                    <span className="text-[var(--text-subtle)]">
                      {r.version} &bull; {r.size}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-[var(--text-main)] mt-2">{r.title}</h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed">{r.desc}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 hairline-t">
                  <div className="flex flex-wrap gap-1.5">
                    {r.os.map((o) => (
                      <span
                        key={o}
                        className="px-2 py-0.5 rounded-md surface-elevated text-[11px] font-mono text-[var(--text-subtle)]"
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenDetail(r)}
                      className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-medium text-[var(--text-main)] hover:border-sky-500/40 transition-colors"
                    >
                      {tr(lang, 'รายละเอียด', 'Details')}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownload(r)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        user?.status === 'pending'
                          ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30 cursor-not-allowed'
                          : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                      }`}
                    >
                      {user?.status === 'active' ? (
                        <Download className="w-3.5 h-3.5" />
                      ) : user?.status === 'pending' ? (
                        <Clock className="w-3.5 h-3.5" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {user?.status === 'active'
                          ? tr(lang, 'ดาวน์โหลด', 'Download')
                          : user?.status === 'pending'
                            ? tr(lang, 'รออนุมัติ', 'Pending')
                            : tr(lang, 'เข้าสู่ระบบเพื่อโหลด', 'Sign in to download')}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 surface-card rounded-2xl p-10 text-center">
            <div className="text-base font-semibold text-[var(--text-main)]">
              {tr(lang, 'ไม่พบไฟล์หรือเอกสารที่ตรงกับคำค้นหา', 'No matching documents or tools found')}
            </div>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearch('');
              }}
              className="mt-3 px-4 py-2 rounded-lg surface-elevated text-xs font-medium text-sky-500"
            >
              {tr(lang, 'ล้างตัวกรอง', 'Reset filters')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
