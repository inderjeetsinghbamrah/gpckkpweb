'use client';

import { useState } from 'react';
import { Download, ExternalLink, FileText, FolderDown } from 'lucide-react';

type DownloadCategory = 'All' | 'Forms' | 'Academic' | 'Admissions' | 'AICTE / EOA';

const DOWNLOAD_ITEMS: {
  id: number;
  title: string;
  category: Exclude<DownloadCategory, 'All'>;
  file: string;
  href: string;
  external?: boolean;
}[] = [
  { id: 1, title: 'PSBTE & IT Diploma Syllabus (CSE & ECE)', category: 'Academic', file: 'Curriculum Portal', href: 'http://www.punjabteched.net/curriculum/curriculla.htm', external: true },
  { id: 2, title: 'Academic Calendar 2025–26', category: 'Academic', file: 'ACADEMIC CALENDER 2025-26.pdf', href: '/notices' },
  { id: 3, title: 'Admission Prospectus 2025–26', category: 'Admissions', file: 'Prospectus-2025-26.pdf', href: 'https://www.punjabteched.com/', external: true },
  { id: 4, title: 'Admission Notice 2026', category: 'Admissions', file: 'Admission 2026.pdf', href: '/notices' },
  { id: 5, title: 'Examination Form', category: 'Forms', file: 'exam_form.pdf', href: '/portal' },
  { id: 6, title: 'Detailed Marks Card (DMC) Application Form', category: 'Forms', file: 'dmc_form.pdf', href: '/portal' },
  { id: 7, title: 'Migration Certificate Form', category: 'Forms', file: 'migration.pdf', href: '/portal' },
  { id: 8, title: 'Re-Admission Application Form', category: 'Forms', file: 'Re-admission form.doc', href: '/portal' },
  { id: 9, title: 'Travelling Allowance (TA) Bill Form', category: 'Forms', file: 'TA Bill Form MK.pdf', href: '/portal' },
  { id: 10, title: 'AICTE Extension of Approval (EOA) 2025–26', category: 'AICTE / EOA', file: 'EOA Report 2025-2026.pdf', href: '/aicte' },
  { id: 11, title: 'Mandatory Disclosure 2025–26', category: 'AICTE / EOA', file: 'mandatory disclosure 2025-261.pdf', href: '/aicte' },
];

const CATEGORIES: DownloadCategory[] = [
  'All',
  'Forms',
  'Academic',
  'Admissions',
  'AICTE / EOA',
];

export default function DownloadsPage() {
  const [category, setCategory] = useState<DownloadCategory>('All');
  const filtered = DOWNLOAD_ITEMS.filter(
    (item) => category === 'All' || item.category === category
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
          <FolderDown className="h-3.5 w-3.5 text-[#d99b06]" />
          <span>Forms &amp; Official Documents</span>
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Student Downloads &amp; Academic Forms
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Download examination forms, DMC/migration forms, academic calendars,
          AICTE EOA reports, and official syllabi.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              category === cat
                ? 'bg-[#135d76] text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Download List */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4f7] text-[#135d76]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <span className="rounded-full bg-[#fef8e7] px-2.5 py-0.5 text-[10px] font-bold text-[#b37d04] uppercase">
                  {item.category}
                </span>
                <h2 className="mt-1.5 text-sm font-bold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  {item.file}
                </p>
              </div>
            </div>

            {item.external ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#135d76] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0d4457]"
              >
                <span>Open</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <a
                href={item.href}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#135d76] hover:bg-[#eaf4f7]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>View</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
