'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  Bell,
  BookOpen,
  CheckCircle2,
  Database,
  Globe,
  Images,
  Newspaper,
  PlusCircle,
  Save,
  Trash2,
  Users,
} from 'lucide-react';
import {
  DEFAULT_DEPARTMENTS,
  DEFAULT_FACULTY,
  DEFAULT_OFFICE_STAFF,
  DEFAULT_SITE_SETTINGS,
} from '@/lib/data/defaults';
import type { AppDatabaseState } from '@/lib/data/repository';
import { appendActivity, saveDbState } from '@/lib/data/repository';
import type {
  AuthSession,
  DepartmentInfo,
  FacultyMember,
  GalleryItem,
  NewsItem,
  NoticeItem,
  OfficeStaffMember,
  SiteSetting,
} from '@/types/database';

interface AdminDashboardProps {
  session: AuthSession;
  db: AppDatabaseState;
  onUpdateDb: (next: AppDatabaseState) => void;
}

type AdminTab = 'cms' | 'directory' | 'notices' | 'media' | 'activity';

export function AdminDashboard({
  session,
  db,
  onUpdateDb,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<AdminTab>('cms');
  const [connected, setConnected] = useState<boolean | null>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  // CMS state
  const [settings, setSettings] = useState<SiteSetting[]>(DEFAULT_SITE_SETTINGS);
  const [departments, setDepartments] =
    useState<DepartmentInfo[]>(DEFAULT_DEPARTMENTS);

  // Live notices, media & directory state
  const [notices, setNotices] = useState<NoticeItem[]>(db.notices);
  const [news, setNews] = useState<NewsItem[]>(db.news);
  const [gallery, setGallery] = useState<GalleryItem[]>(db.gallery);
  const [faculty, setFaculty] = useState<FacultyMember[]>(DEFAULT_FACULTY);
  const [staff, setStaff] = useState<OfficeStaffMember[]>(DEFAULT_OFFICE_STAFF);

  // Directory form
  const [dirType, setDirType] = useState<'faculty' | 'staff'>('faculty');
  const [dirName, setDirName] = useState('');
  const [dirDesignation, setDirDesignation] = useState('');
  const [dirDeptOrSection, setDirDeptOrSection] = useState('CSE');
  const [dirQualification, setDirQualification] = useState('');
  const [dirEmail, setDirEmail] = useState('');
  const [dirPhone, setDirPhone] = useState('');

  // Forms
  const [noticeText, setNoticeText] = useState('');
  const [noticeDate, setNoticeDate] = useState('2026-12-01');
  const [mediaType, setMediaType] = useState<'news' | 'gallery'>('gallery');
  const [mediaFilename, setMediaFilename] = useState('');
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaCategory, setMediaCategory] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/public/site-data')
      .then((res) => res.json())
      .then(
        (data: {
          connected: boolean;
          settings?: SiteSetting[];
          departments?: DepartmentInfo[];
          notices?: NoticeItem[];
          news?: NewsItem[];
          gallery?: GalleryItem[];
          faculty?: FacultyMember[];
          staff?: OfficeStaffMember[];
        }) => {
          if (!active) return;
          setConnected(Boolean(data.connected));
          if (data.settings?.length) setSettings(data.settings);
          if (data.departments?.length) setDepartments(data.departments);
          if (data.notices?.length) setNotices(data.notices);
          if (data.news?.length) setNews(data.news);
          if (data.gallery?.length) setGallery(data.gallery);
          if (data.faculty?.length) setFaculty(data.faculty);
          if (data.staff?.length) setStaff(data.staff);
        }
      )
      .catch(() => {
        if (active) setConnected(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function updateSettingValue(key: string, value: string) {
    setSettings((prev) =>
      prev.map((item) => (item.key === key ? { ...item, value } : item))
    );
  }

  function updateDepartmentField(
    code: DepartmentInfo['code'],
    patch: Partial<DepartmentInfo>
  ) {
    setDepartments((prev) =>
      prev.map((d) => (d.code === code ? { ...d, ...patch } : d))
    );
  }

  async function handleSaveSettings() {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/site-settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Failed to save settings.');
      setStatusMsg({
        type: 'ok',
        text: 'Website settings saved to Supabase. Changes are now live on the site.',
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveDepartment(dept: DepartmentInfo) {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/site-settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ department: dept }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Failed to save department.');
      setStatusMsg({
        type: 'ok',
        text: `${dept.code} department details updated in Supabase.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleSeedDatabase() {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Seeding failed.');
      setConnected(true);
      setStatusMsg({
        type: 'ok',
        text: 'Initial GPC Kotkapura dataset seeded into Supabase successfully.',
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Seeding failed.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleAddNotice(e: React.FormEvent) {
    e.preventDefault();
    if (!noticeText.trim()) return;
    setBusy(true);
    setStatusMsg(null);

    try {
      const res = await fetch('/api/admin/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: noticeDate, text: noticeText.trim() }),
      });
      const json = (await res.json()) as { notice?: NoticeItem; error?: string };
      if (!res.ok || !json.notice) {
        throw new Error(json.error ?? 'Failed to publish notice.');
      }

      const nextNotices = [json.notice, ...notices];
      setNotices(nextNotices);
      const nextDb = appendActivity(
        { ...db, notices: nextNotices },
        {
          user_type: 'admin',
          user_id: session.id,
          action: 'published',
          entity_type: 'notice',
          entity_id: json.notice.id,
          description: `Published notice #${json.notice.id}`,
        }
      );
      onUpdateDb(nextDb);
      setNoticeText('');
      setStatusMsg({ type: 'ok', text: 'Notice published to Supabase.' });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to publish notice.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteNotice(id: number) {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/notices?id=${id}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Failed to delete notice.');

      const nextNotices = notices.filter((n) => n.id !== id);
      setNotices(nextNotices);
      const nextDb = { ...db, notices: nextNotices };
      saveDbState(nextDb);
      onUpdateDb(nextDb);
      setStatusMsg({ type: 'ok', text: `Notice #${id} deleted.` });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleAddMedia(e: React.FormEvent) {
    e.preventDefault();
    if (!mediaFilename.trim()) return;
    setBusy(true);
    setStatusMsg(null);

    try {
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mediaType,
          filename: mediaFilename.trim(),
          title: mediaTitle.trim(),
          category: mediaCategory.trim(),
        }),
      });
      const json = (await res.json()) as {
        item?: NewsItem | GalleryItem;
        error?: string;
      };
      if (!res.ok || !json.item) {
        throw new Error(json.error ?? 'Failed to add media item.');
      }

      if (mediaType === 'news') {
        setNews([json.item as NewsItem, ...news]);
      } else {
        setGallery([json.item as GalleryItem, ...gallery]);
      }
      setMediaFilename('');
      setMediaTitle('');
      setMediaCategory('');
      setStatusMsg({
        type: 'ok',
        text: `Added ${mediaType} item to Supabase.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to add media.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteMedia(type: 'news' | 'gallery', id: number) {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/admin/media?type=${type}&id=${id}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? 'Delete failed.');
      if (type === 'news') {
        setNews((prev) => prev.filter((item) => item.id !== id));
      } else {
        setGallery((prev) => prev.filter((item) => item.id !== id));
      }
      setStatusMsg({ type: 'ok', text: `Removed ${type} item #${id}.` });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Supabase Connection Status Banner */}
      <div
        className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
          connected
            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
            : 'border-amber-200 bg-amber-50/80 text-amber-900'
        }`}
      >
        <div className="flex items-center gap-3 text-sm">
          <Database className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">
              {connected === null
                ? 'Checking Supabase connection...'
                : connected
                  ? 'Connected to Supabase Postgres'
                  : 'Supabase schema not applied yet'}
            </p>
            <p className="text-xs opacity-80">
              {connected
                ? 'Admin edits persist directly to Supabase and reflect across the public website.'
                : 'Run supabase/apply_all.sql in your Supabase SQL Editor, then click Seed Initial Data.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={handleSeedDatabase}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0d4457] disabled:opacity-50"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-[#f0b418]" />
          <span>Seed Initial Data to Supabase</span>
        </button>
      </div>

      {statusMsg && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            statusMsg.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
            <span>Students</span>
            <Users className="h-4 w-4 text-[#135d76]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {db.students.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
            <span>Faculty</span>
            <Users className="h-4 w-4 text-[#d99b06]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {db.teachers.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
            <span>Live Notices</span>
            <Bell className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {notices.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
            <span>Press &amp; Gallery</span>
            <BookOpen className="h-4 w-4 text-[#135d76]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {news.length + gallery.length}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'cms', label: 'Website Content (CMS)', icon: Globe },
            { id: 'directory', label: 'Faculty & Staff', icon: Users },
            { id: 'notices', label: 'Notices Board', icon: Bell },
            { id: 'media', label: 'Press & Gallery', icon: Images },
            { id: 'activity', label: 'Activity Log', icon: Activity },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-[#135d76] text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Website Content CMS */}
      {tab === 'cms' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Public Website Values (`site_settings`)
                </h2>
                <p className="text-xs text-slate-500">
                  Edit the hero text, session banner, quick stats, and contact info shown on the homepage and footer.
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457] disabled:opacity-50"
              >
                <Save className="h-4 w-4 text-[#f0b418]" />
                <span>Save Website Settings</span>
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {settings.map((setting) => (
                <div
                  key={setting.key}
                  className={
                    setting.key === 'hero_subtitle' ||
                    setting.key === 'about_text' ||
                    setting.key === 'principal_message'
                      ? 'md:col-span-2'
                      : ''
                  }
                >
                  <label className="flex items-center justify-between text-xs font-semibold text-slate-600 uppercase">
                    <span>{setting.label}</span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {setting.key}
                    </span>
                  </label>
                  {setting.key === 'hero_subtitle' ||
                  setting.key === 'about_text' ||
                  setting.key === 'principal_message' ? (
                    <textarea
                      rows={3}
                      value={setting.value}
                      onChange={(e) =>
                        updateSettingValue(setting.key, e.target.value)
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  ) : (
                    <input
                      type="text"
                      value={setting.value}
                      onChange={(e) =>
                        updateSettingValue(setting.key, e.target.value)
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Departments CMS */}
          <div className="grid gap-6 lg:grid-cols-2">
            {departments.map((dept) => (
              <div
                key={dept.code}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-slate-900">
                    {dept.code} Department Card
                  </h3>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleSaveDepartment(dept)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#135d76] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0d4457] disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save {dept.code}</span>
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase">
                      Department Name
                    </label>
                    <input
                      type="text"
                      value={dept.name}
                      onChange={(e) =>
                        updateDepartmentField(dept.code, { name: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase">
                      Tagline
                    </label>
                    <input
                      type="text"
                      value={dept.tagline}
                      onChange={(e) =>
                        updateDepartmentField(dept.code, {
                          tagline: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase">
                      Subjects (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={dept.subjects.join(', ')}
                      onChange={(e) =>
                        updateDepartmentField(dept.code, {
                          subjects: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Notices */}
      {tab === 'notices' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <PlusCircle className="h-5 w-5 text-[#135d76]" />
            <span>Publish Official Notice (`new` table)</span>
          </h2>
          <form onSubmit={handleAddNotice} className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase">
                Notice Text
              </label>
              <textarea
                rows={3}
                value={noticeText}
                onChange={(e) => setNoticeText(e.target.value)}
                placeholder="Enter circular or announcement..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                required
              />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase">
                  Date
                </label>
                <input
                  type="date"
                  value={noticeDate}
                  onChange={(e) => setNoticeDate(e.target.value)}
                  className="mt-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0d4457] disabled:opacity-50"
              >
                <Bell className="h-4 w-4" />
                <span>Publish Notice</span>
              </button>
            </div>
          </form>

          <div className="mt-6 space-y-2 border-t border-slate-100 pt-5">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm"
              >
                <div>
                  <p className="font-medium text-slate-800">{notice.new}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{notice.date}</p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDeleteNotice(notice.id)}
                  aria-label="Delete notice"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Press & Gallery */}
      {tab === 'media' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <PlusCircle className="h-5 w-5 text-[#135d76]" />
              <span>Add Press / Gallery Item</span>
            </h2>
            <form onSubmit={handleAddMedia} className="mt-4 space-y-3">
              <div className="flex gap-2">
                {(['gallery', 'news'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMediaType(t)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase ${
                      mediaType === t
                        ? 'bg-[#135d76] text-white'
                        : 'border border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {t === 'news' ? 'Press Clipping' : 'Gallery Photo'}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={mediaFilename}
                onChange={(e) => setMediaFilename(e.target.value)}
                placeholder="Filename (e.g. annual-convocation-2026.jpg)"
                required
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              <input
                type="text"
                value={mediaTitle}
                onChange={(e) => setMediaTitle(e.target.value)}
                placeholder={
                  mediaType === 'news' ? 'Headline / Title' : 'Photo Caption'
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              <input
                type="text"
                value={mediaCategory}
                onChange={(e) => setMediaCategory(e.target.value)}
                placeholder="Category (e.g. Campus Life, Placements)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457] disabled:opacity-50"
              >
                <Newspaper className="h-4 w-4" />
                <span>Add Item</span>
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-bold tracking-wider text-slate-500 uppercase">
              Gallery ({gallery.length}) &amp; Press ({news.length})
            </h3>
            <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pr-1">
              {gallery.map((g) => (
                <div
                  key={`g-${g.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-800">
                      [Gallery] {g.caption ?? g.filename}
                    </p>
                    <p className="text-xs text-slate-500">{g.filename}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMedia('gallery', g.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {news.map((n) => (
                <div
                  key={`n-${n.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-slate-800">
                      [Press] {n.title ?? n.filename}
                    </p>
                    <p className="text-xs text-slate-500">{n.filename}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMedia('news', n.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Faculty & Staff Directory */}
      {tab === 'directory' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <PlusCircle className="h-5 w-5 text-[#135d76]" />
              <span>Add Faculty or Office Staff</span>
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!dirName.trim() || !dirDesignation.trim()) return;
                setBusy(true);
                setStatusMsg(null);
                try {
                  const res = await fetch('/api/admin/directory', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      type: dirType,
                      name: dirName.trim(),
                      designation: dirDesignation.trim(),
                      department: dirDeptOrSection,
                      office_section: dirDeptOrSection,
                      qualification: dirQualification.trim(),
                      email: dirEmail.trim(),
                      phone: dirPhone.trim(),
                    }),
                  });
                  const json = (await res.json()) as {
                    item?: FacultyMember | OfficeStaffMember;
                    error?: string;
                  };
                  if (!res.ok || !json.item) {
                    throw new Error(json.error ?? 'Failed to add member.');
                  }
                  if (dirType === 'faculty') {
                    setFaculty((prev) => [...prev, json.item as FacultyMember]);
                  } else {
                    setStaff((prev) => [...prev, json.item as OfficeStaffMember]);
                  }
                  setDirName('');
                  setDirDesignation('');
                  setDirQualification('');
                  setDirEmail('');
                  setDirPhone('');
                  setStatusMsg({
                    type: 'ok',
                    text: `Added ${dirType} member to Supabase.`,
                  });
                } catch (err) {
                  setStatusMsg({
                    type: 'err',
                    text: err instanceof Error ? err.message : 'Save failed.',
                  });
                } finally {
                  setBusy(false);
                }
              }}
              className="mt-4 space-y-3"
            >
              <div className="flex gap-2">
                {(['faculty', 'staff'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setDirType(t);
                      setDirDeptOrSection(
                        t === 'faculty' ? 'CSE' : 'Principal Office'
                      );
                    }}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase ${
                      dirType === t
                        ? 'bg-[#135d76] text-white'
                        : 'border border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {t === 'faculty' ? 'Department Faculty' : 'Office Staff'}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                value={dirName}
                onChange={(e) => setDirName(e.target.value)}
                placeholder="Full Name (e.g. Er. A. Singh)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              <input
                type="text"
                required
                value={dirDesignation}
                onChange={(e) => setDirDesignation(e.target.value)}
                placeholder="Designation (e.g. Lecturer / Senior Assistant)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              <input
                type="text"
                required
                value={dirDeptOrSection}
                onChange={(e) => setDirDeptOrSection(e.target.value)}
                placeholder={
                  dirType === 'faculty'
                    ? 'Department (CSE, ECE, Applied Sciences, Workshop)'
                    : 'Office Section (Principal Office, Accounts, Library)'
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
              />
              {dirType === 'faculty' && (
                <input
                  type="text"
                  value={dirQualification}
                  onChange={(e) => setDirQualification(e.target.value)}
                  placeholder="Qualification (e.g. M.Tech CSE)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                />
              )}
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="email"
                  value={dirEmail}
                  onChange={(e) => setDirEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                />
                <input
                  type="text"
                  value={dirPhone}
                  onChange={(e) => setDirPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-800 outline-none focus:border-[#135d76]"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0d4457] disabled:opacity-50"
              >
                <Users className="h-4 w-4" />
                <span>Add Member</span>
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-sm font-bold tracking-wider text-slate-500 uppercase">
              Faculty ({faculty.length}) &amp; Office Staff ({staff.length})
            </h3>
            <div className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
              {faculty.map((f) => (
                <div
                  key={`fac-${f.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-800">
                      [{f.department}] {f.name}
                    </p>
                    <p className="text-xs text-slate-500">{f.designation}</p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        const res = await fetch(
                          `/api/admin/directory?type=faculty&id=${f.id}`,
                          { method: 'DELETE' }
                        );
                        if (!res.ok) throw new Error('Delete failed.');
                        setFaculty((prev) => prev.filter((x) => x.id !== f.id));
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {staff.map((s) => (
                <div
                  key={`stf-${s.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-800">
                      [{s.office_section}] {s.name}
                    </p>
                    <p className="text-xs text-slate-500">{s.designation}</p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        const res = await fetch(
                          `/api/admin/directory?type=staff&id=${s.id}`,
                          { method: 'DELETE' }
                        );
                        if (!res.ok) throw new Error('Delete failed.');
                        setStaff((prev) => prev.filter((x) => x.id !== s.id));
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Activity Log */}
      {tab === 'activity' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Activity className="h-5 w-5 text-[#135d76]" />
            <span>Recent Portal Activity</span>
          </h2>
          <div className="mt-4 max-h-96 space-y-3 overflow-y-auto pr-1">
            {db.activity_log.map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#eaf4f7] px-2.5 py-0.5 text-[11px] font-semibold text-[#135d76] uppercase">
                    {log.user_type} · {log.action}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {log.created_at.slice(0, 10)}
                  </span>
                </div>
                <p className="mt-1.5 text-slate-700">{log.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
