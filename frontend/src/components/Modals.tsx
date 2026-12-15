import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Copy, Download, X } from 'lucide-react';
import { tr } from '../data/locales';
import { Lang, ResourceItem } from '../data/platformData';

interface DetailModalProps {
  lang: Lang;
  resource: ResourceItem | null;
  onClose: () => void;
  onDownload: (resource: ResourceItem) => void;
  onCopySha: (sha: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  lang,
  resource,
  onClose,
  onDownload,
  onCopySha,
}) => {
  return (
    <AnimatePresence>
      {resource && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-modal rounded-2xl w-full max-w-xl overflow-hidden"
          >
            <div className="px-6 py-4 hairline-b flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-sky-500">
                  {resource.category.toUpperCase()} &bull; {resource.version}
                </span>
                <h3 className="text-lg font-semibold text-[var(--text-main)]">{resource.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg surface-elevated flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto text-sm text-[var(--text-muted)]">
              <p className="leading-relaxed">{resource.desc}</p>

              <div className="p-3.5 rounded-xl surface-elevated font-mono text-xs space-y-1">
                <div className="flex items-center justify-between text-[var(--text-subtle)]">
                  <span>SHA-256 CHECKSUM</span>
                  <button
                    type="button"
                    onClick={() => onCopySha(resource.sha256)}
                    className="inline-flex items-center gap-1 text-sky-500 hover:underline"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{tr(lang, 'คัดลอก', 'Copy')}</span>
                  </button>
                </div>
                <div className="break-all text-[var(--text-main)]">{resource.sha256}</div>
              </div>

              <div>
                <div className="text-xs font-semibold text-[var(--text-main)] mb-2">Release Notes</div>
                <ul className="space-y-1.5 text-xs">
                  {resource.changelog.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-sky-500">&bull;</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-semibold text-[var(--text-main)] mb-2">
                  {tr(lang, `ตัวอย่างไฟล์ (${resource.filename})`, `Sample File (${resource.filename})`)}
                </div>
                <pre className="p-3.5 rounded-xl bg-[#030712] text-sky-300 text-xs font-mono overflow-x-auto code-scroll">
                  {resource.sampleContent}
                </pre>
              </div>
            </div>

            <div className="px-6 py-4 hairline-t flex items-center justify-end gap-2 bg-[var(--bg-elevated)]/50">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg surface-elevated text-xs font-medium text-[var(--text-main)]"
              >
                {tr(lang, 'ปิด', 'Close')}
              </button>
              <button
                type="button"
                onClick={() => onDownload(resource)}
                className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{tr(lang, 'ดาวน์โหลด', 'Download')}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface DemoModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ lang, open, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [deploy, setDeploy] = useState('onprem');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/demo-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          organization: org,
          email,
          deploy_mode: deploy,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'ไม่สามารถส่งคำขอได้');
      }
      onSubmit(name);
      setName('');
      setOrg('');
      setEmail('');
      setDeploy('onprem');
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-modal rounded-2xl w-full max-w-md overflow-hidden"
          >
            <div className="px-6 py-4 hairline-b flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-sky-500">ENTERPRISE DEMO</span>
                <h3 className="text-lg font-semibold text-[var(--text-main)]">
                  {tr(lang, 'นัดชมระบบ CENT ACCESS', 'Request a CENT ACCESS Demo')}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg surface-elevated flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)]"
                aria-label="Close demo modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'ชื่อ-นามสกุล *', 'Full Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={tr(lang, 'เช่น สมชาย วิศวกรรม', 'e.g. Alex Engineering')}
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'องค์กร / บริษัท *', 'Organization / Company *')}
                </label>
                <input
                  type="text"
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={tr(lang, 'ชื่อบริษัทหรือโครงการ', 'Company or project name')}
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'อีเมลติดต่อ *', 'Work Email *')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'รูปแบบการติดตั้งที่สนใจ', 'Preferred Deployment')}
                </label>
                <select
                  value={deploy}
                  onChange={(e) => setDeploy(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                >
                  <option value="onprem">On-Premise (Windows Server / Linux)</option>
                  <option value="cloud">Cloud SaaS (Multi-Tenant)</option>
                  <option value="hybrid">Hybrid + Custom ERP/HRIS API</option>
                </select>
              </div>
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-400">
                  {errorMsg}
                </div>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                {submitting
                  ? tr(lang, 'กำลังส่งข้อมูล...', 'Submitting...')
                  : tr(lang, 'ส่งคำขอนัดชมระบบ', 'Submit Demo Request')}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface LightboxModalProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ src, alt, onClose }) => {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute -top-11 right-0 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <X className="w-4 h-4" />
              <span>ปิดภาพขยาย</span>
            </button>
            <img
              src={src}
              alt={alt || 'CENT ACCESS Fullscreen Preview'}
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl border border-white/15 shadow-2xl"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl liquid-glass-modal text-[var(--text-main)] text-xs font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
