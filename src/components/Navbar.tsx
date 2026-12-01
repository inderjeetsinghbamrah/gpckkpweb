'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, GraduationCap, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { loadSession } from '@/lib/data/repository';
import type { AuthSession } from '@/types/database';

interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface MegaColumn {
  heading: string;
  links: NavLinkItem[];
}

interface NavGroup {
  label: string;
  href?: string;
  columns?: MegaColumn[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    columns: [
      {
        heading: 'The Institution',
        links: [
          { label: 'About GPC Kotkapura', href: '/#about' },
          { label: "Principal's Message", href: '/#principal' },
          { label: 'Labs & Infrastructure', href: '/#labs' },
          { label: 'External Official Links', href: '/#about' },
        ],
      },
    ],
  },
  {
    label: 'Admissions',
    columns: [
      {
        heading: 'Admission & Courses',
        links: [
          { label: 'Admission Details & Eligibility', href: '/#about' },
          { label: 'Diploma Courses (CSE & ECE)', href: '/#departments' },
          { label: 'Admission Notice 2026', href: '/notices' },
          { label: 'PSBTE & IT Counseling Portal', href: 'https://www.punjabteched.com/', external: true },
        ],
      },
    ],
  },
  {
    label: 'Academics',
    columns: [
      {
        heading: 'Departments & Facilities',
        links: [
          { label: 'Computer Science & Engg.', href: '/#departments' },
          { label: 'Electronics & Comm. Engg.', href: '/#departments' },
          { label: 'Applied Sciences & Workshop', href: '/#departments' },
          { label: 'Central Library', href: '/library' },
          { label: 'Faculty & Office Staff', href: '/faculty' },
        ],
      },
      {
        heading: 'Results, Placements & Forms',
        links: [
          { label: 'Semester Results & Gazettes', href: '/results' },
          { label: 'Placements & Recruiters', href: '/placements' },
          { label: 'Student Downloads & Forms', href: '/downloads' },
          { label: 'Student & Faculty Portal', href: '/portal' },
        ],
      },
      {
        heading: 'Scholarships',
        links: [
          { label: 'Punjab SC/ST/OBC Scholarships', href: 'http://punjabscholarships.gov.in/', external: true },
          { label: 'National Scholarship Portal', href: 'https://scholarships.gov.in/', external: true },
          { label: 'AICTE Scholarships', href: 'https://www.aicte.gov.in/bureaus/rifd/Scholarship-Schemes/', external: true },
        ],
      },
    ],
  },
  {
    label: 'Governance',
    columns: [
      {
        heading: 'AICTE & Compliance',
        links: [
          { label: 'Affiliations & EOA Approvals', href: '/aicte#affiliations' },
          { label: 'Committees (ICC, Admission)', href: '/aicte#committees' },
          { label: 'Mandatory Disclosure', href: '/aicte#disclosure' },
          { label: 'AICTE Overview Page', href: '/aicte' },
        ],
      },
      {
        heading: 'Anti-Ragging & RTI',
        links: [
          { label: 'Anti-Ragging Policy & Helpline', href: '/anti-ragging' },
          { label: 'RTI Services & Citizen Charter', href: '/aicte#governance' },
          { label: 'Grievance Redressal (1100)', href: 'https://connect.punjab.gov.in/service/grievance/gr1', external: true },
          { label: 'Tele-MANAS Helpline', href: 'https://telemanas.mohfw.gov.in/home', external: true },
        ],
      },
    ],
  },
  {
    label: 'Campus & Contact',
    columns: [
      {
        heading: 'News, Gallery & Reach Us',
        links: [
          { label: 'Notices & Circulars', href: '/notices' },
          { label: 'Press Clippings', href: '/notices?tab=press' },
          { label: 'Campus Photo Gallery', href: '/gallery' },
          { label: 'Contact Us & Map', href: '/#contact' },
        ],
      },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setSession(loadSession());
    });
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Institutional Bar */}
      <div className="bg-[#0e4558] px-4 py-1.5 text-[11px] font-medium text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 sm:px-2 lg:px-4">
          <span>
            Established by Govt. of Punjab · Affiliated with PSBTE &amp; IT, Chandigarh &amp; AICTE, New Delhi
          </span>
          <span className="hidden text-[#f0b418] md:inline">
            +91 95011-00063 · 01635-510074 · gpckotkapura@punjab.gov.in
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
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
              <span className="tracking-wider text-slate-500 uppercase">
                Enter · Learn · Earn
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav with Mega Menus */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_GROUPS.map((group) => {
            if (!group.columns) {
              return (
                <Link
                  key={group.label}
                  href={group.href ?? '/'}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#135d76]"
                >
                  {group.label}
                </Link>
              );
            }

            const isOpen = openMenu === group.label;
            const colCount = group.columns.length;
            const panelWidth =
              colCount >= 3
                ? 'w-[640px] -translate-x-1/3'
                : colCount === 2
                  ? 'w-[480px] -translate-x-1/4'
                  : 'w-64';

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : group.label)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isOpen
                      ? 'bg-[#eaf4f7] text-[#135d76]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#135d76]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </button>

                {isOpen && (
                  <div className={`absolute top-full left-0 z-50 pt-1.5 ${panelWidth}`}>
                    <div
                      className={`grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl ${
                        colCount >= 3
                          ? 'grid-cols-3'
                          : colCount === 2
                            ? 'grid-cols-2'
                            : 'grid-cols-1'
                      }`}
                    >
                      {group.columns.map((col) => (
                        <div key={col.heading}>
                          <p className="border-b border-slate-100 pb-2 text-[11px] font-bold tracking-wider text-[#135d76] uppercase">
                            {col.heading}
                          </p>
                          <ul className="mt-2.5 space-y-1">
                            {col.links.map((item) => (
                              <li key={item.label}>
                                {item.external ? (
                                  <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setOpenMenu(null)}
                                    className="block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#eaf4f7] hover:text-[#135d76]"
                                  >
                                    {item.label} ↗
                                  </a>
                                ) : (
                                  <Link
                                    href={item.href}
                                    onClick={() => setOpenMenu(null)}
                                    className="block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#eaf4f7] hover:text-[#135d76]"
                                  >
                                    {item.label}
                                  </Link>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Portal CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 rounded-xl bg-[#135d76] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0d4457]"
          >
            <GraduationCap className="h-4 w-4 text-[#f0b418]" />
            <span>
              {session ? `${session.name.split(' ')[0]} · Portal` : 'Portal'}
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="space-y-3">
            {NAV_GROUPS.map((group) =>
              group.columns ? (
                <div
                  key={group.label}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3"
                >
                  <p className="text-xs font-bold tracking-wider text-[#135d76] uppercase">
                    {group.label}
                  </p>
                  <div className="mt-2 space-y-3">
                    {group.columns.map((col) => (
                      <div key={col.heading}>
                        <p className="px-2 text-[11px] font-semibold text-slate-400 uppercase">
                          {col.heading}
                        </p>
                        <div className="mt-1 space-y-0.5">
                          {col.links.map((item) =>
                            item.external ? (
                              <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-white"
                              >
                                {item.label} ↗
                              </a>
                            ) : (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-white"
                              >
                                {item.label}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={group.label}
                  href={group.href ?? '/'}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {group.label}
                </Link>
              )
            )}
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#135d76] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <GraduationCap className="h-4 w-4 text-[#f0b418]" />
              <span>Academic Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
