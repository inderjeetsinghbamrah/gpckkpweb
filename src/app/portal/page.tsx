'use client';

import { useEffect, useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  KeyRound,
  LogOut,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { AdminDashboard } from '@/components/portal/AdminDashboard';
import { StudentDashboard } from '@/components/portal/StudentDashboard';
import { TeacherDashboard } from '@/components/portal/TeacherDashboard';
import {
  type AppDatabaseState,
  authenticateUser,
  loadDbState,
  loadSession,
  resetDbState,
  saveSession,
} from '@/lib/data/repository';
import type { AuthSession, UserRole } from '@/types/database';

const ROLE_OPTIONS: {
  role: UserRole;
  label: string;
  hint: string;
  demoUser: string;
  demoPass: string;
}[] = [
  {
    role: 'student',
    label: 'Student',
    hint: 'Roll No / Username',
    demoUser: '251549506733',
    demoPass: '251549506733',
  },
  {
    role: 'teacher',
    label: 'Faculty / Teacher',
    hint: 'Faculty Username',
    demoUser: 'Puneet',
    demoPass: 'Puneet123',
  },
  {
    role: 'admin',
    label: 'Admin',
    hint: 'Admin Username',
    demoUser: 'admin',
    demoPass: 'admin123',
  },
  {
    role: 'superadmin',
    label: 'Superadmin',
    hint: 'Superadmin Username',
    demoUser: 'gpckkp',
    demoPass: 'gpckkp123',
  },
];

export default function PortalPage() {
  const [db, setDb] = useState<AppDatabaseState | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);

  const [role, setRole] = useState<UserRole>('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setDb(loadDbState());
    });
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data: { session: AuthSession | null }) => {
        if (!active) return;
        const resolved = data.session ?? loadSession();
        setSession(resolved);
        saveSession(resolved);
      })
      .catch(() => {
        if (active) setSession(loadSession());
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!db) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, username, password }),
      });
      const data = (await res.json()) as {
        session?: AuthSession;
        error?: string;
      };

      if (!res.ok || !data.session) {
        setError(data.error ?? 'Authentication failed.');
        return;
      }

      saveSession(data.session);
      setSession(data.session);
      setPassword('');
    } catch {
      const fallback = authenticateUser(db, role, username, password);
      if (!fallback.session) {
        setError(fallback.error ?? 'Authentication failed.');
        return;
      }
      saveSession(fallback.session);
      setSession(fallback.session);
      setPassword('');
    } finally {
      setSubmitting(false);
    }
  }

  function handleQuickFill(option: (typeof ROLE_OPTIONS)[number]) {
    setRole(option.role);
    setUsername(option.demoUser);
    setPassword(option.demoPass);
    setError(null);
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    saveSession(null);
    setSession(null);
    setError(null);
  }

  function handleResetDemo() {
    const fresh = resetDbState();
    setDb(fresh);
  }

  if (!db) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl bg-slate-200/70" />
      </div>
    );
  }

  if (!session) {
    const activeRoleMeta =
      ROLE_OPTIONS.find((r) => r.role === role) ?? ROLE_OPTIONS[0];

    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left info panel */}
          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0e4558] via-[#135d76] to-[#1a7593] p-8 text-white shadow-lg lg:col-span-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide text-[#f0b418] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>GPC Kotkapura</span>
              </div>
              <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                Academic Portal
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Sign in to access assignments, online timed MCQ quizzes, faculty
                grading tools, and official college notices.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold tracking-wider text-[#f0b418] uppercase">
                Quick Demo Accounts
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ROLE_OPTIONS.map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => handleQuickFill(item)}
                    className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-left text-xs font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <span className="block font-semibold">{item.label}</span>
                    <span className="block truncate text-[11px] text-slate-200">
                      {item.demoUser}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right login form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs lg:col-span-3">
            <h2 className="text-xl font-bold text-slate-900">Sign In</h2>
            <p className="mt-1 text-sm text-slate-500">
              Select your portal role and enter your credentials.
            </p>

            {/* Role tabs */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ROLE_OPTIONS.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => {
                    setRole(item.role);
                    setError(null);
                  }}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    role === item.role
                      ? 'border-[#135d76] bg-[#eaf4f7] text-[#135d76]'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  {activeRoleMeta.hint}
                </label>
                <div className="relative mt-1.5">
                  <UserCheck className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={`e.g. ${activeRoleMeta.demoUser}`}
                    required
                    className="w-full rounded-xl border border-slate-200 py-2.5 pr-4 pl-10 text-sm text-slate-800 outline-none focus:border-[#135d76] focus:ring-2 focus:ring-[#135d76]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    className="w-full rounded-xl border border-slate-200 py-2.5 pr-4 pl-10 text-sm text-slate-800 outline-none focus:border-[#135d76] focus:ring-2 focus:ring-[#135d76]/15"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#135d76] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0d4457] disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 text-[#f0b418]" />
                <span>
                  {submitting
                    ? 'Signing in...'
                    : `Sign In as ${activeRoleMeta.label}`}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Portal Session Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf4f7] text-[#135d76]">
            {session.role === 'student' ? (
              <GraduationCap className="h-6 w-6" />
            ) : session.role === 'teacher' ? (
              <BookOpen className="h-6 w-6" />
            ) : (
              <ShieldCheck className="h-6 w-6" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{session.name}</h1>
              <span className="rounded-full bg-[#eaf4f7] px-2.5 py-0.5 text-xs font-semibold text-[#135d76] uppercase">
                {session.role}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {session.role === 'student'
                ? `Roll No: ${session.roll_no} · ${session.class_name} · ${session.semester}`
                : `Username: ${session.username}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Role-specific Dashboard */}
      {session.role === 'student' && (
        <StudentDashboard session={session} db={db} onUpdateDb={setDb} />
      )}
      {session.role === 'teacher' && (
        <TeacherDashboard session={session} db={db} onUpdateDb={setDb} />
      )}
      {(session.role === 'admin' || session.role === 'superadmin') && (
        <AdminDashboard session={session} db={db} onUpdateDb={setDb} />
      )}
    </div>
  );
}
