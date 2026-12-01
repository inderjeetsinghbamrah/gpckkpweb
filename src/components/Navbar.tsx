'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, GraduationCap, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { loadSession } from '@/lib/data/repository';
import type { AuthSession } from '@/types/database';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#departments', label: 'Departments' },
  { href: '/notices', label: 'Notices & News' },
  { href: '/gallery', label: 'Gallery' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(loadSession());
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white p-0.5 shadow-sm transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.jpg"
              alt="Govt. Polytechnic College Kotkapura Crest"
              fill
              className="object-contain"
              sizes="44px"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              Govt. Polytechnic College
            </span>
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#135d76]">
              <span>Kotkapura</span>
              <span className="h-1 w-1 rounded-full bg-[#d99b06]" />
              <span className="uppercase tracking-wider text-slate-500">
                Enter · Learn · Earn
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href.replace('/#', '/'));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#eaf4f7] text-[#135d76]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Portal CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0d4457] hover:shadow"
          >
            <GraduationCap className="h-4 w-4 text-[#f0b418]" />
            <span>{session ? `${session.name.split(' ')[0]} · Portal` : 'Academic Portal'}</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-80" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#eaf4f7] hover:text-[#135d76]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <GraduationCap className="h-4 w-4 text-[#f0b418]" />
              <span>{session ? 'Open Dashboard' : 'Academic Portal Login'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
