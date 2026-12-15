import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Headphones, Minus, Plus, Wrench } from 'lucide-react';
import { localizedFaqs, tr } from '../data/locales';
import { Lang } from '../data/platformData';

interface SupportViewProps {
  lang: Lang;
  onSubmitInquiry: (name: string) => void;
}

export const SupportView: React.FC<SupportViewProps> = ({ lang, onSubmitInquiry }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('gateway');
  const [detail, setDetail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const faqs = localizedFaqs[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/support-tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, detail }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || tr(lang, 'ไม่สามารถส่งคำขอได้', 'Failed to submit inquiry'));
      }
      onSubmitInquiry(name);
      setName('');
      setEmail('');
      setTopic('gateway');
      setDetail('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : tr(lang, 'เกิดข้อผิดพลาด กรุณาลองใหม่', 'Something went wrong'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="view-section">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-14 lg:pt-32 lg:pb-20">
        <div className="max-w-2xl pb-10 hairline-b">
          <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-2">
            Enterprise Support
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-main)]">
            {tr(lang, 'ศูนย์ช่วยเหลือและ', 'Help Center &')}{' '}
            <span className="font-editorial text-[38px] sm:text-[46px] cent-text-gradient font-normal ml-1">
              Technical Support
            </span>
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-2.5 leading-relaxed">
            {tr(
              lang,
              'คำถามที่พบบ่อยเกี่ยวกับการติดตั้ง Gateway, การเชื่อมต่อฮาร์ดแวร์ และช่องทางติดต่อทีมวิศวกรโดยตรง',
              'Frequently asked questions on Gateway deployment, hardware integration, and direct engineering support.'
            )}
          </p>
        </div>

        {/* 3 Support Channels */}
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          <div className="surface-card rounded-2xl p-6">
            <Wrench className="w-5 h-5 text-sky-500 mb-4" />
            <h3 className="text-base font-semibold text-[var(--text-main)]">
              {tr(lang, 'ติดตั้งและตั้งค่า On-Site', 'On-Site Deployment')}
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
              {tr(
                lang,
                'ให้คำปรึกษาการเตรียม Windows Server 2025, VLAN และเชื่อมต่อเครื่องสแกนใบหน้า',
                'Guidance for Windows Server 2025, VLAN setup, and facial terminal commissioning.'
              )}
            </p>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <Code2 className="w-5 h-5 text-sky-500 mb-4" />
            <h3 className="text-base font-semibold text-[var(--text-main)]">Custom Integration</h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
              {tr(
                lang,
                'ทีมวิศวกรช่วยเชื่อมต่อ API และ Webhooks เข้ากับระบบ ERP, HRIS หรือระบบองค์กรเดิม',
                'Engineering assistance for integrating OpenAPI and Webhooks with your ERP or HRIS.'
              )}
            </p>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <Headphones className="w-5 h-5 text-sky-500 mb-4" />
            <h3 className="text-base font-semibold text-[var(--text-main)]">Enterprise SLA Support</h3>
            <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
              {tr(
                lang,
                'ดูแลระบบหลังการติดตั้ง ตรวจเช็กสถานะ Gateway และอัปเดตแพตช์ความปลอดภัยต่อเนื่อง',
                'Post-deployment maintenance, Gateway health monitoring, and security patch updates.'
              )}
            </p>
          </div>
        </div>

        {/* FAQ + Contact Form Grid */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-xl font-semibold text-[var(--text-main)] mb-4">
              {tr(lang, 'คำถามที่พบบ่อย (FAQ)', 'Frequently Asked Questions')}
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="surface-card rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-sm font-medium text-[var(--text-main)]">{faq.q}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-sky-500 shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-sky-500 shrink-0" />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 text-sm text-[var(--text-muted)] leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-[var(--text-main)]">
              {tr(lang, 'ส่งคำขอความช่วยเหลือ', 'Submit a Support Ticket')}
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              {tr(lang, 'ทีมวิศวกรจะตอบกลับภายในเวลาทำการ', 'Our engineering team will respond during business hours')}
            </p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'ชื่อผู้ติดต่อ *', 'Contact Name *')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={tr(lang, 'ชื่อ-นามสกุล', 'Full Name')}
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'อีเมลองค์กร *', 'Work Email *')}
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
                  {tr(lang, 'หัวข้อที่ต้องการสอบถาม', 'Topic')}
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500"
                >
                  <option value="gateway">{tr(lang, 'การติดตั้ง CENT Edge Gateway', 'CENT Edge Gateway Setup')}</option>
                  <option value="hardware">{tr(lang, 'การเชื่อมต่อฮาร์ดแวร์ / Face / LPR', 'Hardware / Face / LPR Integration')}</option>
                  <option value="api">{tr(lang, 'การเชื่อมต่อ API / ERP / HRIS', 'API / ERP / HRIS Integration')}</option>
                  <option value="license">{tr(lang, 'ใบเสนอราคา / Multi-Tenant License', 'Pricing / Multi-Tenant License')}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  {tr(lang, 'รายละเอียดเพิ่มเติม *', 'Details *')}
                </label>
                <textarea
                  rows={3}
                  required
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder={tr(lang, 'อธิบายปัญหาหรือความต้องการของไซต์งาน...', 'Describe your issue or site requirements...')}
                  className="w-full p-3.5 rounded-xl surface-elevated text-sm text-[var(--text-main)] focus:outline-none focus:border-sky-500 resize-none"
                />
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
                  ? tr(lang, 'กำลังส่งข้อความ...', 'Sending...')
                  : tr(lang, 'ส่งข้อความถึงทีมซัพพอร์ต', 'Send Support Request')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
