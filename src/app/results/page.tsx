'use client';

import { useState } from 'react';
import { Award, Download, ExternalLink, FileSpreadsheet } from 'lucide-react';

const GAZETTES = [
  { id: 1, title: 'CSE 2nd Semester Result Gazette', session: 'May 2025', branch: 'CSE', sem: '2nd Sem', file: 'CSE 2ND SEM MAY 2025.pdf' },
  { id: 2, title: 'ECE 2nd Semester Result Gazette', session: 'May 2025', branch: 'ECE', sem: '2nd Sem', file: 'ECE 2ND SEM MAY 2025.pdf' },
  { id: 3, title: 'CSE 4th Semester Result Gazette', session: 'May 2025', branch: 'CSE', sem: '4th Sem', file: 'CSE 4TH SEM MAY 2025.pdf' },
  { id: 4, title: 'ECE 4th Semester Result Gazette', session: 'May 2025', branch: 'ECE', sem: '4th Sem', file: 'ECE 4TH SEM MAY 2025.pdf' },
  { id: 5, title: 'CSE 6th Semester Result Gazette', session: 'May 2025', branch: 'CSE', sem: '6th Sem', file: 'CSE 6TH SEM MAY 2025.pdf' },
  { id: 6, title: 'ECE 6th Semester Result Gazette', session: 'May 2025', branch: 'ECE', sem: '6th Sem', file: 'ECE 6TH SEM MAY 2025.pdf' },
  { id: 7, title: 'CSE 1st / 3rd / 5th Sem Result Gazette', session: 'Dec 2024', branch: 'CSE', sem: 'Odd Sem', file: 'CSE ODD SEM DEC 2024.pdf' },
  { id: 8, title: 'ECE 1st / 3rd / 5th Sem Result Gazette', session: 'Dec 2024', branch: 'ECE', sem: 'Odd Sem', file: 'ECE ODD SEM DEC 2024.pdf' },
];

export default function ResultsPage() {
  const [branch, setBranch] = useState<'ALL' | 'CSE' | 'ECE'>('ALL');
  const filtered = GAZETTES.filter(
    (g) => branch === 'ALL' || g.branch === branch
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4f7] px-3 py-1 text-xs font-bold tracking-wider text-[#135d76] uppercase">
            <Award className="h-3.5 w-3.5 text-[#d99b06]" />
            <span>PSBTE &amp; IT Examinations</span>
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Semester Results &amp; Downloadable Gazettes
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Access previous semester diploma result gazettes for CSE and ECE
            branches or check individual roll-number marks on the official PSBTE
            &amp; IT portal.
          </p>
        </div>

        <a
          href="http://results.pbteched.net/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#135d76] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0d4457]"
        >
          <span>PSBTE &amp; IT Official Results</span>
          <ExternalLink className="h-4 w-4 text-[#f0b418]" />
        </a>
      </div>

      {/* Filter */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {(['ALL', 'CSE', 'ECE'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranch(b)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                branch === b
                  ? 'bg-[#135d76] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {b === 'ALL' ? 'All Branches' : `${b} Branch`}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-slate-500">
          Showing {filtered.length} gazette records
        </span>
      </div>

      {/* Gazette Table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                <th className="px-5 py-3.5">Result Gazette Title</th>
                <th className="px-5 py-3.5">Branch</th>
                <th className="px-5 py-3.5">Semester</th>
                <th className="px-5 py-3.5">Exam Session</th>
                <th className="px-5 py-3.5 text-right">Gazette PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80">
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    <div className="flex items-center gap-2.5">
                      <FileSpreadsheet className="h-4 w-4 text-[#135d76]" />
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-md bg-[#eaf4f7] px-2.5 py-0.5 text-xs font-bold text-[#135d76]">
                      {item.branch}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{item.sem}</td>
                  <td className="px-5 py-4 font-mono text-xs text-slate-600">
                    {item.session}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <a
                      href="http://results.pbteched.net/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#135d76] hover:bg-[#eaf4f7]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{item.file}</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
