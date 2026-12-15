import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Ban,
  CalendarClock,
  CheckCircle2,
  Clock,
  Download,
  Headphones,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { tr } from '../data/locales';
import { AuthUser, Lang, ViewName } from '../data/platformData';

interface AdminSummary {
  total_users: number;
  active_users: number;
  pending_users: number;
  suspended_users: number;
  total_demos: number;
  total_tickets: number;
  total_downloads: number;
}

interface DemoItem {
  id: number;
  name: string;
  organization: string;
  email: string;
  deploy_mode: string;
  status: string;
  created_at: string;
}

interface TicketItem {
  id: number;
  name: string;
  email: string;
  topic: string;
  detail: string;
  status: string;
  created_at: string;
}

interface DownloadLogItem {
  id: number;
  resource_id: string;
  filename: string;
  user_id?: number;
  user_name?: string;
  user_email?: string;
  created_at: string;
}

interface AdminViewProps {
  lang: Lang;
  user: AuthUser | null;
  onChangeView: (view: ViewName) => void;
  onToast: (msg: string) => void;
}

type AdminTab = 'users' | 'demos' | 'tickets' | 'downloads';

const STATUS_BADGE: Record<string, string> = {
  active: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  pending: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  suspended: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('th-TH', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export const AdminView: React.FC<AdminViewProps> = ({ lang, user, onChangeView, onToast }) => {
  const [tab, setTab] = useState<AdminTab>('users');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [demos, setDemos] = useState<DemoItem[]>([]);
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [downloads, setDownloads] = useState<DownloadLogItem[]>([]);

  const loadAll = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const [sumRes, usrRes, demRes, tktRes, dlRes] = await Promise.all([
        fetch('/api/admin/summary', { credentials: 'include' }),
        fetch('/api/admin/users', { credentials: 'include' }),
        fetch('/api/admin/demos', { credentials: 'include' }),
        fetch('/api/admin/tickets', { credentials: 'include' }),
        fetch('/api/admin/downloads', { credentials: 'include' }),
      ]);
      if (sumRes.ok) setSummary((await sumRes.json()).data);
      if (usrRes.ok) setUsers((await usrRes.json()).data?.items || []);
      if (demRes.ok) setDemos((await demRes.json()).data?.items || []);
      if (tktRes.ok) setTickets((await tktRes.json()).data?.items || []);
      if (dlRes.ok) setDownloads((await dlRes.json()).data?.items || []);
    } catch {
      onToast('โหลดข้อมูล Admin ไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  }, [user, onToast]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const updateUserStatus = async (id: number, status: 'active' | 'pending' | 'suspended') => {
    const res = await fetch(`/api/admin/users/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      onToast(`อัปเดตสถานะบัญชี #${id} เป็น ${status} แล้ว`);
      void loadAll();
    } else {
      onToast('ไม่สามารถอัปเดตสถานะได้');
    }
  };

  const updateUserRole = async (id: number, role: 'member' | 'admin') => {
    const res = await fetch(`/api/admin/users/${id}/role`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ role }),
    });
    if (res.ok) {
      onToast(`อัปเดตสิทธิ์บัญชี #${id} เป็น ${role} แล้ว`);
      void loadAll();
    } else {
      onToast('ไม่สามารถอัปเดตสิทธิ์ได้');
    }
  };

  const updateDemoStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/admin/demos/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      onToast('อัปเดตสถานะนัดชมระบบแล้ว');
      void loadAll();
    }
  };

  const updateTicketStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/admin/tickets/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      onToast('อัปเดตสถานะซัพพอร์ตแล้ว');
      void loadAll();
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <section className="view-section">
        <div className="max-w-lg mx-auto px-5 pt-36 pb-24 text-center">
          <div className="surface-card rounded-3xl p-8 space-y-4">
            <ShieldAlert className="w-10 h-10 text-amber-500 mx-auto" />
            <h1 className="text-xl font-semibold text-[var(--text-main)]">
              {tr(lang, 'หน้านี้สงวนสิทธิ์สำหรับผู้ดูแลระบบ (Admin)', 'Admin Access Required')}
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              {tr(
                lang,
                'กรุณาเข้าสู่ระบบด้วยบัญชี Admin เพื่อดูรายชื่อสมาชิก อนุมัติบัญชี และติดตามคำขอทั้งหมด',
                'Please sign in with an Admin account to manage members, approvals, and inquiries.'
              )}
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onChangeView('login')}
                className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold"
              >
                {tr(lang, 'เข้าสู่ระบบ Admin', 'Admin Sign In')}
              </button>
              <button
                type="button"
                onClick={() => onChangeView('overview')}
                className="px-4 py-2.5 rounded-xl surface-elevated text-xs font-medium text-[var(--text-main)]"
              >
                {tr(lang, 'กลับหน้าหลัก', 'Back to Home')}
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="view-section">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 hairline-b">
          <div>
            <p className="text-[11px] font-mono tracking-[0.18em] text-sky-500 uppercase mb-1.5">
              ADMIN CONSOLE
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--text-main)]">
              {tr(lang, 'จัดการบัญชีสมาชิก & คำขอจากหน้าเว็บ', 'Members, Approvals & Inquiries')}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="px-4 py-2 rounded-xl surface-elevated hover:border-sky-500/40 text-xs font-medium text-[var(--text-main)] inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-sky-500 ${loading ? 'animate-spin' : ''}`} />
            <span>{tr(lang, 'รีเฟรชข้อมูล', 'Refresh')}</span>
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>Account ทั้งหมด</span>
              <Users className="w-4 h-4 text-sky-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-[var(--text-main)] mt-2">
              {summary?.total_users ?? '-'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>Active</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-emerald-500 mt-2">
              {summary?.active_users ?? '-'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4 border-amber-500/30">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>รออนุมัติ</span>
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-amber-500 mt-2">
              {summary?.pending_users ?? '-'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>นัดชมระบบ</span>
              <CalendarClock className="w-4 h-4 text-sky-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-[var(--text-main)] mt-2">
              {summary?.total_demos ?? '-'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>ซัพพอร์ต</span>
              <Headphones className="w-4 h-4 text-sky-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-[var(--text-main)] mt-2">
              {summary?.total_tickets ?? '-'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
              <span>ดาวน์โหลดรวม</span>
              <Download className="w-4 h-4 text-sky-500" />
            </div>
            <div className="text-2xl font-semibold font-mono text-[var(--text-main)] mt-2">
              {summary?.total_downloads ?? '-'}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(
            [
              { key: 'users', label: tr(lang, `สมาชิก (${users.length})`, `Members (${users.length})`) },
              { key: 'demos', label: tr(lang, `นัดชมระบบ (${demos.length})`, `Demos (${demos.length})`) },
              { key: 'tickets', label: tr(lang, `ซัพพอร์ต (${tickets.length})`, `Tickets (${tickets.length})`) },
              { key: 'downloads', label: tr(lang, `ประวัติโหลด (${downloads.length})`, `Downloads (${downloads.length})`) },
            ] as { key: AdminTab; label: string }[]
          ).map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'text-white border-transparent'
                    : 'surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="admin-tab-pill"
                    className="absolute inset-0 rounded-full bg-[#2563EB]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="mt-5 surface-card rounded-2xl overflow-hidden">
          {tab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="surface-elevated text-[var(--text-subtle)] font-mono uppercase">
                  <tr>
                    <th className="px-4 py-3">ผู้ใช้งาน</th>
                    <th className="px-4 py-3">องค์กร</th>
                    <th className="px-4 py-3">สิทธิ์</th>
                    <th className="px-4 py-3">สถานะ</th>
                    <th className="px-4 py-3">วันที่สมัคร</th>
                    <th className="px-4 py-3 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-[var(--bg-elevated)]/40">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[var(--text-main)]">{u.name}</div>
                        <div className="text-[11px] font-mono text-[var(--text-subtle)]">{u.email}</div>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{u.organization || '-'}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded-md surface-elevated font-mono text-[11px]">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-semibold uppercase ${
                            STATUS_BADGE[u.status] || ''
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[var(--text-subtle)]">
                        {formatDate(u.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {u.status !== 'active' && (
                            <button
                              type="button"
                              onClick={() => void updateUserStatus(u.id, 'active')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-500 font-semibold inline-flex items-center gap-1"
                            >
                              <ShieldCheck className="w-3 h-3" />
                              <span>อนุมัติ</span>
                            </button>
                          )}
                          {u.status !== 'suspended' && u.id !== user.id && (
                            <button
                              type="button"
                              onClick={() => void updateUserStatus(u.id, 'suspended')}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 font-semibold inline-flex items-center gap-1"
                            >
                              <Ban className="w-3 h-3" />
                              <span>ระงับ</span>
                            </button>
                          )}
                          {u.id !== user.id && (
                            <button
                              type="button"
                              onClick={() =>
                                void updateUserRole(u.id, u.role === 'admin' ? 'member' : 'admin')
                              }
                              className="px-2.5 py-1 rounded-lg surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)] font-mono"
                            >
                              {u.role === 'admin' ? '→ member' : '→ admin'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-[var(--text-subtle)]">
                        ยังไม่มีบัญชีสมาชิก
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'demos' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="surface-elevated text-[var(--text-subtle)] font-mono uppercase">
                  <tr>
                    <th className="px-4 py-3">ผู้ติดต่อ</th>
                    <th className="px-4 py-3">องค์กร</th>
                    <th className="px-4 py-3">รูปแบบ</th>
                    <th className="px-4 py-3">วันที่ส่ง</th>
                    <th className="px-4 py-3 text-right">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {demos.map((d) => (
                    <tr key={d.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[var(--text-main)]">{d.name}</div>
                        <div className="text-[11px] font-mono text-[var(--text-subtle)]">{d.email}</div>
                      </td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{d.organization}</td>
                      <td className="px-4 py-3 font-mono text-sky-500">{d.deploy_mode}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[var(--text-subtle)]">
                        {formatDate(d.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <select
                          value={d.status}
                          onChange={(e) => void updateDemoStatus(d.id, e.target.value)}
                          className="h-8 px-2.5 rounded-lg surface-elevated text-xs font-mono text-[var(--text-main)]"
                        >
                          <option value="new">new</option>
                          <option value="contacted">contacted</option>
                          <option value="scheduled">scheduled</option>
                          <option value="done">done</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {demos.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-[var(--text-subtle)]">
                        ยังไม่มีคำขอนัดชมระบบ
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'tickets' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="surface-elevated text-[var(--text-subtle)] font-mono uppercase">
                  <tr>
                    <th className="px-4 py-3">ผู้ส่ง</th>
                    <th className="px-4 py-3">หัวข้อ</th>
                    <th className="px-4 py-3">รายละเอียด</th>
                    <th className="px-4 py-3">วันที่ส่ง</th>
                    <th className="px-4 py-3 text-right">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {tickets.map((t) => (
                    <tr key={t.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[var(--text-main)]">{t.name}</div>
                        <div className="text-[11px] font-mono text-[var(--text-subtle)]">{t.email}</div>
                      </td>
                      <td className="px-4 py-3 font-mono text-sky-500">{t.topic}</td>
                      <td className="px-4 py-3 text-[var(--text-muted)] max-w-xs truncate">{t.detail}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[var(--text-subtle)]">
                        {formatDate(t.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <select
                          value={t.status}
                          onChange={(e) => void updateTicketStatus(t.id, e.target.value)}
                          className="h-8 px-2.5 rounded-lg surface-elevated text-xs font-mono text-[var(--text-main)]"
                        >
                          <option value="open">open</option>
                          <option value="in_progress">in_progress</option>
                          <option value="resolved">resolved</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {tickets.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-[var(--text-subtle)]">
                        ยังไม่มีข้อความซัพพอร์ต
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'downloads' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="surface-elevated text-[var(--text-subtle)] font-mono uppercase">
                  <tr>
                    <th className="px-4 py-3">ไฟล์ที่ดาวน์โหลด</th>
                    <th className="px-4 py-3">Resource ID</th>
                    <th className="px-4 py-3">ผู้ดาวน์โหลด</th>
                    <th className="px-4 py-3 text-right">เวลา</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {downloads.map((l) => (
                    <tr key={l.id}>
                      <td className="px-4 py-3 font-mono font-medium text-[var(--text-main)]">
                        {l.filename}
                      </td>
                      <td className="px-4 py-3 font-mono text-sky-500">{l.resource_id}</td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">
                        {l.user_email ? `${l.user_name} (${l.user_email})` : 'Public / Guest'}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[11px] text-[var(--text-subtle)]">
                        {formatDate(l.created_at)}
                      </td>
                    </tr>
                  ))}
                  {downloads.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-10 text-center text-[var(--text-subtle)]">
                        ยังไม่มีประวัติการดาวน์โหลด
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
