import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { DemoModal, DetailModal, LightboxModal, Toast } from './components/Modals';
import { tr } from './data/locales';
import { AuthUser, InstallTabKey, Lang, ResourceItem, VIEW_META, VIEW_PATHS, ViewName, viewFromPath } from './data/platformData';
import { AboutView } from './views/AboutView';
import { AdminView } from './views/AdminView';
import { ApplianceView } from './views/ApplianceView';
import { AuthView } from './views/AuthView';
import { CentSshView } from './views/CentSshView';
import { DocsView } from './views/DocsView';
import { GatewayView } from './views/GatewayView';
import { OverviewView } from './views/OverviewView';
import { SupportView } from './views/SupportView';

function isNightTime(): boolean {
  const hour = new Date().getHours();
  return hour < 6 || hour >= 18;
}

export function App() {
  const [view, setView] = useState<ViewName>(() => viewFromPath(window.location.pathname));
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('cent_lang');
    return saved === 'en' ? 'en' : 'th';
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    const override = sessionStorage.getItem('cent_theme_override');
    if (override === 'dark') return true;
    if (override === 'light') return false;
    return isNightTime();
  });
  const [detailRes, setDetailRes] = useState<ResourceItem | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [gatewayInitialOs, setGatewayInitialOs] = useState<{ os: InstallTabKey; nonce: number } | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [authReturnView, setAuthReturnView] = useState<ViewName>('docs');
  const [pendingDoc, setPendingDoc] = useState<ResourceItem | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!sessionStorage.getItem('cent_theme_override')) {
        setIsDark(isNightTime());
      }
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      sessionStorage.setItem('cent_theme_override', next ? 'dark' : 'light');
      return next;
    });
  }, []);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((resData) => {
        const u = resData?.data?.user ?? resData?.user;
        if (u) setUser(u);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const meta = VIEW_META[view];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [view]);

  useEffect(() => {
    const onPopState = () => {
      setView(viewFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailRes(null);
        setDemoOpen(false);
        setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  const handleChangeView = useCallback((nextView: ViewName) => {
    setView(nextView);
    const targetPath = VIEW_PATHS[nextView];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopy = useCallback(
    (text: string, successMsg: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(successMsg))
          .catch(() => showToast('ไม่สามารถคัดลอกได้'));
      } else {
        showToast('ไม่สามารถคัดลอกได้');
      }
    },
    [showToast]
  );

  const triggerFileDownload = useCallback(
    (res: ResourceItem) => {
      const blob = new Blob([res.sampleContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`กำลังดาวน์โหลด ${res.filename} (${res.version})`);
    },
    [showToast]
  );

  const handleProtectedDocDownload = useCallback(
    async (res: ResourceItem) => {
      if (!user) {
        setPendingDoc(res);
        setAuthReturnView('docs');
        setAuthReason(`กรุณาเข้าสู่ระบบสมาชิกก่อนดาวน์โหลด "${res.title}"`);
        handleChangeView('login');
        return;
      }

      try {
        const resp = await fetch('/api/docs/download', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ resource_id: res.id, filename: res.filename }),
        });
        if (resp.status === 401) {
          setUser(null);
          setPendingDoc(res);
          setAuthReturnView('docs');
          setAuthReason('Session หมดอายุ กรุณาเข้าสู่ระบบใหม่เพื่อดาวน์โหลด');
          handleChangeView('login');
          return;
        }
        if (resp.status === 403) {
          const errData = await resp.json().catch(() => ({}));
          showToast(errData.error || 'บัญชีของคุณยังไม่ได้รับอนุมัติ');
          return;
        }
      } catch {
        // Proceed with local sample download if offline in dev
      }
      triggerFileDownload(res);
    },
    [user, triggerFileDownload, handleChangeView, showToast]
  );

  const handleLogout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {});
    setUser(null);
    showToast('ออกจากระบบแล้ว');
  }, [showToast]);

  const handleDownloadR2 = useCallback(
    (filename: string, version: string, r2Url: string) => {
      showToast(`กำลังดาวน์โหลด ${filename} (${version}) จาก R2`);
      void fetch('/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resource_id: `gateway-${version}`, filename }),
      }).catch(() => {});

      const a = document.createElement('a');
      a.href = r2Url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    },
    [showToast]
  );

  const isAuthPage = view === 'login' || view === 'register';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col selection:bg-sky-500/30 selection:text-sky-300">
        {!isAuthPage && (
          <Header
            view={view}
            user={user}
            onChangeView={handleChangeView}
            onSelectGatewayOs={(os) => {
              if (os) setGatewayInitialOs({ os, nonce: Date.now() });
              handleChangeView('gateway');
            }}
            onOpenAuth={() => {
              setAuthReason(null);
              setPendingDoc(null);
              setAuthReturnView(view);
              handleChangeView('login');
            }}
            onLogout={handleLogout}
            lang={lang}
            onToggleLang={() =>
            setLang((prev) => {
              const next = prev === 'th' ? 'en' : 'th';
              localStorage.setItem('cent_lang', next);
              return next;
            })
          }
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
          />
        )}

        {/* Corner Celestial Planet Theme Toggle (Auto 06:00–18:00 Light, 18:00–06:00 Dark) */}
        <button
          type="button"
          onClick={handleToggleTheme}
          title={
            isDark
              ? tr(lang, 'โหมดกลางคืน (คลิกเพื่อสลับเป็นกลางวัน)', 'Night Mode (click for Day)')
              : tr(lang, 'โหมดกลางวัน (คลิกเพื่อสลับเป็นกลางคืน)', 'Day Mode (click for Night)')
          }
          aria-label="Toggle Day/Night Theme"
          className={`hidden lg:block fixed -top-11 -right-11 z-50 w-20 h-20 rounded-full border backdrop-blur-xl opacity-85 hover:opacity-100 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer ${
            isDark
              ? 'bg-gradient-to-br from-sky-200/35 via-indigo-400/25 to-slate-900/90 border-sky-300/35 shadow-[0_0_28px_rgba(56,189,248,0.32),inset_0_0_16px_rgba(186,230,253,0.25)]'
              : 'bg-gradient-to-br from-amber-200 via-amber-300/95 to-orange-400/90 border-amber-200/75 shadow-[0_0_28px_rgba(251,191,36,0.5),0_0_56px_rgba(245,158,11,0.25)]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-1.5 rounded-full border transition-colors duration-300 ${
              isDark ? 'border-sky-300/15' : 'border-amber-400/25'
            }`}
          />
        </button>

        <main className="flex-1">
          {view === 'overview' && (
            <OverviewView
              lang={lang}
              isDark={isDark}
              onChangeView={handleChangeView}
              onOpenDemo={() => setDemoOpen(true)}
            />
          )}
          {view === 'about' && (
            <AboutView
              lang={lang}
              onChangeView={handleChangeView}
              onOpenDemo={() => setDemoOpen(true)}
              onOpenLightbox={(src, alt) => setLightbox({ src, alt })}
            />
          )}
          {view === 'gateway' && (
            <GatewayView
              lang={lang}
              initialOs={gatewayInitialOs}
              onDownloadR2={handleDownloadR2}
              onCopy={handleCopy}
            />
          )}
          {view === 'centssh' && (
            <CentSshView
              lang={lang}
              onDownloadR2={handleDownloadR2}
              onCopy={handleCopy}
            />
          )}
          {view === 'appliance' && (
            <ApplianceView
              lang={lang}
              onChangeView={handleChangeView}
              onOpenDemo={() => setDemoOpen(true)}
            />
          )}
          {view === 'docs' && (
            <DocsView
              lang={lang}
              user={user}
              onOpenAuth={() => {
                setAuthReason(null);
                setPendingDoc(null);
                setAuthReturnView('docs');
                handleChangeView('login');
              }}
              onOpenDetail={(res) => setDetailRes(res)}
              onDownload={handleProtectedDocDownload}
            />
          )}
          {view === 'admin' && (
            <AdminView
              lang={lang}
              user={user}
              onChangeView={handleChangeView}
              onToast={showToast}
            />
          )}
          {view === 'support' && (
            <SupportView
              lang={lang}
              onSubmitInquiry={(name) =>
                showToast(tr(lang, `ได้รับคำขอของคุณ ${name} แล้ว`, `Support request received from ${name}`))
              }
            />
          )}
          {isAuthPage && (
            <AuthView
              lang={lang}
              mode={view === 'register' ? 'register' : 'login'}
              isDark={isDark}
              reason={authReason}
              onSwitchMode={(nextMode) => handleChangeView(nextMode)}
              onBackHome={(target) => {
                setAuthReason(null);
                setPendingDoc(null);
                handleChangeView(target);
              }}
              onSuccess={async (loggedInUser, mode) => {
                setUser(loggedInUser);
                setAuthReason(null);
                if (loggedInUser.status === 'pending') {
                  setPendingDoc(null);
                  showToast(
                    mode === 'register'
                      ? `สมัครสมาชิกสำเร็จ บัญชีของ ${loggedInUser.name} อยู่ระหว่างรอ Admin อนุมัติ`
                      : `บัญชีของ ${loggedInUser.name} อยู่ระหว่างรอ Admin อนุมัติ`
                  );
                  handleChangeView('docs');
                  return;
                }
                showToast(
                  mode === 'register'
                    ? `สมัครสมาชิกสำเร็จ ยินดีต้อนรับคุณ ${loggedInUser.name}`
                    : `เข้าสู่ระบบแล้ว ยินดีต้อนรับคุณ ${loggedInUser.name}`
                );
                const returnTo =
                  pendingDoc
                    ? 'docs'
                    : loggedInUser.role === 'admin' && (authReturnView === 'login' || authReturnView === 'register')
                      ? 'admin'
                      : authReturnView === 'login' || authReturnView === 'register'
                        ? 'docs'
                        : authReturnView;
                handleChangeView(returnTo);
                if (pendingDoc) {
                  const docToDownload = pendingDoc;
                  setPendingDoc(null);
                  await fetch('/api/docs/download', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ resource_id: docToDownload.id, filename: docToDownload.filename }),
                  }).catch(() => {});
                  triggerFileDownload(docToDownload);
                }
              }}
            />
          )}
        </main>

        {!isAuthPage && <Footer lang={lang} onChangeView={handleChangeView} />}

        <DetailModal
          lang={lang}
          resource={detailRes}
          onClose={() => setDetailRes(null)}
          onDownload={handleProtectedDocDownload}
          onCopySha={(sha) => handleCopy(sha, tr(lang, 'คัดลอก SHA-256 แล้ว', 'Copied SHA-256'))}
        />

        <DemoModal
          lang={lang}
          open={demoOpen}
          onClose={() => setDemoOpen(false)}
          onSubmit={(name) =>
            showToast(tr(lang, `บันทึกนัดชมระบบของคุณ ${name} แล้ว`, `Demo request saved for ${name}`))
          }
        />

        <LightboxModal
          src={lightbox?.src || null}
          alt={lightbox?.alt}
          onClose={() => setLightbox(null)}
        />

        <Toast message={toastMsg} />
      </div>
    </MotionConfig>
  );
}

export default App;
